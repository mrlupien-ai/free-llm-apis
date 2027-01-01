# Free LLM APIs & Local Open Models (Daily Verified)

[![Verified Free APIs](https://img.shields.io/badge/Verified%20Free%20APIs-9-10b981?style=flat-square)](https://llms.free/apis)
[![Last Verified](https://img.shields.io/badge/Last%20Verified-2027--01--01-0ea5e9?style=flat-square)](https://llms.free/changes)
[![Live Uptime Status](https://img.shields.io/badge/Live%20Status-30--min%20Probes-22c55e?style=flat-square)](https://llms.free/status)
[![npm llms-free](https://img.shields.io/npm/v/llms-free?label=npm%20llms-free&style=flat-square&color=cb3837)](https://www.npmjs.com/package/llms-free)
[![PyPI llms-free](https://img.shields.io/pypi/v/llms-free?label=PyPI%20llms-free&style=flat-square&color=3775a9)](https://pypi.org/project/llms-free/)

A **daily-verified, zero-fluff directory** of hosted **Free LLM APIs** (no credit card required), live 30-minute uptime status, local open-weight models by GPU/Mac VRAM, and copy-paste configs for **Cursor, Claude Code, Codex CLI, Cline, Continue, Aider, and Python/Node.js**.

> **Auto-synced every day at 05:00 UTC** directly from the public REST API at **[LLMs.free](https://llms.free)** — every limit is dated and linked to its official documentation, and retired or paid-only tiers are moved to the watchlist immediately so you never waste time on dead endpoints.

### Quick Links on [LLMs.free](https://llms.free)
- **[Free Zero-Sign-Up Playground](https://llms.free/#playground)** — Test free LLMs live in your browser with System Prompt, Temperature, TTFT/tok/s telemetry, and automatic HTTP 429 fallback.
- **[AI Coding Tool & SDK Code Generator](https://llms.free/tools/llm-code-generator)** — Generate ready-to-paste configs for Cursor, Claude Code, Codex CLI, Cline, Continue, Aider, and Open WebUI.
- **[LLM VRAM Calculator](https://llms.free/tools/llm-vram-calculator)** — Exact weights + KV cache + overhead math for your GPU or Apple Silicon Mac.
- **[llms.txt Studio](https://llms.free/llms-txt)** — Auto-generate and validate `/llms.txt` from any website URL.
- **[Interactive Public API Explorer](https://llms.free/data)** — Query live JSON or download CSV datasets with zero auth.

---

## Verified Free LLM APIs (9 Active · 8 No Phone Verif.)

All providers below were verified live on **2027-01-01** and work without adding a credit card. Click any provider name for full rate-limit breakdowns, privacy policies, and ready-to-run starter code.

| Provider | Verified Free Limit | No Card | No Phone | OpenAI SDK | Live Status | Base URL | API Key |
| --- | --- | :---: | :---: | :---: | :---: | --- | :---: |
| [**Cloudflare Workers AI**](https://llms.free/apis/cloudflare-workers-ai) | `10,000 Neurons / day` | ✅ Yes | ✅ Yes | ✅ Base URL | 🟢 Up (404ms) | `https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/ai/v1` | [Get Key →](https://dash.cloudflare.com/profile/api-tokens) |
| [**Cohere**](https://llms.free/apis/cohere) | `Trial key · 20 RPM · 1,000 / mo` | ✅ Yes | ✅ Yes | ✅ Base URL | 🟢 Up (141ms) | `https://api.cohere.ai/compatibility/v1` | [Get Key →](https://dashboard.cohere.com/api-keys) |
| [**Google AI Studio**](https://llms.free/apis/google-ai-studio) | `Per model, resets 00:00 PT` | ✅ Yes | ✅ Yes | ✅ Base URL | 🟢 Up (981ms) | `https://generativelanguage.googleapis.com/v1beta/openai` | [Get Key →](https://aistudio.google.com/apikey) |
| [**Groq**](https://llms.free/apis/groq) | `10 RPM · 100 / day` | ✅ Yes | ✅ Yes | ✅ Base URL | 🟢 Up (209ms) | `https://api.groq.com/openai/v1` | [Get Key →](https://console.groq.com/keys) |
| [**NVIDIA NIM**](https://llms.free/apis/nvidia-nim) | `Not published by NVIDIA` | ✅ Yes | 📱 Phone | ✅ Base URL | 🟢 Up (101ms) | `https://integrate.api.nvidia.com/v1` | [Get Key →](https://build.nvidia.com/) |
| [**OpenRouter**](https://llms.free/apis/openrouter) | `20 RPM · 50 / day` | ✅ Yes | ✅ Yes | ✅ Base URL | 🟢 Up (900ms) | `https://openrouter.ai/api/v1` | [Get Key →](https://openrouter.ai/settings/keys) |
| [**OVHcloud AI Endpoints**](https://llms.free/apis/ovhcloud-ai-endpoints) | `2 RPM / IP (no key)` | ✅ Yes | ✅ Yes | ✅ Base URL | 🟢 Up (385ms) | `https://oai.endpoints.kepler.ai.cloud.ovh.net/v1` | [Get Key →](https://www.ovhcloud.com/en/public-cloud/ai-endpoints/) |
| [**SambaNova Cloud**](https://llms.free/apis/sambanova) | `20 RPM · 20 / day · 200K TPD` | ✅ Yes | ✅ Yes | ✅ Base URL | 🟢 Up (136ms) | `https://api.sambanova.ai/v1` | [Get Key →](https://cloud.sambanova.ai/apis) |
| [**Z.AI (Zhipu GLM)**](https://llms.free/apis/z-ai) | `$0 Flash · concurrency cap` | ✅ Yes | ✅ Yes | ✅ Base URL | 🟢 Up (342ms) | `https://api.z.ai/api/paas/v4` | [Get Key →](https://z.ai/manage-apikey/apikey-list) |

> Need to filter by **No Card + No Phone + Vision + Embeddings** interactively? Open the **[full filterable directory on llms.free/apis](https://llms.free/apis)** or check **[30-minute uptime probes on llms.free/status](https://llms.free/status)**.

---

## Trial Credits, Paid-Only & Retired Watchlist (8 Tracked)

Many "free LLM" lists still advertise services that quietly ended their free API tier. We track them transparently so you do not waste time debugging HTTP 402/403 billing errors:

| Provider | Current Status | Official Verification Finding | Checked |
| --- | --- | --- | :---: |
| [**Anthropic (Claude API)**](https://llms.free/apis/anthropic) | 🟠 Paid Only | Pricing docs state that the Claude API has no free tier or self-serve trial and that new accounts do not include free credits. Max ($100), Ultra ($200) and Team (up to $500 pooled) plans include monthly API credits. | `2027-01-01` |
| [**Cerebras Inference**](https://llms.free/apis/cerebras) | 🟡 Trial Credits Only | No permanent free tier. New accounts get $5 trial credits after adding a payment method, expiring after 30 days. | `2027-01-01` |
| [**DeepSeek**](https://llms.free/apis/deepseek) | 🟠 Paid Only | No permanent free API tier; DeepSeek API operates on a prepaid top-up model billed per million tokens, with 50% off-peak discounts. | `2027-01-01` |
| [**GitHub Models**](https://llms.free/apis/github-models) | 🔴 Retired / Discontinued | GitHub Models was fully retired on July 30, 2026; the inference API is no longer available. | `2027-01-01` |
| [**Hugging Face Inference Providers**](https://llms.free/apis/hugging-face) | 🟡 Trial Credits Only | Free accounts get no monthly credits; they must buy credits. PRO, Team and Enterprise include monthly credits. | `2027-01-01` |
| [**LLM7.io**](https://llms.free/apis/llm7) | recheck | Live test on 2026-12-26: a keyless request to gpt-oss:20b returned HTTP 200, further ones returned HTTP 429 (free token allowance reached) and Qwen3.8-Flash returned HTTP 401. The site describes pay-as-you-go access from $5. | `2027-01-01` |
| [**Mistral La Plateforme**](https://llms.free/apis/mistral) | 🔴 Retired / Discontinued | Free mode includes only Vibe usage. Pro, Max and Team plans include API usage, and pay-as-you-go requires prepaid credits. | `2027-01-01` |
| [**OpenAI**](https://llms.free/apis/openai) | 🟡 Trial Credits Only | The OpenAI API usage tiers table lists a Free tier ('User must be in an allowed geography', '$100 / month' usage limit); paid usage tiers begin at Build ($5 in total credit purchases) for standard rate limits across flagship models. | `2027-01-01` |

---

## Open-Weight Models for Local Hardware (11 Benchmarked)

Want **zero rate limits** and **100% local privacy**? Run open-weight models locally with [Ollama](https://llms.free/local/ollama), [LM Studio](https://llms.free/local/lm-studio), [llama.cpp](https://llms.free/local/llama-cpp), or [vLLM](https://llms.free/local/vllm). Use the **[LLM VRAM Calculator](https://llms.free/tools/llm-vram-calculator)** for exact context-window memory budgets.

| Model | Maker | Size | Q4 VRAM | License | Capabilities |
| --- | --- | :---: | :---: | --- | --- |
| [**DeepSeek-R1 8B**](https://llms.free/models/deepseek-r1-8b) | DeepSeek | 8B | `6.7 GB` | MIT | chat, coding |
| [**Gemma 3 12B**](https://llms.free/models/gemma-3-12b) | Google | 12.2B | `11.4 GB` | Gemma Terms | chat, vision |
| [**Gemma 3 27B**](https://llms.free/models/gemma-3-27b) | Google | 27.4B | `21.9 GB` | Gemma Terms | chat, vision, coding |
| [**gpt-oss-120b**](https://llms.free/models/gpt-oss-120b) | OpenAI | 116.8B | `75.5 GB` | Apache 2.0 | chat, tools, coding |
| [**gpt-oss-20b**](https://llms.free/models/gpt-oss-20b) | OpenAI | 20.9B | `14.3 GB` | Apache 2.0 | chat, tools, coding |
| [**Llama 3.1 8B**](https://llms.free/models/llama-3-1-8b) | Meta | 8B | `6.7 GB` | Llama 3.1 Community | chat, tools |
| [**Llama 3.2 3B**](https://llms.free/models/llama-3-2-3b) | Meta | 3.2B | `3.5 GB` | Llama 3.2 Community | chat |
| [**Llama 3.3 70B**](https://llms.free/models/llama-3-3-70b) | Meta | 70.6B | `48 GB` | Llama 3.3 Community | chat, tools, coding |
| [**Mistral Small 3.1 24B**](https://llms.free/models/mistral-small-3-1) | Mistral AI | 24B | `17.1 GB` | Apache 2.0 | chat, vision, tools |
| [**Qwen2.5 7B**](https://llms.free/models/qwen2-5-7b) | Alibaba | 7.6B | `5.9 GB` | Apache 2.0 | chat, tools, coding |
| [**Qwen3 8B**](https://llms.free/models/qwen3-8b) | Alibaba | 8.2B | `6.9 GB` | Apache 2.0 | chat, coding, tools |

---

## Code Examples & AI Coding Tool Configs

All examples in [`code-examples/`](./code-examples/) use verified active endpoints and model IDs (zero `api.example.com` placeholders):

- **Python OpenAI SDK Quickstart:** [`code-examples/python/openai_sdk_quickstart.py`](./code-examples/python/openai_sdk_quickstart.py)
- **Automatic HTTP 429 Multi-Provider Fallback (Python):** [`code-examples/python/multi_provider_fallback.py`](./code-examples/python/multi_provider_fallback.py)
- **Node.js / TypeScript OpenAI SDK Quickstart:** [`code-examples/nodejs/openai_sdk_quickstart.mjs`](./code-examples/nodejs/openai_sdk_quickstart.mjs)
- **cURL Quickstart (including keyless OVHcloud EU):** [`code-examples/curl/quickstart.sh`](./code-examples/curl/quickstart.sh)
- **Cursor IDE Config:** [`code-examples/ai-coding-tools/cursor.md`](./code-examples/ai-coding-tools/cursor.md)
- **Claude Code Env Setup:** [`code-examples/ai-coding-tools/claude-code.md`](./code-examples/ai-coding-tools/claude-code.md)
- **Cline & Continue.dev JSON Config:** [`code-examples/ai-coding-tools/cline-continue.md`](./code-examples/ai-coding-tools/cline-continue.md)
- **Aider CLI Setup:** [`code-examples/ai-coding-tools/aider.md`](./code-examples/ai-coding-tools/aider.md)

---

## Free Public REST API (No Key Required, CORS `*`)

You can consume the exact same live dataset programmatically in your apps, scripts, or AI agents:

```bash
# All verified free APIs that require neither a credit card nor phone verification
curl -s "https://llms.free/api/v1/providers?status=verified&noCard=true&noPhone=true"

# Local open-weight coding models that fit in 8 GB VRAM
curl -s "https://llms.free/api/v1/models?maxVram=8&capability=coding"

# Live 30-minute uptime & latency status for all verified providers
curl -s "https://llms.free/api/v1/status"
```

Static bulk exports are also available at [`https://llms.free/data.json`](https://llms.free/data.json), [`https://llms.free/data/providers.csv`](https://llms.free/data/providers.csv), and [`https://llms.free/data/models.csv`](https://llms.free/data/models.csv).

---

## Contributing

- **Know a genuinely free LLM API (no credit card)?** [Submit a Provider](https://github.com/mrlupien-ai/free-llm-apis/issues/new?template=submit-provider.yml).
- **Spot a changed limit or retired free tier?** [Report a Change](https://github.com/mrlupien-ai/free-llm-apis/issues/new?template=report-change.yml).
- Read [`CONTRIBUTING.md`](./CONTRIBUTING.md) for verification rules and PR guidelines for `code-examples/`.

---

*Last synced automatically on **2027-01-01** from [LLMs.free](https://llms.free) · Licensed under [MIT](./LICENSE).*
