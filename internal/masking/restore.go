package masking

import (
	"bytes"
	"regexp"
	"strings"
)

// placeholderRe 匹配本引擎签发的占位符形态：{{KIND_xxxxxxxx}}。
var placeholderRe = regexp.MustCompile(`\{\{[A-Z][A-Z0-9_]{0,23}_[0-9a-z]{8}\}\}`)

// restoreString 把字符串里已知的占位符还原为原值；未知的占位符（例如重启前
// 签发的、或恰好长成这个样子的普通文本）保持原样。
func (e *Engine) restoreString(s string) string {
	if !strings.Contains(s, "{{") {
		return s
	}
	return placeholderRe.ReplaceAllStringFunc(s, func(m string) string {
		if v, ok := e.RestoreValue(m); ok {
			return v
		}
		return m
	})
}

// Restore 把完整的响应体（JSON 文本）里已知的占位符还原为原值。
func (e *Engine) Restore(data []byte) []byte {
	if !bytes.Contains(data, []byte("{{")) {
		return data
	}
	return placeholderRe.ReplaceAllFunc(data, func(m []byte) []byte {
		if v, ok := e.RestoreValue(string(m)); ok {
			return []byte(v)
		}
		return m
	})
}

// maxHold 是流式还原需要扣住的最长残片：一个不完整的占位符可能被上游
// 切在两个 SSE 事件的边界上。{{ + KIND(≤24) + _ + 8 + }} 的最长形态。
const maxHold = 37

// holdRe 匹配字符串结尾处可能是占位符前缀的残片。
var holdRe = regexp.MustCompile(`\{\{[A-Za-z][A-Za-z0-9_]{0,24}_?[0-9a-zA-Z]{0,8}$`)

// contentKeys 是流式还原时允许接续残片（或被扣住残片）的文本键。
var contentKeys = map[string]bool{
	"content": true, "text": true, "thinking": true, "reasoning_content": true,
	"arguments": true, "partial_json": true, "input": true, "output": true,
	"input_text": true, "output_text": true, "delta": true, "content_list": true,
}

// StreamRestorer 还原一条 SSE 流上的占位符。占位符可能被上游切在两个事件的
// 边界上：结尾处疑似占位符前缀的残片被扣住，接到下一个文本字符串的开头再还原；
// 流结束时用 Finish 取出剩余残片。对话流里的增量文本在客户端按序拼接，
// 残片移到下一个增量不影响最终文本。
type StreamRestorer struct {
	e       *Engine
	pending string
}

func NewStreamRestorer(e *Engine) *StreamRestorer {
	return &StreamRestorer{e: e}
}

// RestoreFrame 还原一个 SSE 帧 JSON 字符串里的占位符，返回新的帧 JSON。
func (r *StreamRestorer) RestoreFrame(frame []byte) []byte {
	if r.pending == "" && !bytes.Contains(frame, []byte("{{")) {
		return frame
	}
	out, ok := walk(frame, func(path, key, s string) string {
		if strings.HasPrefix(s, "data:") {
			return s
		}
		if r.pending != "" && contentKeys[key] {
			s = r.pending + s
			r.pending = ""
		}
		s = r.e.restoreString(s)
		if contentKeys[key] {
			if loc := holdRe.FindStringIndex(s); loc != nil && len(s)-loc[0] <= maxHold {
				r.pending = s[loc[0]:]
				s = s[:loc[0]]
			}
		}
		return s
	})
	if !ok {
		return frame
	}
	return out
}

// Finish 返回流结束时仍被扣住的残片（纯文本，调用方自行写出）。
func (r *StreamRestorer) Finish() string {
	p := r.pending
	r.pending = ""
	return p
}
