import { setTimeout as delay } from 'node:timers/promises';

const upstream = 'https://openrouter.ai';
const rankingPath = '/api/frontend/v1/public/stats/rankings/models?view=week';
const catalogPath = '/api/frontend/v1/public/catalog/catalog/models';
const effectivePricingPath = '/api/frontend/v1/public/stats/effective-pricing';
export const weeklyModelLimit = 50;
export const throughputPercentiles = ['p50', 'p75', 'p90', 'p95', 'p99'];

async function upstreamResponse(path, headers, timeout = 10000) {
  for (let attempt = 1; ; attempt++) {
    let response;
    try {
      response = await fetch(new URL(path, upstream), {
        headers: { 'User-Agent': 'Open-Weight-Model-Price-Index/1.0', ...headers },
        signal: AbortSignal.timeout(timeout),
      });
    } catch (error) {
      if (attempt === 3) throw new Error(`OpenRouter could not be reached for ${path.split('?')[0]}.`, { cause: error });
    }
    if (response) {
      if (attempt === 3 || (response.status !== 429 && response.status < 500)) return response;
      await response.body?.cancel();
    }
    await delay(attempt * 1000);
  }
}

async function upstreamData(path, { allowMissingModel = false } = {}) {
  const response = await upstreamResponse(path, { Accept: 'application/json' });
  if (!response.ok) {
    if (allowMissingModel && response.status === 404 && response.headers.get('Content-Type')?.includes('application/json')) {
      const { error } = await response.json();
      if (error?.code === 404) return { endpoints: [] };
    }
    throw new Error(`OpenRouter returned HTTP ${response.status} for ${path.split('?')[0]}.`);
  }
  const body = await response.json();
  if (!body.data) throw new Error(`OpenRouter response data is missing for ${path.split('?')[0]}.`);
  return body.data;
}

const volume = new Intl.NumberFormat('en-US', { notation: 'compact', maximumSignificantDigits: 3 });

async function weeklyModels() {
  const records = await upstreamData(rankingPath);
  if (!Array.isArray(records)) throw new Error('OpenRouter weekly rankings have an unexpected format.');
  const date = records.map((row) => row.date?.slice(0, 10)).filter((value) => /^\d{4}-\d{2}-\d{2}$/.test(value)).sort().at(-1);
  if (!date) throw new Error('OpenRouter did not report a weekly data date.');

  // Match the leaderboard by summing the weekly response's token totals per variant.
  const totals = new Map();
  for (const row of records) {
    const key = row.variant_permaslug;
    if (!key || key.toLowerCase() === 'others' || row.variant === 'batch' || key.endsWith(':batch')) continue;
    const tokens = row.total_prompt_tokens + (row.total_completion_tokens ?? 0);
    if (!Number.isFinite(tokens) || tokens < 0) throw new Error(`Invalid weekly token total for ${key}.`);
    totals.set(key, (totals.get(key) ?? 0) + tokens);
  }
  const ordered = [...totals].sort((a, b) => b[1] - a[1]);
  const models = [];
  const used = new Set();
  const queried = new Set();
  const catalog = new Map();
  const batchSize = 45;
  for (let offset = 0; offset < ordered.length && models.length < weeklyModelLimit; offset += batchSize) {
    const rows = ordered.slice(offset, offset + batchSize);
    const slugs = [...new Set(rows.map(([key]) => key.split(':')[0]))].filter((slug) => !queried.has(slug));
    if (slugs.length) {
      const query = new URLSearchParams(slugs.map((slug) => ['slug', slug]));
      const items = await upstreamData(`${catalogPath}?${query}`);
      if (!Array.isArray(items)) throw new Error('OpenRouter model catalog data is missing.');
      for (const slug of slugs) queried.add(slug);
      for (const item of items) catalog.set(item.endpoint?.model_variant_permaslug ?? item.permaslug, item);
    }
    for (const [key, tokens] of rows) {
      const [base, variant] = key.split(':');
      // OpenRouter classifies openness using the standard model, or the free model if necessary.
      const primary = catalog.get(base) ?? catalog.get(`${base}:free`);
      if (!primary?.hf_slug || primary.endpoint?.provider_name === 'Stealth') continue;
      const item = catalog.get(key) ?? primary;
      if (item.output_modalities?.some((modality) => modality === 'embeddings' || modality === 'decisions')) continue;
      const suffix = variant ? `:${variant}` : '';
      const id = item.endpoint?.model_variant_permaslug === key
        ? item.endpoint.model_variant_slug
        : `${primary.slug}${suffix}`;
      const name = item.short_name?.trim().replace(/ \(free\)$/, '');
      if (!/^[\w.-]+\/[\w.-]+(?::[\w.-]+)?$/.test(id ?? '') || !name || used.has(id)) {
        throw new Error(`OpenRouter catalog did not resolve a unique model for ${key}.`);
      }
      used.add(id);
      models.push({ id, permaslug: base, variant: variant ?? 'standard', name: variant === 'free' ? `${name} (free)` : name, rank: models.length + 1, volume: volume.format(tokens) });
      if (models.length === weeklyModelLimit) break;
    }
  }
  if (models.length !== weeklyModelLimit) throw new Error(`OpenRouter returned ${models.length} eligible models; expected ${weeklyModelLimit}.`);
  return { date, models };
}

