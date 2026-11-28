/**
 * Zero-dependency client for the public llms.free REST API (https://llms.free/data).
 */
const DEFAULT_BASE = 'https://llms.free';

async function requestJson(path, params = {}, base = DEFAULT_BASE) {
  const url = new URL(path, base);
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && v !== '') {
      url.searchParams.set(k, String(v));
    }
  }
  const res = await fetch(url, {
    headers: {
      Accept: 'application/json',
      'User-Agent': 'llms-free-npm/1.0.0 (+https://llms.free)',
    },
    signal: AbortSignal.timeout(12000),
  });
  if (!res.ok) {
    throw new Error(`llms.free API error: HTTP ${res.status} on ${url.pathname}`);
  }
  return res.json();
}

export function getProviders(filters = {}, base = DEFAULT_BASE) {
  return requestJson('/api/v1/providers', filters, base);
}

export function getModels(filters = {}, base = DEFAULT_BASE) {
  return requestJson('/api/v1/models', filters, base);
}

export function getStatus(base = DEFAULT_BASE) {
  return requestJson('/api/v1/status', {}, base);
}
