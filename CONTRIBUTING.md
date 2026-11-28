# Contributing to Free LLM APIs (`llms.free`)

Thank you for helping keep this directory accurate, honest, and up to date!

## How `README.md` Is Maintained

`README.md` is **automatically regenerated every day at 05:00 UTC** from the live public API at [`https://llms.free/api/v1/providers`](https://llms.free/api/v1/providers), [`/api/v1/models`](https://llms.free/api/v1/models), and [`/api/v1/status`](https://llms.free/api/v1/status).

Because `README.md` is auto-generated, please **do not open pull requests that manually edit the provider tables in `README.md`**. Instead:

1. **Submit a new free LLM API provider** → Open an issue using the **[Submit a Free LLM API Provider](https://github.com/mrlupien-ai/free-llm-apis/issues/new?template=submit-provider.yml)** form.
2. **Report a changed rate limit, new credit-card requirement, or retired tier** → Open an issue using **[Report a Changed Limit or Retired Tier](https://github.com/mrlupien-ai/free-llm-apis/issues/new?template=report-change.yml)** (or use the inline report form on any provider page at `llms.free`).
3. **Improve `code-examples/`** → Pull requests adding or improving working, zero-placeholder code examples for Python, Node.js, curl, Cursor, Claude Code, Cline, Continue, Aider, or Open WebUI are very welcome!

## Verification Standards

Every provider listed as **Verified Free** must meet all of the following:

- **Primary source URL** — An official documentation or pricing page confirming the free tier (`HTTP 200`).
- **No credit card required** — Developers can generate a key or send test calls without attaching a payment method.
- **Live endpoint verification** — The OpenAI-compatible base URL or official model catalog responds cleanly to automated daily checks.
- **Honest categorization** — Providers that switched to trial credits, prepaid balances, or paid-only access are moved to the **Trial, Paid-Only & Retired Watchlist** so developers never waste time chasing dead free tiers.
