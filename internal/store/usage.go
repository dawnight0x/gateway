package store

import (
	"context"
	"fmt"
	"strings"

	"local-ai-gateway/internal/model"
)

// UsageQuery 是用量统计的过滤条件：日期（本地时区的天，含端点）与可选的
// 网关密钥、模型。空串表示不过滤。
type UsageQuery struct {
	From         string
	To           string
	GatewayKeyID string
	Model        string
}

const usageColumns = `COALESCE(SUM(request_count),0),COALESCE(SUM(prompt_tokens),0),COALESCE(SUM(completion_tokens),0),COALESCE(SUM(cached_tokens),0),COALESCE(SUM(cache_write_tokens),0),COALESCE(SUM(reasoning_tokens),0),COALESCE(SUM(total_tokens),0)`

func usageWhere(query UsageQuery) (string, []any) {
	conditions := make([]string, 0, 4)
	args := make([]any, 0, 4)
	if from := strings.TrimSpace(query.From); from != "" {
		conditions = append(conditions, `day>=?`)
		args = append(args, from)
	}
	if to := strings.TrimSpace(query.To); to != "" {
		conditions = append(conditions, `day<=?`)
		args = append(args, to)
	}
	if keyID := strings.TrimSpace(query.GatewayKeyID); keyID != "" {
		conditions = append(conditions, `gateway_key_id=?`)
		args = append(args, keyID)
	}
	if m := strings.TrimSpace(query.Model); m != "" {
		conditions = append(conditions, `model=?`)
		args = append(args, m)
	}
	if len(conditions) == 0 {
		return "", args
	}
	return ` WHERE ` + strings.Join(conditions, ` AND `), args
}

func (s *Store) scanUsageSummary(row rowScanner) (model.UsageSummary, error) {
	var out model.UsageSummary
	return out, row.Scan(&out.Requests, &out.PromptTokens, &out.CompletionTokens, &out.CachedTokens, &out.CacheWriteTokens, &out.ReasoningTokens, &out.TotalTokens)
}

// UsageStats 汇总一段时间内按天、按模型、按网关密钥的请求与 Token 用量。
func (s *Store) UsageStats(ctx context.Context, query UsageQuery) (model.UsageReport, error) {
	if err := s.flushRequestMetrics(ctx); err != nil {
		return model.UsageReport{}, err
	}
	where, args := usageWhere(query)
	report := model.UsageReport{From: strings.TrimSpace(query.From), To: strings.TrimSpace(query.To)}
	summary, err := s.scanUsageSummary(s.db.QueryRowContext(ctx, `SELECT `+usageColumns+` FROM usage_daily`+where, args...))
	if err != nil {
		return model.UsageReport{}, err
	}
	report.Summary = summary

	rows, err := s.db.QueryContext(ctx, `SELECT model,`+usageColumns+` FROM usage_daily`+where+` GROUP BY model ORDER BY total_tokens DESC, model ASC`, args...)
	if err != nil {
		return model.UsageReport{}, err
	}
	defer rows.Close()
	report.Models = make([]model.UsageModelRow, 0, 16)
	for rows.Next() {
		var item model.UsageModelRow
		if err := rows.Scan(&item.Model, &item.Requests, &item.PromptTokens, &item.CompletionTokens, &item.CachedTokens, &item.CacheWriteTokens, &item.ReasoningTokens, &item.TotalTokens); err != nil {
			return model.UsageReport{}, fmt.Errorf("scan usage model row: %w", err)
		}
		report.Models = append(report.Models, item)
	}
	if err := rows.Err(); err != nil {
		return model.UsageReport{}, err
	}
	rows.Close()

	rows, err = s.db.QueryContext(ctx, `SELECT day,`+usageColumns+` FROM usage_daily`+where+` GROUP BY day ORDER BY day ASC`, args...)
	if err != nil {
		return model.UsageReport{}, err
	}
	defer rows.Close()
	report.Days = make([]model.UsageDayRow, 0, 32)
	for rows.Next() {
		var item model.UsageDayRow
		if err := rows.Scan(&item.Day, &item.Requests, &item.PromptTokens, &item.CompletionTokens, &item.CachedTokens, &item.CacheWriteTokens, &item.ReasoningTokens, &item.TotalTokens); err != nil {
			return model.UsageReport{}, fmt.Errorf("scan usage day row: %w", err)
		}
		report.Days = append(report.Days, item)
	}
	if err := rows.Err(); err != nil {
		return model.UsageReport{}, err
	}
	rows.Close()

	rows, err = s.db.QueryContext(ctx, `SELECT gateway_key_id,`+usageColumns+` FROM usage_daily`+where+` GROUP BY gateway_key_id ORDER BY total_tokens DESC, gateway_key_id ASC`, args...)
	if err != nil {
		return model.UsageReport{}, err
	}
	defer rows.Close()
	report.Keys = make([]model.UsageKeyRow, 0, 8)
	for rows.Next() {
		var item model.UsageKeyRow
		if err := rows.Scan(&item.GatewayKeyID, &item.Requests, &item.PromptTokens, &item.CompletionTokens, &item.CachedTokens, &item.CacheWriteTokens, &item.ReasoningTokens, &item.TotalTokens); err != nil {
			return model.UsageReport{}, fmt.Errorf("scan usage key row: %w", err)
		}
		report.Keys = append(report.Keys, item)
	}
	return report, rows.Err()
}
