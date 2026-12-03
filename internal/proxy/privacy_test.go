package proxy

import (
	"bytes"
	"context"
	"encoding/json"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"local-ai-gateway/internal/config"
	"local-ai-gateway/internal/model"
)

const privacySecret = "sk-AbcDef1234567890abcdefXY"

func testProviderFor(upstreamURL string) model.Provider {
	return model.Provider{ID: "p", Name: "p", Type: model.ProviderOpenAICompatible, BaseURL: upstreamURL, Enabled: true}
}

func testKeyFor(id string) model.Key {
	return model.Key{ID: id, ProviderID: "p", Name: id, Secret: id, Priority: 100, Enabled: true}
}

func privacyRequest(gwURL string) *http.Request {
	body := `{"model":"gpt","messages":[{"role":"user","content":"call with key ` + privacySecret + ` please"}]}`
	req, _ := http.NewRequest(http.MethodPost, gwURL+"/v1/chat/completions", strings.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Authorization", "Bearer test-gateway-key")
	return req
}

func TestPrivacyMaskingMasksRequestAndRestoresResponse(t *testing.T) {
	var seen string
	upstream := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		raw, _ := io.ReadAll(r.Body)
		seen = string(raw)
		content, _ := json.Marshal(seen)
		w.Header().Set("Content-Type", "application/json")
		_, _ = w.Write([]byte(`{"choices":[{"message":{"content":` + string(content) + `},"finish_reason":"stop"}],"usage":{"prompt_tokens":1,"completion_tokens":2,"total_tokens":3}}`))
	}))
	defer upstream.Close()

	ctx := context.Background()
	st := testStore(t)
	_, _ = st.UpsertProvider(ctx, testProviderFor(upstream.URL))
	_, _ = st.UpsertKey(ctx, testKeyFor("k"))
	gatewayKey, err := st.CreateGatewayKey(ctx, "test")
	if err != nil {
		t.Fatal(err)
	}
	cfg := config.Default()
	cfg.Privacy.Enabled = true
	gw := testGateway(t, st, cfg)
	defer gw.Close()

	req := privacyRequest(gw.URL)
	req.Header.Set("Authorization", "Bearer "+gatewayKey.Plaintext)
	res, err := http.DefaultClient.Do(req)
	if err != nil {
		t.Fatal(err)
	}
	defer res.Body.Close()
	if res.StatusCode != http.StatusOK {
		raw, _ := io.ReadAll(res.Body)
		t.Fatalf("status = %d body = %s", res.StatusCode, raw)
	}
	var out struct {
		Choices []struct {
			Message struct {
				Content string `json:"content"`
			} `json:"message"`
		} `json:"choices"`
	}
	if err := json.NewDecoder(res.Body).Decode(&out); err != nil {
		t.Fatal(err)
	}
	if strings.Contains(seen, privacySecret) {
		t.Fatalf("secret must not reach upstream: %s", seen)
	}
	if !strings.Contains(seen, "{{API_KEY_") {
		t.Fatalf("upstream must see a placeholder: %s", seen)
	}
	if !strings.Contains(out.Choices[0].Message.Content, privacySecret) {
		t.Fatalf("client must see the secret restored: %s", out.Choices[0].Message.Content)
	}
}

