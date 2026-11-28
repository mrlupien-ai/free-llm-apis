# Cline & Continue.dev — Free LLM API Configs

Generate configs for any verified provider at **[llms.free/tools/llm-code-generator](https://llms.free/tools/llm-code-generator)**.

## Cline (VS Code Extension)

Open **Cline Settings**:
- **API Provider:** `OpenAI Compatible`
- **Base URL:** `https://api.groq.com/openai/v1` *(or `https://openrouter.ai/api/v1`, `https://api.z.ai/api/paas/v4`)*
- **API Key:** Your free key from the provider console
- **Model ID:** `openai/gpt-oss-20b` *(or `google/gemma-4-31b-it:free`, `glm-4.7-flash`)*

## Continue.dev (`~/.continue/config.yaml`)

```yaml
name: llms.free Verified Config
version: 1.0.0
schema: v1
models:
  - name: Groq gpt-oss-20b (Free)
    provider: openai
    apiBase: https://api.groq.com/openai/v1
    apiKey: ${{ secrets.GROQ_API_KEY }}
    model: openai/gpt-oss-20b
  - name: Z.AI GLM-4.7-Flash (Free)
    provider: openai
    apiBase: https://api.z.ai/api/paas/v4
    apiKey: ${{ secrets.ZAI_API_KEY }}
    model: glm-4.7-flash
  - name: OpenRouter Gemma 4 31B (:free)
    provider: openai
    apiBase: https://openrouter.ai/api/v1
    apiKey: ${{ secrets.OPENROUTER_API_KEY }}
    model: google/gemma-4-31b-it:free
```