function price(raw, key) {
  const value = raw[key];
  const number = Number(value) * 1e6;
  if (value === undefined || value === null || value === '' || !Number.isFinite(number) || number < 0) throw new Error(`Invalid ${key} rate.`);
  return Number(number.toPrecision(12));
}

function tokenRates(raw) {
  if (Number(raw.request ?? 0) !== 0) throw new Error('An endpoint added a flat request fee.');
  return [price(raw, 'prompt'), raw.input_cache_read != null ? price(raw, 'input_cache_read') : null, price(raw, 'completion')];
}

function privacyBadge(policy) {
  if (policy?.training === true) return 'train';
  if (policy?.training !== false || typeof policy.retainsPrompts !== 'boolean') return 'unreported';
  if (policy.retainsPrompts) return 'logs';
  return policy.safetyRetention ? 'safety' : 'private';
}

function readArray(wire, start) {
  let depth = 0;
  let inString = false;
  let escaped = false;
  for (let i = start; i < wire.length; i++) {
    const character = wire[i];
    if (inString) {
      if (escaped) escaped = false;
      else if (character === '\\') escaped = true;
      else if (character === '"') inString = false;
    } else if (character === '"') inString = true;
    else if (character === '[') depth++;
    else if (character === ']' && --depth === 0) return JSON.parse(wire.slice(start, i + 1));
  }
  throw new Error('OpenRouter provider page data was incomplete.');
}

