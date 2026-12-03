package masking

import (
	"bytes"
	"encoding/json"
	"regexp"
	"strconv"
	"strings"
)

// kept 是不做掩码的键：供应商需要原样的 id、名称与类型，以及被签名或编码的
// 内容（thinking 签名、加密推理、图片数据）。移植自 magpie。
var kept = map[string]bool{
	"signature": true, "encrypted_content": true, "data": true, "thoughtSignature": true, "thought_signature": true,
	"model": true, "id": true, "tool_use_id": true, "call_id": true, "item_id": true, "type": true, "role": true,
	"name": true, "namespace": true, "server_label": true, "server_name": true, "previous_response_id": true,
	"prompt_cache_key": true, "media_type": true, "mime_type": true, "mimeType": true,
	"url": true, "image_url": true, "file_id": true, "reasoning_effort": true, "effort": true,
	"stop_reason": true, "finish_reason": true, "status": true, "object": true, "event": true,
}

// isID 报告键 holding 一个供应商要两边对得上的标识符：工具结果的 tool_call_id
// 对上调用方的 id。只掩了一边，两边就对不上了。
func isID(key string) bool {
	return key == "id" || key == "ids" || strings.HasSuffix(key, "_id") || strings.HasSuffix(key, "_ids") ||
		strings.HasSuffix(key, "Id") || strings.HasSuffix(key, "Ids")
}

// signatureKeys 是供应商把旁边内容封签的键：Anthropic 的 thinking signature、
// Gemini 的 thought signature、Responses 的加密推理。
var signatureKeys = []string{"signature", "thoughtSignature", "thought_signature", "encrypted_content"}

// defKeys 是请求自身的定义段：供应商把它们读作结构而非对话文本。
var defKeys = []string{
	"tools", "tool_choice", "functions", "function_call", "toolConfig", "tool_config",
	"response_format", "text", "reasoning", "include", "output_format", "output_config",
	"generationConfig", "generation_config", "stream_options",
}

// scan 找出请求体里三类对象：signed（供应商封签的块，原样回送）、
// args（工具调用参数，键名是工具自己的）、defs（协议定义段）。
func scan(body []byte) (signed, args, defs []string) {
	found := false
	for _, k := range append(signatureKeys, "functionCall", "function_call", "functionResponse", "function_response", "arguments") {
		found = found || strings.Contains(string(body), `"`+k+`"`)
	}
	found = found || strings.Contains(string(body), `tool_use"`) || strings.Contains(string(body), `_call"`)
	for _, k := range defKeys {
		found = found || strings.Contains(string(body), `"`+k+`"`)
	}
	if !found {
		return nil, nil, nil
	}
	var v any
	if json.Unmarshal(body, &v) != nil {
		return nil, nil, nil
	}
	m, _ := v.(map[string]any)
	if m != nil {
		for _, k := range defKeys {
			if _, ok := m[k]; !ok {
				continue
			}
			// Responses 的 text 是输出设置；补全请求的 text（Gemini contents part）
			// 是用户的话，不属定义段
			if k == "text" {
				if _, ok := m[k].(map[string]any); !ok {
					continue
				}
			}
			defs = append(defs, k)
		}
	}
	var visit func(path, key string, v any)
	visit = func(path, key string, v any) {
		switch x := v.(type) {
		case map[string]any:
			if sealed(x) {
				signed = append(signed, path)
				return
			}
			t, _ := x["type"].(string)
			for k, c := range x {
				if toolArgs(t, key, k) || (k == "response" || k == "output") && (key == "functionResponse" || key == "function_response") {
					args = append(args, join(path, k))
					continue
				}
				visit(join(path, k), k, c)
			}
		case []any:
			for i, c := range x {
				visit(join(path, strconv.Itoa(i)), key, c)
			}
		}
	}
	visit("", "", v)
	return signed, args, defs
}

// toolArgs 说 k 键下的值是模型写给工具运行的参数：各协议的工具调用。
func toolArgs(t, key, k string) bool {
	switch {
	case strings.HasSuffix(t, "tool_use"):
		return k == "input"
	case strings.HasSuffix(t, "_call"):
		return k == "arguments" || k == "input" || k == "action" || k == "operation"
	case key == "function" || key == "functionCall" || key == "function_call":
		return k == "arguments" || k == "args"
	}
	return false
}

// sealed 说 x 是供应商封签的块：带 Gemini 的 thought signature 的 part，
// 或带 Anthropic signature / Responses encrypted content 的 thinking/reasoning 块。
// 另一个恰好也叫这个键名的对象（文本块、请求本身）装的是用户的话，不封。
func sealed(x map[string]any) bool {
	t, _ := x["type"].(string)
	for _, k := range signatureKeys {
		if s, _ := x[k].(string); s == "" {
			continue
		}
		if k == "thoughtSignature" || k == "thought_signature" ||
			t == "thinking" || t == "reasoning" || strings.HasPrefix(t, "reasoning.") {
			return true
		}
	}
	return false
}

// under 说 path 在 roots 里某个对象的范围之内。
func under(path string, roots []string) bool {
	for _, r := range roots {
		if r == "" || path == r || strings.HasPrefix(path, r+".") {
			return true
		}
	}
	return false
}

func join(path, k string) string {
	if path == "" {
		return k
	}
	return path + "." + k
}

// walk 调 fn 于 JSON 文档 b 的每个字符串值上——带着它的路径（键与下标以点相连）
// 与所在键——并把 fn 的返回值写回原处。其余字节原样保留；b 没有变化时原样返回；
// 不是合法 JSON 时 ok 为 false。移植自 magpie 的字节级 walker。
func walk(b []byte, fn func(path, key, s string) string) (out []byte, ok bool) {
	w := walker{in: b, fn: fn}
	i, good := w.value(w.ws(0), "", "")
	if !good || w.ws(i) != len(b) {
		return b, false
	}
	if w.last == 0 {
		return b, true
	}
	w.out.Write(b[w.last:])
	return w.out.Bytes(), true
}

