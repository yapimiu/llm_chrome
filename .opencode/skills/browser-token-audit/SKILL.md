---
name: browser-token-audit
description: Trace token usage and LLM retries in the browser agent, find missing accounting and build reproducible baselines.
---

# browser-token-audit

Inspect runner -> step -> client. Track each provider request including malformed JSON retries and network retries. Separately record prompt, completion, cache read/write, cost, model, and error. No secrets or full page text in telemetry. Compare cost per successful task and completion rate; do not invent savings.

Use a bounded scope, inspect actual implementation and report test evidence.
