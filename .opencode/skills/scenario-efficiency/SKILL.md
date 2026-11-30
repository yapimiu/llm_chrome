---
name: scenario-efficiency
description: Reduce model calls by reusing verified browser workflows with safe preconditions and fallback.
---

# scenario-efficiency

Inspect existing manual Save scenario and replay. Prefer surfacing a candidate saved scenario before LLM planning. Validate origin, UI preconditions and target accessibility. Local checks can skip extra LLM calls only for approved deterministic steps. Fall back to fresh model observation if stale/ambiguous.

Use a bounded scope, inspect actual implementation and report test evidence.
