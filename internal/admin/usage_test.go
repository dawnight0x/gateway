package admin

import (
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"testing"
	"time"

	"local-ai-gateway/internal/config"
	"local-ai-gateway/internal/model"
	"local-ai-gateway/internal/store"
)

func TestAdminUsageEndpointAggregates(t *testing.T) {
	dir := t.TempDir()
	st, err := store.Open(filepath.Join(dir, "gateway.db"), filepath.Join(dir, "secret.key"))
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = st.Close() })
	ctx := context.Background()
	prompt, completion, total := 120, 30, 150
	if err := st.LogRequest(ctx, model.RequestLog{
		RequestID: "u1", InboundProtocol: "openai", Status: 200, Model: "gpt-4o", GatewayKeyID: "gw",
		PromptTokens: &prompt, CompletionTokens: &completion, TotalTokens: &total,
		CreatedAt: time.Now(),
	}); err != nil {
		t.Fatal(err)
	}

	svc := New(st, config.Default())
	req := httptest.NewRequest(http.MethodGet, "http://localhost:18787/admin/api/usage?from=&to=&gatewayKeyId=&model=", nil)
	req.Host = "localhost:18787"
	req.Header.Set("X-Admin-Token", config.Default().Server.AdminToken)
	res := httptest.NewRecorder()
	svc.handle(res, req)
	if res.Code != http.StatusOK {
		t.Fatalf("status = %d body = %s", res.Code, res.Body.String())
	}
	var report struct {
		Summary struct {
			Requests     int64 `json:"requests"`
			TotalTokens  int64 `json:"totalTokens"`
			PromptTokens int64 `json:"promptTokens"`
		} `json:"summary"`
		Models []struct {
			Model    string `json:"model"`
			Requests int64  `json:"requests"`
		} `json:"models"`
	}
	if err := json.Unmarshal(res.Body.Bytes(), &report); err != nil {
		t.Fatal(err)
	}
	if report.Summary.Requests != 1 || report.Summary.TotalTokens != 150 {
		t.Fatalf("unexpected summary: %+v", report.Summary)
	}
	if len(report.Models) != 1 || report.Models[0].Model != "gpt-4o" {
		t.Fatalf("unexpected models: %+v", report.Models)
	}
}
