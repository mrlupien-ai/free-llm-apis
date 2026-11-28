# Aider CLI — Free LLM API Commands

Run [Aider](https://aider.chat/) with verified free LLM APIs (zero credit card):

## Groq (`openai/gpt-oss-20b` — 1,000 RPD)

```bash
export GROQ_API_KEY="gsk_..."
aider --model groq/openai/gpt-oss-20b
```

## OpenRouter (`google/gemma-4-31b-it:free`)

```bash
export OPENROUTER_API_KEY="sk-or-..."
aider --model openrouter/google/gemma-4-31b-it:free
```

## Z.AI (`glm-4.7-flash` — $0 Flash tier)

```bash
export OPENAI_API_BASE="https://api.z.ai/api/paas/v4"
export OPENAI_API_KEY="$ZAI_API_KEY"
aider --model openai/glm-4.7-flash
```

## Local Ollama (Zero Rate Limits)

```bash
ollama pull qwen2.5-coder:7b
aider --model ollama_chat/qwen2.5-coder:7b
```

Check hardware fit for local coding models with the **[LLM VRAM Calculator](https://llms.free/tools/llm-vram-calculator)**.
