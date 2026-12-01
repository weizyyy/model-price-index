import { readFile, rename, rm, writeFile } from 'node:fs/promises';
import { collectSnapshot, throughputPercentiles, weeklyModelLimit } from './openrouter.mjs';

const destination = new URL('../dist/models.js', import.meta.url);
const pending = new URL(`./models.js.${process.pid}.tmp`, destination);
const scriptPrefix = 'window.OPEN_MODEL_DATA = ';
const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const endpointIdPattern = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

async function readSnapshot() {
  try {
    return parseSnapshot(await readFile(destination, 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
}

function parseSnapshot(source) {
  const script = source.trimEnd();
  if (!script.startsWith(scriptPrefix) || !script.endsWith(';')) {
    throw new Error('Unexpected format in dist/models.js.');
  }
  return JSON.parse(script.slice(scriptPrefix.length, -1));
}

function verify(snapshot) {
  if (!snapshot || !datePattern.test(snapshot.weekThrough) || !datePattern.test(snapshot.pricingDate) ||
      !Number.isFinite(Date.parse(snapshot.refreshedAt)) || snapshot.pricingDate !== snapshot.refreshedAt.slice(0, 10) ||
      snapshot.weekThrough > snapshot.pricingDate || snapshot.models?.length !== weeklyModelLimit ||
      new Set(snapshot.models.map(({ id }) => id)).size !== weeklyModelLimit ||
      snapshot.models.some((model, index) => model.rank !== index + 1 || !Array.isArray(model.endpoints))) {
    throw new Error(`The snapshot must contain a weekly ranking date and endpoint results for ${weeklyModelLimit} distinct models.`);
  }
  const endpoints = snapshot.models.flatMap(({ endpoints }) => endpoints).filter(({ status }) => status !== -5);
  const missingEndpointId = endpoints.find(({ endpointId }) => !endpointIdPattern.test(endpointId ?? ''));
  if (missingEndpointId) throw new Error(`Missing or invalid OpenRouter endpoint ID for ${missingEndpointId.tag}.`);
  const coverage = Object.fromEntries(throughputPercentiles.map((key) => [
    key, endpoints.filter(({ throughput }) => Number.isFinite(throughput?.[key])).length,
  ]));
  if (Object.values(coverage).includes(0)) throw new Error('OpenRouter did not report all five throughput percentiles.');
  const reportedCacheRates = endpoints.flatMap((endpoint) => Object.hasOwn(endpoint, 'cacheHitRate') ? [endpoint.cacheHitRate] : []);
  if (!reportedCacheRates.length || reportedCacheRates.some((rate) => !Number.isFinite(rate) || rate < 0 || rate > 1)) {
    throw new Error('The snapshot must contain valid observed cache hit rates.');
  }
  const streamCancellationCoverage = endpoints.filter(({ streamCancellation }) => typeof streamCancellation === 'boolean').length;
  if (!streamCancellationCoverage) throw new Error('OpenRouter did not report stream cancellation support.');
  const withoutPrices = snapshot.models.filter((model) => !model.endpoints.some(({ status }) => status !== -5)).map(({ id }) => id);
  return { rankingThrough: snapshot.weekThrough, refreshedAt: snapshot.refreshedAt, models: snapshot.models.length, withoutPrices, endpoints: endpoints.length, throughputCoverage: coverage, cacheHitCoverage: reportedCacheRates.length, streamCancellationCoverage };
}

async function update() {
  const flags = process.argv.slice(2);
  if (flags.length === 1 && flags[0] === '--check') return JSON.stringify(verify(await readSnapshot()));
  if (flags.length === 2 && flags[0] === '--check-published') {
    const url = new URL(flags[1]);
    url.searchParams.set('refresh-check', Date.now());
    const response = await fetch(url, { signal: AbortSignal.timeout(15_000) });
    if (!response.ok) throw new Error(`Could not read the public snapshot (HTTP ${response.status}).`);
    return verify(parseSnapshot(await response.text())).refreshedAt;
  }
  if (flags.length) throw new Error('Usage: node scripts/refresh.mjs [--check | --check-published URL]');
  const previous = await readSnapshot();
  const snapshot = await collectSnapshot(previous?.weekThrough);
  const summary = verify(snapshot);
  const script = `${scriptPrefix}${JSON.stringify(snapshot, null, 2)};\n`;
  try {
    await writeFile(pending, script, { encoding: 'utf8', flag: 'wx' });
    await rename(pending, destination);
  } finally {
    await rm(pending, { force: true });
  }
  return JSON.stringify(summary);
}

try {
  console.log(await update());
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
