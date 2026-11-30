---
name: api-reliability
description: Improve OpenRouter/API usage, prompt cache compatibility, structured JSON and retry accounting.
---

# api-reliability

Read provider capabilities before changing request parameters. Preserve non-OpenRouter OpenAI-compatible endpoints. Preserve stable prefix for caches where possible; do not assume provider-side caching. Handle format errors, timeout and partial streaming carefully. Avoid repeating entire bad model output on correction. Measure all attempts.

Use a bounded scope, inspect actual implementation and report test evidence.
