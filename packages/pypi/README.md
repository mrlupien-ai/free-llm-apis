# `llms-free` (Python SDK & CLI)

Zero-dependency Python client and CLI for **[llms.free](https://llms.free)** — daily-verified **Free LLM APIs** (no credit card), live 30-minute uptime probes, and local open-weight model VRAM specs.

## Install

```bash
pip install llms-free
```

## CLI Usage

```bash
llms-free                          # Verified free LLM APIs (no credit card)
llms-free providers --no-phone     # No card & no phone verification
llms-free models --vram 8          # Open-weight models that fit an 8 GB GPU
llms-free status                   # Live 30-minute uptime & latency probes
```

## Python SDK

```python
from llms_free import get_providers, get_models, get_status

free_apis = get_providers(status="verified", no_phone=True)
local_8gb = get_models(max_vram=8, capability="coding")
live = get_status()
```

## Links
- **Directory & Free Playground:** [https://llms.free](https://llms.free)
- **Public REST API & CSV Exports:** [https://llms.free/data](https://llms.free/data)
- **GitHub Repository:** [https://github.com/mrlupien-ai/free-llm-apis](https://github.com/mrlupien-ai/free-llm-apis)
