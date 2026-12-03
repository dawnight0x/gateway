package masking

import (
	"bytes"
	"encoding/json"
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func jsonUnmarshal(b []byte, v any) error { return json.Unmarshal(b, v) }

func newTestEngine(t *testing.T) *Engine {
	t.Helper()
	return NewEngine(filepath.Join(t.TempDir(), "masking.key"))
}

func TestPlaceholderDeterministic(t *testing.T) {
	e := newTestEngine(t)
	p1 := e.placeholder("API_KEY", "sk-abcdefghijklmnopqrstuvwxyz123456")
	p2 := e.placeholder("API_KEY", "sk-abcdefghijklmnopqrstuvwxyz123456")
	if p1 != p2 {
		t.Fatalf("same value must map to same placeholder: %s vs %s", p1, p2)
	}
	if !strings.HasPrefix(p1, "{{API_KEY_") || !strings.HasSuffix(p1, "}}") {
		t.Fatalf("unexpected placeholder format: %s", p1)
	}
	p3 := e.placeholder("API_KEY", "sk-different-value-abcdefghijklmnopqrstuvwxyz")
	if p3 == p1 {
		t.Fatalf("different values must not collide")
	}
	if v, ok := e.RestoreValue(p1); !ok || v != "sk-abcdefghijklmnopqrstuvwxyz123456" {
		t.Fatalf("restore value lookup failed: %q %v", v, ok)
	}
}

func TestMaskSecretPatterns(t *testing.T) {
	e := newTestEngine(t)
	cases := map[string]string{
		"my key is sk-AbcDef1234567890abcdefXY": "API_KEY",
		"github token ghp_Abcdefghij0123456789Abcdefghijklmn": "API_KEY",
		"AKIAIOSFODNN7EXAMPLE":                                "API_KEY",
		"slack xoxb-123456789012-abcdef":                      "API_KEY",
		"google AIzaSyAbcdefghijklmnopqrstuvwxyz0123456":      "API_KEY",
		"huggingface hf_Abcdefghij0123456789Abcdefghijklmno":  "API_KEY",
	}
	for text, kind := range cases {
		res := e.Mask(text, Options{Enabled: true})
		if res.Masked == 0 {
			t.Fatalf("expected mask for %q", text)
		}
		if res.Hits[0].Kind != kind {
			t.Fatalf("text %q: got kind %s, want %s", text, res.Hits[0].Kind, kind)
		}
		if !strings.Contains(string(res.Body), "{{") || strings.Contains(string(res.Body), res.Hits[0].Value) {
			t.Fatalf("text %q: body not masked: %s", text, res.Body)
		}
	}
}

func TestMaskRestoreRoundTrip(t *testing.T) {
	e := newTestEngine(t)
	text := "use key sk-AbcDef1234567890abcdefXY to call"
	res := e.Mask(text, Options{Enabled: true})
	restored := e.Restore(res.Body)
	if string(restored) != text {
		t.Fatalf("round trip failed: %s", restored)
	}
}

func TestMaskJSONPreservesStructure(t *testing.T) {
	e := newTestEngine(t)
	body := []byte(`{"model":"gpt-4o","messages":[{"role":"user","content":"key is sk-AbcDef1234567890abcdefXY"}],"stream":true}`)
	res := e.MaskJSON(body, Options{Enabled: true})
	if res.Masked != 1 {
		t.Fatalf("expected 1 mask, got %d", res.Masked)
	}
	var probe struct {
		Model    string `json:"model"`
		Messages []struct {
			Role    string `json:"role"`
			Content string `json:"content"`
		} `json:"messages"`
		Stream bool `json:"stream"`
	}
	if err := jsonUnmarshal(res.Body, &probe); err != nil {
		t.Fatalf("masked body invalid JSON: %v", err)
	}
	if probe.Model != "gpt-4o" || probe.Stream != true || probe.Messages[0].Role != "user" {
		t.Fatalf("structure changed: %+v", probe)
	}
	if !strings.Contains(probe.Messages[0].Content, "{{API_KEY_") {
		t.Fatalf("content not masked: %s", probe.Messages[0].Content)
	}
	restored := e.Restore(res.Body)
	if !strings.Contains(string(restored), "sk-AbcDef1234567890abcdefXY") {
		t.Fatalf("restore failed: %s", restored)
	}
}

func TestMaskJSONKeepsIDAndSignature(t *testing.T) {
	e := newTestEngine(t)
	body := []byte(`{"type":"thinking","thinking":"plan 2026-12-03 with sk-AbcDef1234567890abcdefXY","signature":"sig-AbcDef1234567890abcdefXY","id":"req_123"}`)
	res := e.MaskJSON(body, Options{Enabled: true})
	if res.Masked != 0 {
		t.Fatalf("signed block must not be masked by rules: %s", res.Body)
	}
	if !strings.Contains(string(res.Body), "sig-AbcDef1234567890abcdefXY") {
		t.Fatalf("signature must stay as written: %s", res.Body)
	}
}

func TestMaskJSONSealedRemask(t *testing.T) {
	e := newTestEngine(t)
	secret := "sk-AbcDef1234567890abcdefXY"
	body := []byte(`{"messages":[{"role":"user","content":"` + secret + `"},{"role":"assistant","type":"thinking","thinking":"used ` + secret + `","signature":"sigX"}]}`)
	res := e.MaskJSON(body, Options{Enabled: true})
	if res.Masked < 2 {
		t.Fatalf("expected value masked in message and remasked in signed block: %d", res.Masked)
	}
	if strings.Contains(string(res.Body), secret) {
		t.Fatalf("secret leaked in output: %s", res.Body)
	}
	restored := e.Restore(res.Body)
	if !strings.Contains(string(restored), secret) {
		t.Fatalf("restore failed: %s", restored)
	}
}

func TestMaskJSONSkipsDataURL(t *testing.T) {
	e := newTestEngine(t)
	body := []byte(`{"data":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUg=="}`)
	res := e.MaskJSON(body, Options{Enabled: true})
	if res.Masked != 0 {
		t.Fatalf("data url must stay: %s", res.Body)
	}
}

func TestMaskJSONToolArgsNamedSecret(t *testing.T) {
	e := newTestEngine(t)
	body := []byte(`{"type":"tool_use","name":"db","input":{"password":"plainsecret123","row_id":"abc123"}}`)
	res := e.MaskJSON(body, Options{Enabled: true})
	if res.Masked != 1 {
		t.Fatalf("expected password field masked: %d %s", res.Masked, res.Body)
	}
	if !strings.Contains(string(res.Body), `"row_id":"abc123"`) {
		t.Fatalf("id field must stay: %s", res.Body)
	}
}

func TestActionsWarnAndBlock(t *testing.T) {
	e := newTestEngine(t)
	text := "key sk-AbcDef1234567890abcdefXY"
	warn := e.Mask(text, Options{Enabled: true, Actions: map[string]string{"API_KEY": "warn"}})
	if warn.Masked != 0 || !strings.Contains(string(warn.Body), "sk-AbcDef1234567890abcdefXY") {
		t.Fatalf("warn must keep value as written")
	}
	blocked := e.Mask(text, Options{Enabled: true, Actions: map[string]string{"API_KEY": "block"}})
	if blocked.Masked == 0 || len(blocked.Blocked) != 1 || blocked.Blocked[0] != "API_KEY" {
		t.Fatalf("block must mask and report")
	}
}

func TestAllowlistAndWords(t *testing.T) {
	e := newTestEngine(t)
	secret := "sk-AbcDef1234567890abcdefXY"
	res := e.Mask("use "+secret, Options{Enabled: true, Allow: []string{secret}})
	if res.Masked != 0 {
		t.Fatalf("allowlisted value must not be masked")
	}
	words := e.Mask("project acmilan kicks off", Options{Enabled: true, Words: []string{"acmilan"}})
	if words.Masked != 1 || !strings.Contains(string(words.Body), "{{WORD_") {
		t.Fatalf("custom word must be masked: %s", words.Body)
	}
}

func TestIDExemption(t *testing.T) {
	e := newTestEngine(t)
	// 32 位十六进制是标识符，不是密钥字段值
	body := []byte(`{"messages":[{"role":"user","content":"token 9f8e7d6c5b4a39281706f5e4d3c2b1a98 fine"}]}`)
	res := e.MaskJSON(body, Options{Enabled: true})
	if res.Masked != 0 {
		t.Fatalf("32-hex id must be exempt: %s", res.Body)
	}
	// 但同一个值挂在 secret 字段名下要掩
	body = []byte(`{"messages":[{"role":"user","content":"secret_key: 9f8e7d6c5b4a39281706f5e4d3c2b1a98"}]}`)
	res = e.MaskJSON(body, Options{Enabled: true})
	if res.Masked == 0 {
		t.Fatalf("credential field value must be masked")
	}
}

func TestFieldExclusions(t *testing.T) {
	e := newTestEngine(t)
	kept := []string{
		"next_page_token: abc123def456abc",
		`"secret_hash": "5f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c"`,
		"cache_key: abc123def456abc123",
		"max_tokens: 4096",
	}
	for _, text := range kept {
		res := e.Mask(text, Options{Enabled: true})
		if res.Masked != 0 {
			t.Fatalf("non-credential field must stay as written: %q -> %s", text, res.Body)
		}
	}
	masked := []string{
		"x-api-key: AbcDef1234567890abcdef",
		`"refresh_token": "AbcDef1234567890abcdefXY"`,
		"DB_PASSWORD: SuperSecret123",
	}
	for _, text := range masked {
		res := e.Mask(text, Options{Enabled: true})
		if res.Masked == 0 {
			t.Fatalf("credential field must be masked: %q", text)
		}
	}
}

func TestRestoreUnknownPlaceholder(t *testing.T) {
	e := newTestEngine(t)
	out := e.Restore([]byte("echo {{SECRET_deadbeef}} back"))
	if string(out) != "echo {{SECRET_deadbeef}} back" {
		t.Fatalf("unknown placeholder must stay: %s", out)
	}
}

func TestStreamRestorerSplitPlaceholder(t *testing.T) {
	e := newTestEngine(t)
	p := e.placeholder("API_KEY", "sk-AbcDef1234567890abcdefXY")
	r := NewStreamRestorer(e)
	var out bytes.Buffer
	mid := len(p) / 2
	out.Write(r.RestoreFrame([]byte(`{"choices":[{"delta":{"content":"start ` + escapeJSONString(p[:mid]) + `"}}]}`)))
	out.Write(r.RestoreFrame([]byte(`{"choices":[{"delta":{"content":"` + escapeJSONString(p[mid:]) + `"}}]}`)))
	out.WriteString(r.Finish())
	got := out.String()
	if !strings.Contains(got, "sk-AbcDef1234567890abcdefXY") {
		t.Fatalf("split placeholder not restored across chunks: %q", got)
	}
	if strings.Contains(got, "{{") {
		t.Fatalf("placeholder leaked: %q", got)
	}
}

func TestStreamRestorerPassthrough(t *testing.T) {
	e := newTestEngine(t)
	r := NewStreamRestorer(e)
	frame := []byte(`{"choices":[{"delta":{"content":"hi {"}}]}`)
	out := r.RestoreFrame(frame)
	if bytes.Compare(out, frame) != 0 {
		t.Fatalf("non-placeholder bytes must pass through: %s", out)
	}
	if tail := r.Finish(); tail != "" {
		t.Fatalf("nothing should be held: %s", tail)
	}
}

func escapeJSONString(s string) string {
	b, _ := json.Marshal(s)
	return string(b[1 : len(b)-1])
}

func TestEngineKeyPersistsAcrossRestart(t *testing.T) {
	dir := t.TempDir()
	keyPath := filepath.Join(dir, "masking.key")
	e1 := NewEngine(keyPath)
	e2 := NewEngine(keyPath)
	p1 := e1.tag("API_KEY", "sk-AbcDef1234567890abcdefXY")
	p2 := e2.tag("API_KEY", "sk-AbcDef1234567890abcdefXY")
	if p1 != p2 {
		t.Fatalf("placeholder must survive restart: %s vs %s", p1, p2)
	}
}

func TestKeyFileCreated(t *testing.T) {
	dir := t.TempDir()
	keyPath := filepath.Join(dir, "nested", "masking.key")
	NewEngine(keyPath)
	if _, err := os.Stat(keyPath); err != nil {
		t.Fatalf("key file not created: %v", err)
	}
}