func TestPrivacyMaskingRestoresSplitStreamPlaceholder(t *testing.T) {
	upstream := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		raw, _ := io.ReadAll(r.Body)
		seen := string(raw)
		idx := strings.Index(seen, "{{")
		if idx < 0 {
			t.Errorf("upstream must see a placeholder: %s", seen)
			return
		}
		split := idx + 5 // 占位符切在两个事件之间
		w.Header().Set("Content-Type", "text/event-stream")
		for _, chunk := range []string{seen[:split], seen[split:], " done"} {
			content, _ := json.Marshal(chunk)
			_, _ = w.Write([]byte(`data: {"choices":[{"delta":{"content":` + string(content) + `}}]}` + "\n\n"))
		}
		_, _ = w.Write([]byte("data: [DONE]\n\n"))
	}))
	defer upstream.Close()

	ctx := context.Background()
	st := testStore(t)
	_, _ = st.UpsertProvider(ctx, testProviderFor(upstream.URL))
	_, _ = st.UpsertKey(ctx, testKeyFor("k"))
	gatewayKey, err := st.CreateGatewayKey(ctx, "test")
	if err != nil {
		t.Fatal(err)
	}
	cfg := config.Default()
	cfg.Privacy.Enabled = true
	gw := testGateway(t, st, cfg)
	defer gw.Close()

	req := privacyRequest(gw.URL)
	req.Header.Set("Authorization", "Bearer "+gatewayKey.Plaintext)
	res, err := http.DefaultClient.Do(req)
	if err != nil {
		t.Fatal(err)
	}
	defer res.Body.Close()
	raw, err := io.ReadAll(res.Body)
	if err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(string(raw), privacySecret) {
		t.Fatalf("client must see the secret restored across split frames: %s", raw)
	}
	if bytes.Contains(raw, []byte("{{")) {
		t.Fatalf("no placeholder may leak to the client: %s", raw)
	}
}

func TestPrivacyBlockActionRejectsRequest(t *testing.T) {
	upstream := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		t.Errorf("blocked request must not reach upstream")
	}))
	defer upstream.Close()

	ctx := context.Background()
	st := testStore(t)
	_, _ = st.UpsertProvider(ctx, testProviderFor(upstream.URL))
	_, _ = st.UpsertKey(ctx, testKeyFor("k"))
	gatewayKey, err := st.CreateGatewayKey(ctx, "test")
	if err != nil {
		t.Fatal(err)
	}
	cfg := config.Default()
	cfg.Privacy.Enabled = true
	cfg.Privacy.Actions = map[string]string{"API_KEY": "block"}
	gw := testGateway(t, st, cfg)
	defer gw.Close()

	req := privacyRequest(gw.URL)
	req.Header.Set("Authorization", "Bearer "+gatewayKey.Plaintext)
	res, err := http.DefaultClient.Do(req)
	if err != nil {
		t.Fatal(err)
	}
	defer res.Body.Close()
	if res.StatusCode != http.StatusBadRequest {
		t.Fatalf("status = %d, want 400", res.StatusCode)
	}
	raw, _ := io.ReadAll(res.Body)
	if !strings.Contains(string(raw), "API_KEY") {
		t.Fatalf("error must name the blocked kind: %s", raw)
	}
}

func TestPrivacyAllowlistKeepsValueAsWritten(t *testing.T) {
	var seen string
	upstream := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		raw, _ := io.ReadAll(r.Body)
		seen = string(raw)
		w.Header().Set("Content-Type", "application/json")
		_, _ = w.Write([]byte(`{"choices":[{"message":{"content":"ok"},"finish_reason":"stop"}],"usage":{"prompt_tokens":1,"completion_tokens":2,"total_tokens":3}}`))
	}))
	defer upstream.Close()

	ctx := context.Background()
	st := testStore(t)
	_, _ = st.UpsertProvider(ctx, testProviderFor(upstream.URL))
	_, _ = st.UpsertKey(ctx, testKeyFor("k"))
	gatewayKey, err := st.CreateGatewayKey(ctx, "test")
	if err != nil {
		t.Fatal(err)
	}
	cfg := config.Default()
	cfg.Privacy.Enabled = true
	cfg.Privacy.Allowlist = []string{privacySecret}
	gw := testGateway(t, st, cfg)
	defer gw.Close()

	req := privacyRequest(gw.URL)
	req.Header.Set("Authorization", "Bearer "+gatewayKey.Plaintext)
	res, err := http.DefaultClient.Do(req)
	if err != nil {
		t.Fatal(err)
	}
	defer res.Body.Close()
	if res.StatusCode != http.StatusOK {
		t.Fatalf("status = %d", res.StatusCode)
	}
	if !strings.Contains(seen, privacySecret) {
		t.Fatalf("allowlisted value must pass as written: %s", seen)
	}
}
