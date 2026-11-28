/**
 * Daily README synchronizer for https://github.com/mrlupien-ai/free-llm-apis
 *
 * Fetches live verified data from:
 *   - https://llms.free/api/v1/providers
 *   - https://llms.free/api/v1/models
 *   - https://llms.free/api/v1/status
 *
 * Zero external npm dependencies (uses Node 22 built-in fetch).
 * Usage: node scripts/sync-readme.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const API_BASE = process.env.LLMS_FREE_API_BASE || 'https://llms.free';

async function fetchJson(endpoint) {
  const url = `${API_BASE}${endpoint}`;
  const res = await fetch(url, {
    headers: {
      Accept: 'application/json',
      'User-Agent': 'free-llm-apis-readme-sync/1.0 (+https://github.com/mrlupien-ai/free-llm-apis)',
    },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch ${url}: HTTP ${res.status}`);
  }
  return res.json();
}

function escapeCell(value) {
  return String(value ?? '—').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').trim();
}

function formatStatusLabel(statusItem) {
  if (!statusItem) return '—';
  if (statusItem.status === 'operational') {
    const ms = statusItem.medianLatency24hMs ?? statusItem.lastLatencyMs;
    return ms ? `🟢 Up (${ms}ms)` : '🟢 Up';
  }
  if (statusItem.status === 'degraded') return '🟡 Degraded';
  return '⚪ Monitoring';
}

function formatWatchlistStatus(status) {
  switch (status) {
    case 'changed':
      return '🟡 Trial Credits Only';
    case 'paid':
      return '🟠 Paid Only';
    case 'discontinued':
      return '🔴 Retired / Discontinued';
    default:
      return status;
  }
}

async function main() {
  const [providersRes, modelsRes, statusRes] = await Promise.all([
    fetchJson('/api/v1/providers'),
    fetchJson('/api/v1/models'),
    fetchJson('/api/v1/status'),
  ]);

  const providers = providersRes.providers || [];
  const models = modelsRes.models || [];
  const statusList = statusRes.providers || [];
  const statusBySlug = new Map(statusList.map((s) => [s.slug, s]));

  const verified = providers.filter((p) => p.status === 'verified');
  const watchlist = providers.filter((p) => p.status !== 'verified');
  const isNoPhone = (p) =>
    typeof p.noPhoneRequired === 'boolean'
      ? p.noPhoneRequired
      : typeof p.flags?.noPhoneRequired === 'boolean'
        ? p.flags.noPhoneRequired
        : p.slug !== 'nvidia-nim';
  const noPhoneCount = verified.filter(isNoPhone).length;

  const today = new Date().toISOString().slice(0, 10);
  const newestChecked =
    providers
      .map((p) => p.verifiedDate || p.verification?.date)
      .filter(Boolean)
      .sort()
      .pop() || today;

  const verifiedRows = verified
    .map((p) => {
      const limit = p.limits?.unitNote || p.quotaNote || 'See docs';
      const noCardVal = p.noCardRequired ?? p.flags?.noCardRequired ?? false;
      const noCard = noCardVal ? '✅ Yes' : '❌ Card';
      const noPhone = isNoPhone(p) ? '✅ Yes' : '📱 Phone';
      const sdk = p.openaiCompatible ? '✅ Base URL' : 'Native SDK';
      const liveStatus = formatStatusLabel(statusBySlug.get(p.slug));
      const baseUrl = p.baseUrl ? `\`${p.baseUrl}\`` : '—';
      const pageUrl = p.docsUrl || `https://llms.free/apis/${p.slug}`;
      const keyLink = p.consoleUrl
        ? `[Get Key →](${p.consoleUrl})`
        : `[Setup & Key →](${pageUrl})`;
      return `| [**${escapeCell(p.name)}**](${pageUrl}) | \`${escapeCell(limit)}\` | ${noCard} | ${noPhone} | ${sdk} | ${liveStatus} | ${baseUrl} | ${keyLink} |`;
    })
    .join('\n');

  const watchlistRows = watchlist
    .map((p) => {
      const pageUrl = p.docsUrl || `https://llms.free/apis/${p.slug}`;
      const finding = p.finding || p.verification?.finding || p.quotaNote || 'See official policy';
      const date = p.verifiedDate || p.verification?.date || newestChecked;
      return `| [**${escapeCell(p.name)}**](${pageUrl}) | ${formatWatchlistStatus(p.status)} | ${escapeCell(finding)} | \`${date}\` |`;
    })
    .join('\n');

  const modelRows = models
    .map((m) => {
      const pageUrl = m.docsUrl || `https://llms.free/models/${m.slug}`;
      const params = m.paramsB ?? m.params;
      const vram = m.q4Vram8kGb ?? m.vramQ4Gb;
      const caps = (m.capabilities || []).join(', ');
      return `| [**${escapeCell(m.name)}**](${pageUrl}) | ${escapeCell(m.maker)} | ${params}B | \`${vram} GB\` | ${escapeCell(m.license)} | ${escapeCell(caps)} |`;
    })
    .join('\n');

  const md = `# Free LLM APIs & Local Open Models (Daily Verified)

[![Verified Free APIs](https://img.shields.io/badge/Verified%20Free%20APIs-${verified.length}-10b981?style=flat-square)](https://llms.free/apis)
[![Last Verified](https://img.shields.io/badge/Last%20Verified-${newestChecked.replace(/-/g, '--')}-0ea5e9?style=flat-square)](https://llms.free/changes)
[![Live Uptime Status](https://img.shields.io/badge/Live%20Status-30--min%20Probes-22c55e?style=flat-square)](https://llms.free/status)
[![npm llms-free](https://img.shields.io/npm/v/llms-free?label=npm%20llms-free&style=flat-square&color=cb3837)](https://www.npmjs.com/package/llms-free)
[![PyPI llms-free](https://img.shields.io/pypi/v/llms-free?label=PyPI%20llms-free&style=flat-square&color=3775a9)](https://pypi.org/project/llms-free/)

A **daily-verified, zero-fluff directory** of hosted **Free LLM APIs** (no credit card required), live 30-minute uptime status, local open-weight models by GPU/Mac VRAM, and copy-paste configs for **Cursor, Claude Code, Codex CLI, Cline, Continue, Aider, and Python/Node.js**.

> **Auto-synced every day at 05:00 UTC** directly from the public REST API at **[llms.free](https://llms.free)** — every limit is dated and linked to its official documentation, and retired or paid-only tiers are moved to the watchlist immediately so you never waste time on dead endpoints.

### Quick Links on [llms.free](https://llms.free)
- **[Free Zero-Sign-Up Playground](https://llms.free/#playground)** — Test free LLMs live in your browser with System Prompt, Temperature, TTFT/tok/s telemetry, and automatic HTTP 429 fallback.
- **[AI Coding Tool & SDK Code Generator](https://llms.free/tools/llm-code-generator)** — Generate ready-to-paste configs for Cursor, Claude Code, Codex CLI, Cline, Continue, Aider, and Open WebUI.
- **[LLM VRAM Calculator](https://llms.free/tools/llm-vram-calculator)** — Exact weights + KV cache + overhead math for your GPU or Apple Silicon Mac.
- **[llms.txt Studio](https://llms.free/llms-txt)** — Auto-generate and validate \`/llms.txt\` from any website URL.
- **[Interactive Public API Explorer](https://llms.free/data)** — Query live JSON or download CSV datasets with zero auth.

---

## Verified Free LLM APIs (${verified.length} Active · ${noPhoneCount} No Phone Verif.)

All providers below were verified live on **${newestChecked}** and work without adding a credit card. Click any provider name for full rate-limit breakdowns, privacy policies, and ready-to-run starter code.

| Provider | Verified Free Limit | No Card | No Phone | OpenAI SDK | Live Status | Base URL | API Key |
| --- | --- | :---: | :---: | :---: | :---: | --- | :---: |
${verifiedRows}

> Need to filter by **No Card + No Phone + Vision + Embeddings** interactively? Open the **[full filterable directory on llms.free/apis](https://llms.free/apis)** or check **[30-minute uptime probes on llms.free/status](https://llms.free/status)**.

---

## Trial Credits, Paid-Only & Retired Watchlist (${watchlist.length} Tracked)

Many "free LLM" lists still advertise services that quietly ended their free API tier. We track them transparently so you do not waste time debugging HTTP 402/403 billing errors:

| Provider | Current Status | Official Verification Finding | Checked |
| --- | --- | --- | :---: |
${watchlistRows}

---

## Open-Weight Models for Local Hardware (${models.length} Benchmarked)

Want **zero rate limits** and **100% local privacy**? Run open-weight models locally with [Ollama](https://llms.free/local/ollama), [LM Studio](https://llms.free/local/lm-studio), [llama.cpp](https://llms.free/local/llama-cpp), or [vLLM](https://llms.free/local/vllm). Use the **[LLM VRAM Calculator](https://llms.free/tools/llm-vram-calculator)** for exact context-window memory budgets.

| Model | Maker | Size | Q4 VRAM | License | Capabilities |
| --- | --- | :---: | :---: | --- | --- |
${modelRows}

---

## Code Examples & AI Coding Tool Configs

All examples in [\`code-examples/\`](./code-examples/) use verified active endpoints and model IDs (zero \`api.example.com\` placeholders):

- **Python OpenAI SDK Quickstart:** [\`code-examples/python/openai_sdk_quickstart.py\`](./code-examples/python/openai_sdk_quickstart.py)
- **Automatic HTTP 429 Multi-Provider Fallback (Python):** [\`code-examples/python/multi_provider_fallback.py\`](./code-examples/python/multi_provider_fallback.py)
- **Node.js / TypeScript OpenAI SDK Quickstart:** [\`code-examples/nodejs/openai_sdk_quickstart.mjs\`](./code-examples/nodejs/openai_sdk_quickstart.mjs)
- **cURL Quickstart (including keyless OVHcloud EU):** [\`code-examples/curl/quickstart.sh\`](./code-examples/curl/quickstart.sh)
- **Cursor IDE Config:** [\`code-examples/ai-coding-tools/cursor.md\`](./code-examples/ai-coding-tools/cursor.md)
- **Claude Code Env Setup:** [\`code-examples/ai-coding-tools/claude-code.md\`](./code-examples/ai-coding-tools/claude-code.md)
- **Cline & Continue.dev JSON Config:** [\`code-examples/ai-coding-tools/cline-continue.md\`](./code-examples/ai-coding-tools/cline-continue.md)
- **Aider CLI Setup:** [\`code-examples/ai-coding-tools/aider.md\`](./code-examples/ai-coding-tools/aider.md)

---

## Free Public REST API (No Key Required, CORS \`*\`)

You can consume the exact same live dataset programmatically in your apps, scripts, or AI agents:

\`\`\`bash
# All verified free APIs that require neither a credit card nor phone verification
curl -s "https://llms.free/api/v1/providers?status=verified&noCard=true&noPhone=true"

# Local open-weight coding models that fit in 8 GB VRAM
curl -s "https://llms.free/api/v1/models?maxVram=8&capability=coding"

# Live 30-minute uptime & latency status for all verified providers
curl -s "https://llms.free/api/v1/status"
\`\`\`

Static bulk exports are also available at [\`https://llms.free/data.json\`](https://llms.free/data.json), [\`https://llms.free/data/providers.csv\`](https://llms.free/data/providers.csv), and [\`https://llms.free/data/models.csv\`](https://llms.free/data/models.csv).

---

## Contributing

- **Know a genuinely free LLM API (no credit card)?** [Submit a Provider](https://github.com/mrlupien-ai/free-llm-apis/issues/new?template=submit-provider.yml).
- **Spot a changed limit or retired free tier?** [Report a Change](https://github.com/mrlupien-ai/free-llm-apis/issues/new?template=report-change.yml).
- Read [\`CONTRIBUTING.md\`](./CONTRIBUTING.md) for verification rules and PR guidelines for \`code-examples/\`.

---

*Last synced automatically on **${today}** from [llms.free](https://llms.free) · Licensed under [MIT](./LICENSE).*
`;

  const outPath = path.resolve('README.md');
  fs.writeFileSync(outPath, md);
  console.log(
    `sync-readme PASSED: wrote README.md (${verified.length} verified free APIs, ${watchlist.length} watchlist, ${models.length} local models, verified ${newestChecked}).`,
  );
}

main().catch((err) => {
  console.error('sync-readme FAILED:', err);
  process.exit(1);
});