type walker struct {
	in   []byte
	out  bytes.Buffer
	last int
	fn   func(path, key, s string) string
}

func (w *walker) ws(i int) int {
	for i < len(w.in) && (w.in[i] == ' ' || w.in[i] == '\t' || w.in[i] == '\n' || w.in[i] == '\r') {
		i++
	}
	return i
}

// str 返回从 i 开始的 JSON 字符串字面量的结束位置。
func (w *walker) str(i int) (end int, escaped, ok bool) {
	for j := i + 1; j < len(w.in); j++ {
		switch w.in[j] {
		case '\\':
			escaped = true
			j++
		case '"':
			return j + 1, escaped, true
		}
	}
	return 0, false, false
}

func (w *walker) value(i int, path, key string) (int, bool) {
	if i >= len(w.in) {
		return i, false
	}
	switch c := w.in[i]; c {
	case '{':
		i = w.ws(i + 1)
		if i < len(w.in) && w.in[i] == '}' {
			return i + 1, true
		}
		for {
			if i >= len(w.in) || w.in[i] != '"' {
				return i, false
			}
			end, esc, ok := w.str(i)
			if !ok {
				return i, false
			}
			k := string(w.in[i+1 : end-1])
			if esc {
				if json.Unmarshal(w.in[i:end], &k) != nil {
					return i, false
				}
			}
			i = w.ws(end)
			if i >= len(w.in) || w.in[i] != ':' {
				return i, false
			}
			if i, ok = w.value(w.ws(i+1), join(path, k), k); !ok {
				return i, false
			}
			i = w.ws(i)
			if i < len(w.in) && w.in[i] == ',' {
				i = w.ws(i + 1)
				continue
			}
			if i < len(w.in) && w.in[i] == '}' {
				return i + 1, true
			}
			return i, false
		}
	case '[':
		i = w.ws(i + 1)
		if i < len(w.in) && w.in[i] == ']' {
			return i + 1, true
		}
		for n := 0; ; n++ {
			var ok bool
			// 数组里的字符串沿用数组所在的键
			if i, ok = w.value(i, join(path, strconv.Itoa(n)), key); !ok {
				return i, false
			}
			i = w.ws(i)
			if i < len(w.in) && w.in[i] == ',' {
				i = w.ws(i + 1)
				continue
			}
			if i < len(w.in) && w.in[i] == ']' {
				return i + 1, true
			}
			return i, false
		}
	case '"':
		end, esc, ok := w.str(i)
		if !ok {
			return i, false
		}
		s := string(w.in[i+1 : end-1])
		if esc && json.Unmarshal(w.in[i:end], &s) != nil {
			return i, false
		}
		if t := w.fn(path, key, s); t != s {
			if w.out.Len() == 0 {
				w.out.Grow(len(w.in) + len(w.in)/16 + 64)
			}
			w.out.Write(w.in[w.last:i])
			w.out.WriteByte('"')
			w.out.WriteString(jsonEscape(t))
			w.out.WriteByte('"')
			w.last = end
		}
		return end, true
	default:
		j := i
		for j < len(w.in) && !strings.ContainsRune(",]} \t\r\n", rune(w.in[j])) {
			j++
		}
		if j == i {
			return i, false
		}
		return j, true
	}
}

// jsonEscape 是 s 作为 JSON 字符串引号之间内容的样子。
func jsonEscape(s string) string {
	var b strings.Builder
	e := json.NewEncoder(&b)
	e.SetEscapeHTML(false)
	_ = e.Encode(s)
	out := b.String()
	return out[1 : len(out)-2] // 去掉引号与换行
}

// secretNamed 说名为 key 的字段装的是密钥：键名带 password/secret/token/key 等
// 密钥词，且不是标识符或计数（token_id、max_tokens、expires_at）。
func secretNamed(key string) bool {
	n := strings.ToLower(key)
	for _, sep := range []string{"_", "-", ".", " "} {
		n = strings.ReplaceAll(n, sep, "_")
	}
	words := strings.Split(n, "_")
	for _, w := range words {
		switch w {
		case "id", "ids", "uuid", "guid", "page", "next", "cursor", "count", "max", "limit",
			"hash", "digest", "checksum", "etag", "sha", "trace", "request", "nonce",
			"cache", "expires", "expiry", "expire", "created", "updated", "name", "type", "num", "number":
			return false
		}
	}
	for _, w := range words {
		switch w {
		case "password", "passwd", "pass", "passphrase", "secret", "token", "credential",
			"apikey", "key", "authorization", "auth", "cookie":
			return true
		}
	}
	n = strings.ReplaceAll(n, "_", "")
	if strings.Contains(n, "apikey") || strings.Contains(n, "accesskey") || strings.Contains(n, "privatekey") {
		return true
	}
	return false
}

// namedValue 说字段名的值像密钥而不是变量占位或时间戳。
func namedValue(s string) bool {
	if len(s) < 8 {
		return false
	}
	if variableRe.MatchString(s) || timestampRe.MatchString(s) {
		return false
	}
	return true
}

var variableRe = regexp.MustCompile(`(?i)^(?:\$\{[^}]*\}|<[^>]*>|\{\{[^}]*\}\}|[*xX.•_-]{6,}|(?:your|my|dummy|example|sample|test|placeholder)[-_][a-z0-9_-]+|change-?me|none|null|nil|true|false|undefined)$`)

var timestampRe = regexp.MustCompile(`^\d{4}[-/]\d{1,2}[-/]\d{1,2}([T ].*)?$|^\d{10}$|^\d{13}$`)
