package store

import (
	"context"
	"path/filepath"
	"testing"
	"time"

	"local-ai-gateway/internal/model"
)

func TestUsageStatsAggregation(t *testing.T) {
	dir := t.TempDir()
	st, err := OpenWithOptions(filepath.Join(dir, "gateway.db"), filepath.Join(dir, "secret.key"), Options{Timezone: "Asia/Singapore"})
	if err != nil {
		t.Fatal(err)
	}
	defer st.Close()
	ctx := context.Background()

	// 三个请求：两个模型、两个网关密钥；一个在今天、一个在昨天
	prompt, completion, total := 100, 50, 150
	cached := 80
	now := time.Now().In(st.location)
	yesterday := now.AddDate(0, 0, -1)
	requests := []model.RequestLog{
		{RequestID: "r1", InboundProtocol: "openai", Status: 200, Model: "gpt-4o", GatewayKeyID: "key-a",
			PromptTokens: &prompt, CompletionTokens: &completion, TotalTokens: &total, CachedTokens: &cached,
			CreatedAt: now.Add(-time.Minute)},
		{RequestID: "r2", InboundProtocol: "openai", Status: 200, Model: "gpt-4o", GatewayKeyID: "key-a",
			PromptTokens: &prompt, CompletionTokens: &completion, TotalTokens: &total, CreatedAt: now.Add(-2 * time.Minute)},
		{RequestID: "r3", InboundProtocol: "anthropic", Status: 200, Model: "claude-x", GatewayKeyID: "key-b",
			PromptTokens: &prompt, CompletionTokens: &completion, TotalTokens: &total, CreatedAt: yesterday},
	}
	for _, req := range requests {
		if err := st.LogRequest(ctx, req); err != nil {
			t.Fatal(err)
		}
	}

	report, err := st.UsageStats(ctx, UsageQuery{})
	if err != nil {
		t.Fatal(err)
	}
	if report.Summary.Requests != 3 || report.Summary.PromptTokens != 300 || report.Summary.CompletionTokens != 150 ||
		report.Summary.CachedTokens != 80 || report.Summary.TotalTokens != 450 {
		t.Fatalf("unexpected summary: %+v", report.Summary)
	}
	if len(report.Models) != 2 || report.Models[0].Model != "gpt-4o" || report.Models[0].Requests != 2 {
		t.Fatalf("unexpected models: %+v", report.Models)
	}
	if len(report.Days) != 2 {
		t.Fatalf("expected 2 days, got %+v", report.Days)
	}
	if len(report.Keys) != 2 || report.Keys[0].GatewayKeyID != "key-a" || report.Keys[0].Requests != 2 {
		t.Fatalf("unexpected keys: %+v", report.Keys)
	}

	// 按模型过滤
	filtered, err := st.UsageStats(ctx, UsageQuery{Model: "claude-x"})
	if err != nil {
		t.Fatal(err)
	}
	if filtered.Summary.Requests != 1 || len(filtered.Models) != 1 || filtered.Models[0].Model != "claude-x" {
		t.Fatalf("unexpected filtered report: %+v", filtered.Summary)
	}

	// 按天过滤（只要今天）
	today := now.Format("2006-01-02")
	todayReport, err := st.UsageStats(ctx, UsageQuery{From: today, To: today})
	if err != nil {
		t.Fatal(err)
	}
	if todayReport.Summary.Requests != 2 || todayReport.Summary.TotalTokens != 300 {
		t.Fatalf("unexpected today summary: %+v", todayReport.Summary)
	}

	// 按网关密钥过滤
	keyReport, err := st.UsageStats(ctx, UsageQuery{GatewayKeyID: "key-b"})
	if err != nil {
		t.Fatal(err)
	}
	if keyReport.Summary.Requests != 1 || keyReport.Keys[0].GatewayKeyID != "key-b" {
		t.Fatalf("unexpected key report: %+v", keyReport.Summary)
	}
}
