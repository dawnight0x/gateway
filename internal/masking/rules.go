package masking

import (
	"regexp"
	"strings"
)

const (
	alnum   = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
	tokenCh = alnum + "_-"
)

// rule 是一类值的匹配规则。match 是整段匹配，group 指定取第几个捕获组（0 为整段）；
// bound 里的字符不得紧贴匹配两端（长词中间的密钥不是密钥）；ok 对值做进一步校验；
// fieldName 对字段类规则校验值前的字段名（游标、id、哈希字段不是凭据）；
// idExempt 说命中的值若落在 UUID/32 位十六进制串里则豁免（那是标识符）。
type rule struct {
	kind      string
	re        *regexp.Regexp
	markers   []string // 匹配前快速判断：文本里含有其一才跑正则
	fold      []string // 同上，但按小写判断
	bound     string
	group     int
	ok        func(string) bool
	fieldName bool
	idExempt  bool
}

var uuidRe = regexp.MustCompile(`^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$`)

// hit 是一次原始命中。
type rawHit struct {
	start, end int
	value      string
}

func (r rule) find(s string) []rawHit {
	if !r.mayMatch(s) {
		return nil
	}
	matches := r.re.FindAllStringSubmatchIndex(s, -1)
	if matches == nil {
		return nil
	}
	var out []rawHit
	for _, m := range matches {
		start, end := m[0], m[1]
		if r.group > 0 {
			start, end = m[2*r.group], m[2*r.group+1]
			if start < 0 || end < 0 {
				continue
			}
		}
		if start < 0 || end <= start {
			continue
		}
		if r.bound != "" && (start > 0 && strings.IndexByte(r.bound, s[start-1]) >= 0 || end < len(s) && strings.IndexByte(r.bound, s[end]) >= 0) {
			continue
		}
		value := s[start:end]
		if r.ok != nil && !r.ok(value) {
			continue
		}
		if r.fieldName && !fieldOK(s, start) {
			continue
		}
		out = append(out, rawHit{start, end, value})
	}
	return out
}

func (r rule) mayMatch(s string) bool {
	for _, m := range r.markers {
		if strings.Contains(s, m) {
			return true
		}
	}
	lower := strings.ToLower(s)
	for _, m := range r.fold {
		if strings.Contains(lower, m) {
			return true
		}
	}
	return len(r.markers) == 0 && len(r.fold) == 0
}

// notASlug 拒掉 kebab-case 小写词组（sk-my-example-slug 这类文档示例）。
func notASlug(v string) bool {
	if !strings.HasPrefix(v, "sk-") {
		return true
	}
	rest := v[3:]
	if !strings.Contains(rest, "-") {
		return true
	}
	for _, seg := range strings.Split(rest, "-") {
		if seg == "" || strings.ToLower(seg) != seg || strings.ContainsFunc(seg, func(c rune) bool { return c < 'a' || c > 'z' }) {
			return true
		}
	}
	return false
}

// notAVariable 拒掉变量占位（${PASS}、<token>、****、your-api-key）。
func notAVariable(v string) bool {
	return !variableRe.MatchString(v)
}

var rules = []rule{
	{kind: "PRIVATE_KEY", re: regexp.MustCompile(`-----BEGIN (?:[A-Z0-9]+ )*PRIVATE KEY(?: BLOCK)?-----[\s\S]*?-----END (?:[A-Z0-9]+ )*PRIVATE KEY(?: BLOCK)?-----`), markers: []string{"PRIVATE KEY"}},
	{kind: "API_KEY", re: regexp.MustCompile(`sk-(?:ant-|proj-|or-|svcacct-|admin-)?[A-Za-z0-9_-]{20,}`), markers: []string{"sk-"}, bound: tokenCh, ok: notASlug},
	// 中转/网关自己发的：oc_sk_…、or_sk_…
	{kind: "API_KEY", re: regexp.MustCompile(`[a-z]{2,4}_sk_[A-Za-z0-9_-]{20,}`), markers: []string{"_sk_"}, bound: tokenCh},
	// 火山方舟及其中转发的 ark- 前缀密钥
	{kind: "API_KEY", re: regexp.MustCompile(`ark-[A-Za-z0-9][A-Za-z0-9_-]{15,}`), markers: []string{"ark-"}, bound: tokenCh},
	{kind: "API_KEY", re: regexp.MustCompile(`(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,}|glpat-[A-Za-z0-9_-]{20,})`), markers: []string{"gh", "github_pat_", "glpat-"}, bound: tokenCh},
	{kind: "API_KEY", re: regexp.MustCompile(`AIza[0-9A-Za-z_-]{35}`), markers: []string{"AIza"}, bound: alnum},
	{kind: "API_KEY", re: regexp.MustCompile(`xox[abposr]-[0-9A-Za-z-]{10,}`), markers: []string{"xox"}, bound: tokenCh},
	{kind: "API_KEY", re: regexp.MustCompile(`(?:sk|rk)_live_[0-9A-Za-z]{20,}`), markers: []string{"_live_"}, bound: tokenCh},
	{kind: "API_KEY", re: regexp.MustCompile(`(?:AKIA|ASIA)[0-9A-Z]{16}`), markers: []string{"AKIA", "ASIA"}, bound: alnum},
	{kind: "API_KEY", re: regexp.MustCompile(`(?:hf_[A-Za-z0-9]{30,}|gsk_[A-Za-z0-9]{40,}|xai-[A-Za-z0-9]{40,}|npm_[A-Za-z0-9]{36}|dop_v1_[a-f0-9]{64}|SG\.[A-Za-z0-9_-]{22}\.[A-Za-z0-9_-]{43})`),
		markers: []string{"hf_", "gsk_", "xai-", "npm_", "dop_v1_", "SG."}, bound: tokenCh},
	// JWT：三段式 base64url
	{kind: "TOKEN", re: regexp.MustCompile(`eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}`), markers: []string{"eyJ"}, bound: tokenCh, idExempt: true},
	// 连接串里的用户名:密码（scheme://user:pass@host），只掩 user:pass 保住 URL 结构
	{kind: "PASSWORD", re: regexp.MustCompile(`[a-zA-Z][a-zA-Z0-9+.-]*://([^\s/:@]{1,64}:[^\s/@]{4,})@`), markers: []string{"://"}, group: 1, ok: notAVariable, idExempt: true},
	// 密钥命名字段：api_key = …、DB_PASSWORD: …、"authorization": "…"。
	// 字段名再校验一遍：游标（next_page_token）、id、哈希字段不是凭据。
	{kind: "SECRET", re: regexp.MustCompile(`(?i)(?:api[_-]?key|access[_-]?key|private[_-]?key|secret[_-]?key|secret|password|passwd|passphrase|auth[_-]?token|authorization|token)["']?[ \t]*[:=][ \t]*["']?([A-Za-z0-9._~+/=-]{8,})`),
		fold: []string{"api", "access", "private", "secret", "password", "passwd", "passphrase", "auth", "token"}, group: 1, ok: notAVariable, fieldName: true},
	// Bearer 令牌
	{kind: "SECRET", re: regexp.MustCompile(`(?i)bearer[ \t]+([A-Za-z0-9._~-]{20,})`), fold: []string{"bearer"}, group: 1, ok: notAVariable, idExempt: true},
}

