# Changelog

## 1.0.2

- Added outbound privacy masking (ported from yetone/magpie): secret-shaped values in request bodies are replaced with deterministic placeholders (`{{API_KEY_xxxxxxxx}}`) before they reach upstream providers and restored on the way back, including SSE streams split across event boundaries. Original values are held in memory only; placeholders stay stable across restarts. Configure via `privacy.enabled`, `privacy.actions` (mask/block/warn), `privacy.allowlist` and `privacy.words`; blocked kinds reject the request with 400.
- Added usage statistics: requests and tokens are aggregated per day, gateway key and model (prompt/completion/cache-read/cache-write/reasoning), independent of request-log retention. New admin page shows summary cards, token mix, model distribution, daily trend and per-key tables with date/key/model filters.
- Pinned Go 1.26.11 (previously 1.26.10) across go.mod, CI and release workflows.

## 1.0.1

- Pinned Go 1.26.10 (previously 1.26.9) and updated source-map-js to 1.2.2; added weekly Go/npm security scans.
- Detect truncated streams without fabricating successful completion, preserve length-limited Responses semantics, and bound streaming JSON/error-body reads.
- Require an exclusive gateway lock for offline restore/key rotation; bound same-origin redirect chains and synchronize admin configuration snapshots.
- Record actual working-tree source hashes and the embedded Vue runtime in packages; align local packaging with all three release platforms.
- Add regression coverage for stream completion, timeouts, maintenance locking, configuration concurrency, and release provenance.

## 1.0.0

- Unified release metadata and versioned artifact names.
- Required the complete CI quality gate before release publication.
- Added explicit portable and installed runtime directory modes.
- Added draining readiness and configurable graceful shutdown.
- Added browser-level administration tests and keyboard-accessible dialogs.
- Limited the documented release platforms to Windows and Linux.

## 0.9.0

- Improved readiness, model routing, administration workflows, backup recovery, and release metadata.