function endpointThroughputs(wire, variant) {
  const statsQueries = wire.matchAll(/"queryKey":\["model-page","endpointStats",(\{[^}]*\})\]/g);
  for (const query of statsQueries) {
    const key = JSON.parse(query[1]);
    if (key.variant !== variant || key.perfWorkload !== 'text_generation') continue;
    const start = wire.lastIndexOf('{"dehydratedAt":', query.index);
    if (start < 0) continue;
    const data = /^\{"dehydratedAt":\d+,"state":\{"data":\[/.exec(wire.slice(start, start + 100));
    if (!data) continue;
    const rows = readArray(wire, start + data[0].length - 1);
    return new Map(rows.flatMap(({ id, stats }) => {
      if (!id || stats?.endpoint_id !== id) return [];
      const values = throughputValues(stats, (percentile) => percentile + '_throughput');
      return [[id, values]];
    }));
  }
  return new Map();
}

function throughputValues(data, keyFor) {
  return Object.fromEntries(throughputPercentiles.flatMap((percentile) => {
    const speed = data?.[keyFor(percentile)];
    return Number.isFinite(speed) && speed >= 0 ? [[percentile, Number(speed.toPrecision(12))]] : [];
  }));
}

async function modelEndpointDetails(model) {
  const response = await upstreamResponse(`/${model.id}`, { RSC: '1', Accept: 'text/x-component' }, 15000);
  if (!response.ok) throw new Error(`OpenRouter returned HTTP ${response.status} for endpoint details for ${model.id}.`);
  const body = await response.text();
  const wire = response.headers.get('Content-Type')?.includes('text/html')
    ? Array.from(body.matchAll(/<script>self\.__next_f\.push\((\[1,"[\s\S]*?"\])\)<\/script>/g), (match) => JSON.parse(match[1])[1]).join('')
    : body;
  const { variant } = model;
  const field = /"variantGroups"\s*:\s*\[/.exec(wire);
  if (!field) throw new Error('OpenRouter provider page did not contain endpoint policy data.');
  const group = readArray(wire, field.index + field[0].length - 1).find((entry) => entry.variant === variant);
  if (!Array.isArray(group?.endpoints) || !group.endpoints.length) throw new Error(`OpenRouter returned no endpoint policies for ${model.id}.`);
  const speeds = endpointThroughputs(wire, variant);
  return new Map(group.endpoints.filter((entry) => typeof entry.provider_slug === 'string').map((entry) => [
    entry.provider_slug,
    { id: entry.id, privacy: privacyBadge(entry.data_policy), throughput: speeds.get(entry.id), streamCancellation: entry.can_abort },
  ]));
}

async function endpointCacheHitRates(model) {
  const query = new URLSearchParams({ permaslug: model.permaslug, variant: model.variant });
  const { providerSummaries } = await upstreamData(`${effectivePricingPath}?${query}`);
  if (!Array.isArray(providerSummaries)) throw new Error(`OpenRouter returned invalid effective pricing data for ${model.id}.`);
  const rates = new Map();
  for (const { endpointId, cacheHitRate } of providerSummaries) {
    if (cacheHitRate == null) continue;
    if (typeof endpointId !== 'string' || !Number.isFinite(cacheHitRate) || cacheHitRate < 0 || cacheHitRate > 1) {
      throw new Error(`OpenRouter returned an invalid cache hit rate for ${model.id}.`);
    }
    rates.set(endpointId, cacheHitRate);
  }
  return rates;
}

async function modelPrices(model) {
  const { id, name, rank, volume } = model;
  const snapshotModel = { id, name, rank, volume };
  const data = await upstreamData(`/api/v1/models/${model.id}/endpoints`, { allowMissingModel: true });
  if (!Array.isArray(data.endpoints)) throw new Error(`OpenRouter returned invalid endpoint data for ${model.id}.`);
  if (!data.endpoints.length) return { ...snapshotModel, endpoints: [] };
  const [details, cacheHitRates] = await Promise.all([modelEndpointDetails(model), endpointCacheHitRates(model)]);
  if (!data.endpoints.some((row) => details.has(row.tag))) throw new Error(`OpenRouter policy and price endpoint IDs did not match for ${model.id}.`);
  const endpoints = data.endpoints.map((row) => {
    const pricing = row.pricing;
    if (!row.provider_name || !row.tag || !pricing) throw new Error(`Incomplete endpoint data for ${model.id}.`);
    const detail = details.get(row.tag);
    const endpoint = { provider: row.provider_name, tag: row.tag, tier: row.service_tier ?? null, rates: tokenRates(pricing), status: row.status ?? null, quantization: row.quantization ?? null, privacy: detail?.privacy ?? 'unreported' };
    if (detail?.id) endpoint.endpointId = detail.id;
    const cacheHitRate = cacheHitRates.get(detail?.id);
    if (cacheHitRate !== undefined) endpoint.cacheHitRate = cacheHitRate;
    if (typeof detail?.streamCancellation === 'boolean') endpoint.streamCancellation = detail.streamCancellation;
    const throughput = { ...throughputValues(row.throughput_last_30m, (percentile) => percentile), ...detail?.throughput };
    if (Object.keys(throughput).length) endpoint.throughput = throughput;
    if (pricing.input_cache_write != null) endpoint.write = price(pricing, 'input_cache_write');
    if (pricing.overrides?.length) endpoint.schedule = pricing.overrides.map((entry) => {
      const known = ['utc_days', 'utc_start', 'utc_end', 'prompt', 'completion', 'input_cache_read', 'request', 'discount'];
      if (Object.keys(entry).some((key) => !known.includes(key))) throw new Error(`Unknown scheduled pricing rule for ${model.id}.`);
      const effective = { ...pricing, ...entry };
      const rule = { rates: tokenRates(effective) };
      for (const key of ['utc_days', 'utc_start', 'utc_end']) if (key in entry) rule[key] = entry[key];
      return rule;
    });
    return endpoint;
  });
  return { ...snapshotModel, endpoints };
}

export async function collectSnapshot(previousWeekThrough) {
  const { date, models } = await weeklyModels();
  if (previousWeekThrough && date < previousWeekThrough) {
    throw new Error(`OpenRouter reported ${date}, older than the saved ranking date ${previousWeekThrough}.`);
  }
  const priced = [];
  for (let i = 0; i < models.length; i += 5) {
    priced.push(...await Promise.all(models.slice(i, i + 5).map(modelPrices)));
  }
  const refreshedAt = new Date().toISOString();
  return { weekThrough: date, pricingDate: refreshedAt.slice(0, 10), models: priced, refreshedAt };
}
