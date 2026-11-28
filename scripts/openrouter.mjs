const upstream = 'https://openrouter.ai';
const rankingPath = '/api/frontend/v1/public/stats/rankings/models?view=week';
const catalogPath = '/api/frontend/v1/public/catalog/catalog/models';
export const throughputPercentiles = ['p50', 'p75', 'p90', 'p95', 'p99'];

async function upstreamData(path) {
  const response = await fetch(new URL(path, upstream), {
    headers: { Accept: 'application/json', 'User-Agent': 'Open-Weight-Model-Price-Index/1.0' },
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error(`OpenRouter returned HTTP ${response.status} for ${path.split('?')[0]}.`);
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
  const ordered = records.filter((row) => row.date?.startsWith(date) && ['standard', 'free'].includes(row.variant) &&
    Number.isFinite(row.rankingMetricValue) && row.rankingMetricValue > 0 && typeof row.model_permaslug === 'string')
    .sort((a, b) => b.rankingMetricValue - a.rankingMetricValue);
  const models = [];
  const used = new Set();
  const catalog = new Map();
  for (let offset = 0; offset < ordered.length && models.length < 20; offset += 45) {
    const rows = ordered.slice(offset, offset + 45);
    const slugs = [...new Set(rows.map((row) => row.model_permaslug))].filter((slug) => !catalog.has(slug));
    if (slugs.length) {
      const query = new URLSearchParams();
      for (const slug of slugs) { query.append('slug', slug); catalog.set(slug, []); }
      const items = await upstreamData(`${catalogPath}?${query}`);
      if (!Array.isArray(items) || !items.length) throw new Error('OpenRouter model catalog data is missing.');
      for (const item of items) catalog.get(item.permaslug)?.push(item);
    }
    for (const row of rows) {
      const item = catalog.get(row.model_permaslug).find((entry) => entry.hf_slug && !entry.hidden && !entry.is_private &&
        entry.endpoint?.variant === row.variant && entry.request_paths?.includes('/api/v1/chat/completions'));
      if (!item) continue;
      const id = item.endpoint.model_variant_slug;
      if (!/^[\w.-]+\/[\w.-]+(?::free)?$/.test(id) || !item.short_name?.trim() || used.has(id)) continue;
      used.add(id);
      models.push({ id, name: item.short_name.trim(), rank: models.length + 1, volume: volume.format(row.rankingMetricValue) });
      if (models.length === 20) break;
    }
  }
  if (models.length !== 20) throw new Error(`OpenRouter returned ${models.length} eligible models; expected 20.`);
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
  const response = await fetch(new URL(`/${model.id}`, upstream), {
    headers: { RSC: '1', Accept: 'text/x-component', 'User-Agent': 'Open-Weight-Model-Price-Index/1.0' },
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error(`OpenRouter returned HTTP ${response.status} for endpoint details for ${model.id}.`);
  const body = await response.text();
  const wire = response.headers.get('Content-Type')?.includes('text/html')
    ? Array.from(body.matchAll(/<script>self\.__next_f\.push\((\[1,"[\s\S]*?"\])\)<\/script>/g), (match) => JSON.parse(match[1])[1]).join('')
    : body;
  const variant = model.id.endsWith(':free') ? 'free' : 'standard';
  const field = /"variantGroups"\s*:\s*\[/.exec(wire);
  if (!field) throw new Error('OpenRouter provider page did not contain endpoint policy data.');
  const group = readArray(wire, field.index + field[0].length - 1).find((entry) => entry.variant === variant);
  if (!Array.isArray(group?.endpoints) || !group.endpoints.length) throw new Error(`OpenRouter returned no endpoint policies for ${model.id}.`);
  const speeds = endpointThroughputs(wire, variant);
  return new Map(group.endpoints.filter((entry) => typeof entry.provider_slug === 'string').map((entry) => [
    entry.provider_slug,
    { privacy: privacyBadge(entry.data_policy), throughput: speeds.get(entry.id) },
  ]));
}

async function modelPrices(model) {
  const data = await upstreamData(`/api/v1/models/${model.id}/endpoints`);
  if (!Array.isArray(data.endpoints) || !data.endpoints.length) throw new Error(`OpenRouter returned no endpoints for ${model.id}.`);
  const details = await modelEndpointDetails(model);
  if (!data.endpoints.some((row) => details.has(row.tag))) throw new Error(`OpenRouter policy and price endpoint IDs did not match for ${model.id}.`);
  const endpoints = data.endpoints.map((row) => {
    const pricing = row.pricing;
    if (!row.provider_name || !row.tag || !pricing) throw new Error(`Incomplete endpoint data for ${model.id}.`);
    const detail = details.get(row.tag);
    const endpoint = { provider: row.provider_name, tag: row.tag, tier: row.service_tier ?? null, rates: tokenRates(pricing), status: row.status ?? null, quantization: row.quantization ?? null, privacy: detail?.privacy ?? 'unreported' };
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
  return { ...model, endpoints };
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
