#!/usr/bin/env node
import { getProviders, getModels, getStatus } from '../index.mjs';

const args = process.argv.slice(2);
const cmd = args[0] && !args[0].startsWith('-') ? args[0].toLowerCase() : 'providers';

function hasFlag(name) {
  return args.includes(name);
}

function getFlagValue(name) {
  const idx = args.indexOf(name);
  if (idx !== -1 && args[idx + 1] && !args[idx + 1].startsWith('-')) {
    return args[idx + 1];
  }
  const pref = args.find((a) => a.startsWith(`${name}=`));
  return pref ? pref.slice(name.length + 1) : undefined;
}

function printTable(headers, rows) {
  const widths = headers.map((h, i) =>
    Math.max(h.length, ...rows.map((r) => String(r[i] ?? '').length)),
  );
  const line = (cols) => cols.map((c, i) => String(c ?? '').padEnd(widths[i])).join('  ');
  console.log(line(headers));
  console.log(widths.map((w) => '-'.repeat(w)).join('  '));
  for (const r of rows) console.log(line(r));
}

function printHelp() {
  console.log(`llms-free v1.0.0 — Daily-verified Free LLM APIs & Local Models (https://llms.free)

Usage:
  npx llms-free [providers] [--no-phone] [--all] [--q <term>] [--json]
  npx llms-free models [--vram <gb>] [--capability <cap>] [--license <lic>] [--json]
  npx llms-free status [--json]

Examples:
  npx llms-free                          List all verified free LLM APIs (no card)
  npx llms-free --no-phone               Verified free APIs with no phone verification
  npx llms-free models --vram 8          Open-weight models that fit an 8 GB GPU
  npx llms-free status                   Live 30-minute uptime & latency probes

More tools: https://llms.free/tools | Public API: https://llms.free/data`);
}

async function main() {
  if (hasFlag('--help') || hasFlag('-h') || cmd === 'help') {
    printHelp();
    return;
  }
  if (hasFlag('--version') || hasFlag('-v')) {
    console.log('1.0.0');
    return;
  }

  const asJson = hasFlag('--json');

  if (cmd === 'providers') {
    const data = await getProviders({
      status: hasFlag('--all') ? undefined : 'verified',
      noPhone: hasFlag('--no-phone') ? 'true' : undefined,
      q: getFlagValue('--q'),
    });
    if (asJson) {
      console.log(JSON.stringify(data, null, 2));
      return;
    }
    const rows = (data.providers || []).map((p) => [
      p.name,
      p.limits?.unitNote || p.quotaNote || 'See docs',
      p.noPhoneRequired === false ? 'Phone' : 'No phone',
      p.baseUrl || '-',
      p.consoleUrl || p.docsUrl,
    ]);
    console.log(`\nllms.free — ${rows.length} Free LLM APIs (verified live)\n`);
    printTable(['PROVIDER', 'FREE LIMIT', 'PHONE', 'BASE URL', 'GET KEY / DOCS'], rows);
    console.log('\nInteractive filters & playground: https://llms.free\n');
    return;
  }

  if (cmd === 'models') {
    const data = await getModels({
      maxVram: getFlagValue('--vram'),
      capability: getFlagValue('--capability'),
      license: getFlagValue('--license'),
      q: getFlagValue('--q'),
    });
    if (asJson) {
      console.log(JSON.stringify(data, null, 2));
      return;
    }
    const rows = (data.models || []).map((m) => [
      m.name,
      `${m.paramsB}B`,
      `${m.q4Vram8kGb} GB`,
      m.license,
      m.ollamaCommand,
    ]);
    console.log(`\nllms.free — ${rows.length} Open-Weight Local Models\n`);
    printTable(['MODEL', 'SIZE', 'Q4 VRAM (8K)', 'LICENSE', 'OLLAMA COMMAND'], rows);
    console.log('\nExact VRAM math: https://llms.free/tools/llm-vram-calculator\n');
    return;
  }

  if (cmd === 'status') {
    const data = await getStatus();
    if (asJson) {
      console.log(JSON.stringify(data, null, 2));
      return;
    }
    const rows = (data.providers || []).map((p) => [
      p.name,
      p.status.toUpperCase(),
      p.medianLatency24hMs ? `${p.medianLatency24hMs} ms` : '-',
      p.uptimeRecentPct !== null ? `${p.uptimeRecentPct}%` : '-',
      p.docsUrl,
    ]);
    console.log(`\nllms.free — Live 30-Minute API Status (${data.operationalCount}/${data.count} operational)\n`);
    printTable(['PROVIDER', 'STATUS', '24H MEDIAN', 'UPTIME', 'DOCS'], rows);
    console.log('\nFull 90-day timeline: https://llms.free/status\n');
    return;
  }

  console.error(`Unknown command "${cmd}". Run "npx llms-free --help".`);
  process.exit(1);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
