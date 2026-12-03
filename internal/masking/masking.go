// Package masking 实现网关出站请求的隐私掩码（方案A，移植自 yetone/magpie 的密钥隐藏子集）：
// 请求中的密钥等敏感值替换为确定性占位符 {{KIND_xxxxxxxx}}（同一值永远得到同一占位符），
// 上游响应中的占位符在回程还原（含 SSE 流式）。原始值仅保存在进程内存中，由占位符索引；
// 占位符的 HMAC 密钥持久化在数据目录，重启后占位符保持一致。
package masking

import (
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"encoding/base32"
	"strings"
	"sync"
)

const maxValues = 100000

// Options 描述本次掩码做什么，由网关从配置快照构造。
type Options struct {
	// Enabled 为 false 时调用方不应触发掩码。
	Enabled bool
	// Actions 按类别（命中的 kind）指定动作：mask（默认）替换为占位符，
	// block 同样替换但请求被拒回，warn 原样放行。
	Actions map[string]string
	// Allow 是永不掩码的值（完整值匹配，忽略大小写）。
	Allow []string
	// Words 是用户自定义的额外掩码词（字面子串匹配）。
	Words []string
}

// Hit 记录一次发现。
type Hit struct {
	Kind  string
	Value string
}

// Result 是一次掩码的产出。
type Result struct {
	// Body 是掩码后的内容。
	Body []byte
	// Hits 是全部发现的类别与值（无论动作如何）。
	Hits []Hit
	// Blocked 是配置为 block 且命中了的类别集合。
	Blocked []string
	// Masked 是实际替换为占位符的次数。
	Masked int
}

// Engine 持有占位符到原值的内存映射与 HMAC 密钥。
type Engine struct {
	mu      sync.Mutex
	values  map[string]string
	used    map[string]uint64
	clock   uint64
	hashKey []byte
}

// NewEngine 创建引擎；keyPath 指向占位符 HMAC 密钥文件，不存在时生成。
// 读取或创建失败时退化为进程内随机密钥（重启后占位符会变化，不影响功能）。
func NewEngine(keyPath string) *Engine {
	e := &Engine{
		values: make(map[string]string),
		used:   make(map[string]uint64),
	}
	key, err := loadOrCreateKey(keyPath)
	if err != nil {
		key = make([]byte, 32)
		_, _ = rand.Read(key)
	}
	e.hashKey = key
	return e
}

var b32 = base32.StdEncoding.WithPadding(base32.NoPadding)

// tag 生成 kind 与值的确定性占位符（不落库）。
func (e *Engine) tag(kind, v string) string {
	h := hmac.New(sha256.New, e.hashKey)
	h.Write([]byte(kind + "\x00" + v))
	return "{{" + kind + "_" + strings.ToLower(b32.EncodeToString(h.Sum(nil))[:8]) + "}}"
}

// placeholder 返回 kind 与值的占位符并记入库；同值同占位符。
func (e *Engine) placeholder(kind, v string) string {
	p := e.tag(kind, v)
	e.mu.Lock()
	if _, ok := e.values[p]; !ok {
		e.makeRoom()
		e.values[p] = v
	}
	e.clock++
	e.used[p] = e.clock
	e.mu.Unlock()
	return p
}

// makeRoom 在库满时放走一半最久未用的占位符；调用时须持有 e.mu。
func (e *Engine) makeRoom() {
	if len(e.values) < maxValues {
		return
	}
	for p, u := range e.used {
		if u <= e.clock/2 {
			delete(e.values, p)
			delete(e.used, p)
		}
	}
}

// RestoreValue 查询占位符对应的原值。
func (e *Engine) RestoreValue(p string) (string, bool) {
	e.mu.Lock()
	defer e.mu.Unlock()
	v, ok := e.values[p]
	return v, ok
}

// allowed 报告值在白名单中（完整值匹配，忽略大小写）。
func allowed(v string, list []string) bool {
	for _, item := range list {
		item = strings.TrimSpace(item)
		if item == "" {
			continue
		}
		if strings.EqualFold(v, item) {
			return true
		}
	}
	return false
}

// actionOf 返回类别对应的动作：mask（默认）、block 或 warn。
func actionOf(actions map[string]string, kind string) string {
	switch strings.ToLower(strings.TrimSpace(actions[kind])) {
	case "block":
		return "block"
	case "warn":
		return "warn"
	default:
		return "mask"
	}
}

// record 把一次发现写入结果并按动作替换，返回替换后的文本。
func (e *Engine) record(res *Result, o Options, kind, value string) string {
	res.Hits = append(res.Hits, Hit{Kind: kind, Value: value})
	switch actionOf(o.Actions, kind) {
	case "warn":
		return value
	case "block":
		res.Blocked = append(res.Blocked, kind)
	}
	res.Masked++
	return e.placeholder(kind, value)
}

