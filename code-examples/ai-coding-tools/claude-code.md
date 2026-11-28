# Claude Code — Free Open-Model & Proxy Routing

Configure custom model endpoints via environment variables (interactive generator at **[llms.free/tools/llm-code-generator](https://llms.free/tools/llm-code-generator)**):

## OpenRouter (`:free` models)

```bash
export ANTHROPIC_BASE_URL="https://openrouter.ai/api"
export ANTHROPIC_AUTH_TOKEN="$OPENROUTER_API_KEY"
export ANTHROPIC_MODEL="google/gemma-4-31b-it:free"
claude
```

## Z.AI (`glm-4.7-flash` — $0 free Flash tier)

```bash
export ANTHROPIC_BASE_URL="https://api.z.ai/api/anthropic"
export ANTHROPIC_AUTH_TOKEN="$ZAI_API_KEY"
export ANTHROPIC_MODEL="glm-4.7-flash"
claude
```

> Always verify live rate limits and uptime before long agentic sessions on **[llms.free/status](https://llms.free/status)**.