// fieldOK 校验值前的字段名是不是凭据的名字：refresh_token、DB_PASSWORD、
// x-api-key 是；next_page_token、secret_hash、cache_key、access_token_expires_at 不是。
func fieldOK(s string, at int) bool {
	words := fieldWords(s, at)
	if len(words) == 0 {
		return false
	}
	switch words[len(words)-1] {
	case "id", "ids", "uuid", "guid":
		return false
	}
	for _, w := range words {
		switch w {
		case "page", "next", "cursor", "continuation", "count", "limit", "max", "hash", "digest", "checksum", "sha", "fingerprint", "etag",
			"trace", "request", "idempotency", "nonce", "cache", "lookup", "row", "sort", "commit", "object", "blob",
			"expires", "expiry", "expire", "created", "updated", "num", "number", "size":
			return false
		}
	}
	if len(words) == 1 && words[0] == "key" {
		return false // 裸 key 不是凭据
	}
	return true
}

// fieldWords 取 s[at] 前面字段名的词：值前面是冒号或等号（引号与空白可夹在其中）。
func fieldWords(s string, at int) []string {
	i := at
	for i > 0 && strings.IndexByte(" \t\"'\\", s[i-1]) >= 0 {
		i--
	}
	if i == 0 || s[i-1] != ':' && s[i-1] != '=' {
		return nil
	}
	i--
	for i > 0 && strings.IndexByte(" \t\"'\\", s[i-1]) >= 0 {
		i--
	}
	j := i
	for j > 0 && strings.IndexByte(alnum+"_.-", s[j-1]) >= 0 {
		j--
	}
	return nameWords(s[j:i])
}

// nameWords 把字段名拆成小写词：next_page_token、nextPageToken、X-Next-Page-Token
// 都是 next、page、token。
func nameWords(name string) []string {
	var out []string
	w := strings.Builder{}
	flush := func() {
		if w.Len() > 0 {
			out = append(out, strings.ToLower(w.String()))
			w.Reset()
		}
	}
	prev := byte(0)
	for i := 0; i < len(name); i++ {
		c := name[i]
		switch {
		case c == '_' || c == '-' || c == '.' || c == ' ':
			flush()
		case c >= 'A' && c <= 'Z' && prev >= 'a' && prev <= 'z':
			flush()
			w.WriteByte(c)
		case c >= 'A' && c <= 'Z' || c >= 'a' && c <= 'z' || c >= '0' && c <= '9':
			w.WriteByte(c)
		default:
			flush()
		}
		prev = c
	}
	flush()
	return out
}

// hexOrHyphen 报告 c 是十六进制位或连字符。
func hexOrHyphen(c byte) bool {
	return c == '-' || c >= '0' && c <= '9' || c >= 'a' && c <= 'f' || c >= 'A' && c <= 'F'
}

func wordByte(c byte) bool {
	return c == '_' || c >= '0' && c <= '9' || c >= 'a' && c <= 'z' || c >= 'A' && c <= 'Z'
}

// idShaped 说 v 是 UUID 或 32 位以上无连字符的十六进制串。
func idShaped(v string) bool {
	if uuidRe.MatchString(v) {
		return true
	}
	if len(v) < 32 || strings.Contains(v, "-") {
		return false
	}
	for i := 0; i < len(v); i++ {
		if !hexOrHyphen(v[i]) || v[i] == '-' {
			return false
		}
	}
	return true
}

// valueIsID 说 s[start:end] 整个落在一段 UUID/长十六进制串里：那是后端的
// 标识符（请求 id、会话 id、哈希），掩了它，上游就按位查不到了。
func valueIsID(s string, start, end int) bool {
	l, r := start, end
	for l > 0 && hexOrHyphen(s[l-1]) {
		l--
	}
	for r < len(s) && hexOrHyphen(s[r]) {
		r++
	}
	for l < r && s[l] == '-' {
		l++
	}
	for r > l && s[r-1] == '-' {
		r++
	}
	if start < l || end > r {
		return false // 值横跨边界：不是整段标识符，按密钥处理
	}
	return idShaped(s[l:r])
}
