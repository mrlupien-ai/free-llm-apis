# `llms-free`

[![Groq Status](https://llms.free/api/v1/badge/groq.svg)](https://llms.free/apis/groq)
[![OpenRouter Status](https://llms.free/api/v1/badge/openrouter.svg)](https://llms.free/apis/openrouter)
[![llms.txt Validated](https://llms.free/api/v1/badge/llms-txt.svg)](https://llms.free/llms-txt)

Zero-dependency CLI and JavaScript/ESM client for **[llms.free](https://llms.free)** — daily-verified **Free LLM APIs** (no credit card), live 30-minute uptime & latency probes, and local open-weight models by GPU/Mac VRAM.

## Quickstart (CLI)

```bash
# List all verified free LLM APIs (no credit card)
npx llms-free

# Filter to providers that require neither a credit card nor phone verification
npx llms-free --no-phone

# Find open-weight local models that fit an 8 GB GPU
npx llms-free models --vram 8

# Check live 30-minute uptime & 24h median latency
npx llms-free status

# Machine-readable JSON output for scripts & CI
npx llms-free --json
```

## Programmatic Usage (Node 18+)

```js
import { getProviders, getModels, getStatus } from 'llms-free';

const { providers } = await getProviders({ status: 'verified', noPhone: 'true' });
const { models } = await getModels({ maxVram: 8, capability: 'coding' });
const { operationalCount } = await getStatus();
```

## Tools on [llms.free](https://llms.free)
- **[Free Zero-Sign-Up Playground](https://llms.free/#playground)**
- **[AI Coding Tool Config Generator (Cursor, Claude Code, Cline, Aider)](https://llms.free/tools/llm-code-generator)**
- **[LLM VRAM Calculator](https://llms.free/tools/llm-vram-calculator)**
- **[llms.txt Studio (AI Generator & Validator)](https://llms.free/llms-txt)**
- **[Interactive Public API Explorer](https://llms.free/data)**

## License
MIT — Maintained by [llms.free](https://llms.free).
