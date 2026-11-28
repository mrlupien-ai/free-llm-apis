#!/usr/bin/env bash
# Verified cURL quickstart examples for Free LLM APIs (https://llms.free/apis)

# 1. Groq (30 RPM / 1,000 RPD on openai/gpt-oss-20b — no card)
curl -sS https://api.groq.com/openai/v1/chat/completions \
  -H "Authorization: Bearer ${GROQ_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "openai/gpt-oss-20b",
    "messages": [{"role": "user", "content": "Say hello in one short sentence."}]
  }'

# 2. OVHcloud AI Endpoints EU (Keyless anonymous 2 RPM/IP — NO API key required)
curl -sS https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gpt-oss-20b",
    "messages": [{"role": "user", "content": "Say hello from EU-hosted inference."}]
  }'

# 3. Z.AI GLM-4.7-Flash ($0 permanent free Flash model — no card)
curl -sS https://api.z.ai/api/paas/v4/chat/completions \
  -H "Authorization: Bearer ${ZAI_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "glm-4.7-flash",
    "messages": [{"role": "user", "content": "Write a one-line regex for ISO dates."}]
  }'