// Mask 掩码一段纯文本：规则与自定义词命中的值替换为占位符。
func (e *Engine) Mask(s string, o Options) Result {
	res := Result{Body: []byte(s)}
	if s == "" {
		return res
	}
	type span struct {
		start, end int
		kind       string
	}
	var spans []span
	for _, r := range rules {
		for _, h := range r.find(s) {
			if allowed(h.value, o.Allow) {
				continue
			}
			if r.idExempt && valueIsID(s, h.start, h.end) {
				continue // 形如哈希/UUID 的值是标识符，不是密钥
			}
			spans = append(spans, span{h.start, h.end, r.kind})
		}
	}
	for _, word := range o.Words {
		word = strings.TrimSpace(word)
		if word == "" || allowed(word, o.Allow) {
			continue
		}
		for i := 0; i < len(s); {
			idx := strings.Index(s[i:], word)
			if idx < 0 {
				break
			}
			spans = append(spans, span{i + idx, i + idx + len(word), "WORD"})
			i += idx + len(word)
		}
	}
	if len(spans) == 0 {
		return res
	}
	// 按起点排序；丢弃与前一个重叠的跨度（先发现的优先）。
	for i := 1; i < len(spans); i++ {
		for j := i; j > 0 && (spans[j].start < spans[j-1].start || (spans[j].start == spans[j-1].start && spans[j].end < spans[j-1].end)); j-- {
			spans[j], spans[j-1] = spans[j-1], spans[j]
		}
	}
	merged := spans[:1]
	for _, sp := range spans[1:] {
		if sp.start < merged[len(merged)-1].end {
			continue
		}
		merged = append(merged, sp)
	}
	var b strings.Builder
	last := 0
	for _, sp := range merged {
		b.WriteString(s[last:sp.start])
		b.WriteString(e.record(&res, o, sp.kind, s[sp.start:sp.end]))
		last = sp.end
	}
	b.WriteString(s[last:])
	res.Body = []byte(b.String())
	return res
}

// MaskJSON 掩码请求体里字符串的值。不是合法 JSON 时整体按纯文本掩码。
//
// 移植自 magpie 的字节级 walker：只重写出被修改的字符串字面量，键序、空白与
// 其余字节保持原样。供应商签名校验的内容（thinking 签名、加密推理）不做规则
// 掩码，只把本次出现的原值重掩为占位符；工具调用参数里密钥命名字段的值按字段
// 名掩码；协议定义段（tools/response_format 等）只掩码 description。
func (e *Engine) MaskJSON(body []byte, o Options) Result {
	o.Enabled = true
	signed, args, defs := scan(body)
	var pairs []string // value, placeholder, value, placeholder…
	apply := func(s string) (string, Result, bool) {
		inner := e.Mask(s, o)
		if inner.Masked == 0 {
			return s, inner, false
		}
		for _, h := range inner.Hits {
			if actionOf(o.Actions, h.Kind) != "warn" {
				pairs = append(pairs, h.Value, e.tag(h.Kind, h.Value))
			}
		}
		return string(inner.Body), inner, true
	}
	res := Result{}
	out, ok := walk(body, func(path, key, s string) string {
		if strings.HasPrefix(s, "data:") || kept[key] || isID(key) {
			return s
		}
		if under(path, signed) {
			return s // 签名块在第二轮按已知值重掩
		}
		if under(path, defs) && key != "description" {
			return s
		}
		if under(path, args) && secretNamed(key) && namedValue(s) {
			t := e.record(&res, o, "SECRET", s)
			if actionOf(o.Actions, "SECRET") != "warn" {
				pairs = append(pairs, s, e.tag("SECRET", s))
			}
			return t
		}
		t, inner, hit := apply(s)
		if !hit {
			return s
		}
		res.Masked += inner.Masked
		res.Hits = append(res.Hits, inner.Hits...)
		res.Blocked = append(res.Blocked, inner.Blocked...)
		return t
	})
	if !ok {
		return e.Mask(string(body), o)
	}
	if len(pairs) > 0 && len(signed) > 0 {
		// 签名块里的原值重掩为占位符：供应商在块里写的是它当时读到的占位符文本，
		// 本次请求其余部分掩出的值若原样出现在签名块里，也保持占位符一致。
		replacer := strings.NewReplacer(pairs...)
		out, _ = walk(out, func(path, key, s string) string {
			if !under(path, signed) {
				return s
			}
			t := replacer.Replace(s)
			if t != s {
				res.Masked++
			}
			return t
		})
	}
	res.Body = out
	return res
}
