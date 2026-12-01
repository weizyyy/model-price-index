'use strict';

(() => {
  const copy = {
    en: {
      skip: 'Skip to calculator', brand: 'Open-Weight Model Price Index', language: 'Language', kicker: 'OPENROUTER WEEKLY TOP 50', title: 'Find the lowest-cost provider.',
      intro: 'Compare the most-used open-weight models using your output ratio and cache hit rate.', usageThrough: 'Usage through', ranking: 'OpenRouter leaderboard',
      models: 'Open-weight models', search: 'Find a model', noModels: 'No models match your search.', modelSource: 'Source prices', workload: 'Workload',
      output: 'Output / total input', cache: 'Cached / total input', outputPct: 'Output / total input (%)', cachePct: 'Cached / total input (%)',
      cacheHitRate: 'Cache hit rate', providersData: 'Providers Data',
      cacheTolerance: 'Warning threshold', cacheToleranceLabel: 'Cache warning threshold (percentage points)', cacheToleranceUnit: 'pp',
      cacheToleranceError: 'Enter a threshold from 0 to 100 percentage points.',
      cacheWarning: (value, unit) => `Some endpoints may fall short of your target. Their observed cache hit rates are more than ${value} ${unit} below it.`,
      cacheExcluded: (value, unit) => `Endpoints with observed cache hit rates more than ${value} ${unit} below your target have been excluded.`,
      excludeCacheShortfall: 'Exclude endpoints below the cache threshold',
      noCacheData: 'No eligible endpoints have a reported cache hit rate.',
      noCacheMatches: 'No eligible endpoints remain after the cache hit rate exclusion.',
      sharedCacheHint: 'The chart and formulas explore a shared cache ratio.',
      includeTiers: 'Include non-standard endpoints', streamCancellation: 'Stream cancellation', pricingPeriod: 'Pricing period', utcOffset: 'UTC offset', daily: 'Every day', dayRange: (a, b) => `${a}–${b}`,
      weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], inputError: 'Enter a non-negative output ratio and a cache ratio between 0% and 100%.', outputError: 'Enter a non-negative output ratio.',
      quantization: 'Quantization', quantAny: 'Any', quant8: '8-bit', quant4: '4-bit', quantNot4: 'Exclude 4-bit', quantOther: 'Exclude 8-bit and 4-bit', quantUnknown: 'Not listed', quantUnknownShort: 'N/L',
      dataPolicy: 'Data policy', policyPrivate: 'No prompt retention or training.', policyLogs: 'May retain prompts. Does not train on prompts.', policyTrain: 'May use prompts for training.',
      policySafety: 'May retain prompts and responses for abuse prevention. Does not use them for training.', policyUnreported: 'Unreported',
      throughput: 'Throughput', throughputPercentile: 'Throughput percentile', throughputMinimum: 'Throughput must exceed this many output tokens per second', throughputAny: 'No minimum',
      throughputHint: 'From the OpenRouter snapshot. Setting a threshold excludes endpoints with missing speed data.', throughputError: 'Enter a non-negative throughput.',
      theme: 'Appearance', themeSystem: 'System', themeLight: 'Light', themeDark: 'Dark',
      noEligible: 'No eligible endpoints match these filters.', noPrices: 'No current endpoint prices on OpenRouter.',
      tied: 'Tied for lowest cost', unit: 'Total cost / 1M tokens', chartTitle: 'Where the cheapest provider changes',
      cheapestEndpoint: 'Lowest-cost endpoint', secondEndpoint: 'Second-lowest-cost endpoint', thirdEndpoint: 'Third-lowest-cost endpoint',
      endpointChartTitle: 'Where the cheapest endpoint changes', endpointChartAria: 'Lowest-cost endpoint by output and cache ratio',
      yourMix: 'Your mix', chartAria: 'Lowest-cost provider by output and cache ratio', legend: 'Chart legend', outside: 'Output / total input · your mix is beyond this range',
      atOutput: (r) => `At ${r} output, by cache share`, across: 'All cache shares', formulaTitle: 'Cost formulas', formulaUnit: 'USD per 1M total input',
      formulaKey: 'Use decimal ratios: r = output / total input, c = cached / total input. The lowest formula wins.',
      allRates: 'All eligible endpoint rates', provider: 'Endpoint', input: 'Input', cacheRead: 'Cache read', outputRate: 'Output', estimated: 'Est. cost',
      endpointDetails: (tag) => `Open ${tag} on OpenRouter (new tab)`, endpointRank: (rank) => `Price rank #${rank}`,
      copyEndpoint: (tag) => `Copy ${tag}`, copiedEndpoint: (tag) => `Copied ${tag}`, copyEndpointError: (tag) => `Could not copy ${tag}`,
      fixedCash: 'per 1M tokens',
      write: (price) => `Cache write ${price} / 1M`, costTime: (date) => `OpenRouter pricing snapshot · ${date}`,
      method: 'Estimates assume requests meet endpoint limits and exclude cache-write fees. Unpriced cache reads use the ordinary input rate. Endpoints whose snapshot status is −5 are omitted.',
      cacheSource: 'Cache hit rates come from OpenRouter endpoint usage for the UTC day of the snapshot. Providers Data mode includes endpoints with a reported cache hit rate.',
      dataCredit: 'Weekly rankings and token usage from', dataSelection: '(top 50 eligible open-weight models)',
      trademark: 'OpenRouter is a U.S. registered trademark of OpenRouter, Inc., and trademarks appearing in provider names belong to their respective owners.',
      repository: 'View the source on GitHub',
      methodology: 'Ranking methodology', volume: (rank, volume) => `#${rank} THIS WEEK · ${volume} TOKENS`,
    },
    zh: {
      skip: '跳至计算器', brand: '开放权重模型价格指数', language: '语言', kicker: 'OPENROUTER 开放权重模型周榜前 50', title: '找到最便宜的供应商',
      intro: '用输出比例和缓存命中率，比较 OpenRouter 热门开放权重模型的调用成本。', usageThrough: '用量统计截至', ranking: 'OpenRouter 排行榜',
      models: '开放权重模型', search: '查找模型', noModels: '没有匹配的模型。', modelSource: '报价来源', workload: '用量参数',
      output: '输出 / 总输入', cache: '缓存读取 / 总输入', outputPct: '输出 / 总输入（%）', cachePct: '缓存读取 / 总输入（%）',
      cacheHitRate: '缓存命中率', providersData: '提供商数据',
      cacheTolerance: '预警阈值', cacheToleranceLabel: '缓存命中率预警阈值（百分点）', cacheToleranceUnit: '百分点',
      cacheToleranceError: '请输入 0 至 100 之间的百分点数值。',
      cacheWarning: (value) => `部分端点可能达不到目标。采集到的缓存命中率比你设定的值低超过 ${value} 个百分点。`,
      cacheExcluded: (value) => `已排除实测缓存命中率比目标低超过 ${value} 个百分点的端点。`,
      excludeCacheShortfall: '排除缓存命中率未达标的端点',
      noCacheData: '符合筛选条件的端点暂无缓存命中率数据。',
      noCacheMatches: '排除缓存命中率未达标的端点后，没有可比较的报价。',
      sharedCacheHint: '下方图表和公式使用统一的缓存占比，供情景比较。',
      includeTiers: '包含非标准服务档位', streamCancellation: '中断流式传输', pricingPeriod: '报价时段', utcOffset: 'UTC 偏移', daily: '每天', dayRange: (a, b) => `${a}至${b}`,
      weekdays: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'], inputError: '请输入非负的输出比例和 0% 至 100% 的缓存比例。', outputError: '请输入非负的输出比例。',
      quantization: '量化精度', quantAny: '不限', quant8: '8 位', quant4: '4 位', quantNot4: '排除 4 位', quantOther: '排除 8 位和 4 位', quantUnknown: '未注明', quantUnknownShort: '未注明',
      dataPolicy: '数据政策', policyPrivate: '不留存提示词，也不用于训练。', policyLogs: '可能留存提示词，但不用于训练。', policyTrain: '可能使用提示词训练。',
      policySafety: '可能为防止滥用而留存提示词和回复，留存内容不用于训练。', policyUnreported: '未标注',
      throughput: '吞吐量', throughputPercentile: '吞吐量百分位', throughputMinimum: '每秒输出 token 数必须高于此值', throughputAny: '不限',
      throughputHint: '来自 OpenRouter 数据快照。设置门槛后，缺少吞吐数据的端点将被排除。', throughputError: '请输入非负的吞吐量。',
      theme: '外观', themeSystem: '跟随系统', themeLight: '浅色', themeDark: '深色',
      noEligible: '当前筛选条件下没有可比较的端点。', noPrices: 'OpenRouter 暂无该模型的端点报价。',
      tied: '并列最低价', unit: '每百万 token 总价', chartTitle: '最低价供应商如何切换',
      cheapestEndpoint: '最低价端点', secondEndpoint: '次低价端点', thirdEndpoint: '第三低价端点',
      endpointChartTitle: '最低价端点如何切换', endpointChartAria: '按输出比例和缓存比例显示最低价端点',
      yourMix: '当前用量', chartAria: '按输出比例和缓存比例显示最低价供应商', legend: '图例', outside: '输出 / 总输入 · 当前比例超出图示范围',
      atOutput: (r) => `输出比例为 ${r} 时，按缓存占比分段`, across: '任意缓存占比', formulaTitle: '费用公式', formulaUnit: '美元 / 百万总输入 token',
      formulaKey: '比例用小数代入。r = 输出 / 总输入，c = 缓存读取 / 总输入。取所有公式中的最低值。',
      allRates: '查看所有纳入比较的端点报价', provider: '端点', input: '普通输入', cacheRead: '缓存读取', outputRate: '输出', estimated: '估算费用',
      endpointDetails: (tag) => `在新标签页打开 OpenRouter 上的 ${tag}`, endpointRank: (rank) => `报价第 ${rank} 名`,
      copyEndpoint: (tag) => `复制 ${tag}`, copiedEndpoint: (tag) => `已复制 ${tag}`, copyEndpointError: (tag) => `无法复制 ${tag}`,
      fixedCash: '每百万 token',
      write: (price) => `缓存写入 ${price} / 百万 token`, costTime: (date) => `OpenRouter 报价快照 · ${date}`,
      method: '费用估算假定请求满足端点限制。缓存写入费另计。未列缓存读取价的端点按普通输入价计算。报价快照中状态为 −5 的端点不参与比较。',
      cacheSource: '缓存命中率来自 OpenRouter 在采集当天（UTC）的端点用量统计。使用提供商数据时，只纳入有命中率记录的端点。',
      dataCredit: '周榜和调用量数据来自', dataSelection: '（选取符合条件的前 50 名开放权重模型）',
      trademark: 'OpenRouter 是 OpenRouter, Inc. 在美国的注册商标，提供商名称涉及的商标归各自权利人所有。',
      repository: '在 GitHub 查看源码',
      methodology: '排行榜计算口径', volume: (rank, volume) => `本周第 ${rank} 名 · ${volume} TOKEN`,
    },
  };

  const lightRegions = [
    ['#c9e9d5', '#549c74'], ['#d7e5fa', '#7899c6'], ['#f6e7bd', '#b19547'], ['#eddbf0', '#a67caa'],
    ['#f8dcd3', '#bc8478'], ['#d0efed', '#5c9f9c'], ['#e8eaca', '#9a9f65'], ['#e3e0f6', '#8d81b6'],
  ];
  const darkRegions = [
    ['#28533d', '#79c397'], ['#314a6c', '#91b9ef'], ['#594b23', '#d8bd65'], ['#523758', '#d8a3dc'],
    ['#603d35', '#e3a190'], ['#244e51', '#7bc6c3'], ['#4b512d', '#b3bc72'], ['#454064', '#afa0ed'],
  ];
  const chartThemes = {
    light: { regions: lightRegions, axis: '#53665b', grid: '#385a4a27', label: '#263b30', marker: '#14231e', outline: '#fff' },
    dark: { regions: darkRegions, axis: '#afc3b5', grid: '#d9ece34a', label: '#f1f8f3', marker: '#f1f8f3', outline: '#18241e' },
  };
  const preferenceKey = 'open-model-index-preferences';
  const cookiePath = new URL('.', location.href).pathname;
  const localFile = location.protocol === 'file:';

  function readPreferences() {
    try {
      const raw = localFile ? localStorage.getItem(preferenceKey) : readPreferenceCookie();
      const saved = raw ? JSON.parse(raw) : null;
      return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
    } catch {
      return {};
    }
  }

  function readPreferenceCookie() {
    const cookie = document.cookie.split(/;\s*/).find((entry) => entry.startsWith(`${preferenceKey}=`));
    return cookie && decodeURIComponent(cookie.slice(preferenceKey.length + 1));
  }

  function writePreferences(preferences) {
    try {
      const raw = JSON.stringify(preferences);
      if (localFile) localStorage.setItem(preferenceKey, raw);
      else {
        const secure = location.protocol === 'https:' ? '; Secure' : '';
        document.cookie = `${preferenceKey}=${encodeURIComponent(raw)}; Path=${cookiePath}; Max-Age=31536000; SameSite=Lax${secure}`;
      }
    } catch { /* Preferences are optional. */ }
  }

  function remember(name, value) {
    const saved = readPreferences();
    saved[name] = typeof value === 'function' ? value(saved[name]) : value;
    writePreferences(saved);
  }

  const preferences = readPreferences();
  try {
    for (const [name, options] of [['language', ['en', 'zh']], ['theme', ['system', 'light', 'dark']]]) {
      const legacyKey = `open-model-index-${name}`;
      const previous = localStorage.getItem(legacyKey);
      if (!options.includes(previous)) continue;
      if (!options.includes(preferences[name])) {
        preferences[name] = previous;
        remember(name, previous);
      }
      if (options.includes(readPreferences()[name])) localStorage.removeItem(legacyKey);
    }
  } catch { /* Legacy preferences may be unavailable. */ }

  const { models, weekThrough, pricingDate } = window.OPEN_MODEL_DATA;
  const pricing = window.PriceIndex;
  const byId = (id) => document.getElementById(id);
  const modelSearch = byId('model-search');
  const output = byId('output');
  const cache = byId('cache');
  const outputRange = byId('output-range');
  const cacheRange = byId('cache-range');
  const providersData = byId('providers-data');
  const cacheTolerance = byId('cache-tolerance');
  const cacheToleranceError = byId('cache-tolerance-error');
  const excludeCacheShortfall = byId('exclude-cache-shortfall');
  const tiers = byId('tiers');
  const streamCancellation = byId('stream-cancellation');
  const quantization = byId('quantization');
  const policyFilter = byId('policy-filter');
  const policyOptions = [...policyFilter.querySelectorAll('input')];
  const policyIcons = new Map([...policyFilter.querySelectorAll('label[data-policy]')].map((label) => [
    label.dataset.policy, { name: label.querySelector('span').textContent, icon: label.querySelector('svg') },
  ]));
  const throughputPercentile = byId('throughput-percentile');
  const throughputMinimum = byId('throughput-minimum');
  const themeButtons = [...document.querySelectorAll('button[data-theme-choice]')];
  let themePreference = themeButtons.some((button) => button.dataset.themeChoice === preferences.theme) ? preferences.theme : 'system';
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
  const utcOffset = byId('utc-offset');
  const periodButtons = byId('period-buttons');
  const chart = byId('chart');
  const boundaryTooltip = byId('boundary-tooltip');
  const boundaryDot = byId('boundary-dot');
  const rateTable = byId('rates-details');
  const rateHeaders = rateTable.querySelector('thead');
  const endpointCount = byId('eligible-endpoint-count');
  const endpointLink = byId('endpoint-details-link').content.firstElementChild;
  const endpointCopyButton = byId('endpoint-copy-button').content.firstElementChild;
  const endpointCopyStatus = byId('endpoint-copy-status');
  const sortHeaders = new Map([...rateHeaders.querySelectorAll('button[data-sort]')].map((button) => [button.dataset.sort, button.parentElement]));
  const savedSort = sortHeaders.has(preferences.sort?.column) ? preferences.sort : null;
  const rateSort = { column: savedSort?.column ?? 'estimated', ascending: savedSort?.ascending !== false };
  const compareText = new Intl.Collator('en', { numeric: true }).compare;
  let activeModel = models.find((model) => model.id === preferences.model) ?? models[0];
  let calculation;
  let comparison;
  let chartGeometry;
  let chartTheme = chartThemes.light;
  let eligible = [];
  let periods = [];
  let selectedPeriod;
  let periodQuotes = [];
  const selections = new Map(models.flatMap(({ id }) => {
    const time = preferences.periods?.[id];
    return Number.isFinite(time) && Number.isFinite(new Date(time).getTime()) ? [[id, new Date(time)]] : [];
  }));
  const browserLanguages = navigator.languages?.length ? navigator.languages : [navigator.language];
  const browserLanguage = browserLanguages.map((locale) => locale?.toLowerCase().split('-')[0])
    .find((language) => Object.hasOwn(copy, language)) ?? 'en';
  let lang = Object.hasOwn(copy, preferences.language) ? preferences.language : browserLanguage;

  const t = (key) => copy[lang][key];
  const fmt = (value, digits = 8) => new Intl.NumberFormat('en-US', { maximumFractionDigits: digits, useGrouping: false }).format(value);
  const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 8 });
  const observedPercent = new Intl.NumberFormat('en-US', { style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const percent = (value) => `${fmt(value * 100, 4)}%`;
  const dateText = (value) => new Intl.DateTimeFormat(lang === 'zh' ? 'zh-SG' : 'en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${value}T00:00:00Z`));

  function el(tag, className, label) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (label !== undefined) element.textContent = label;
    return element;
  }

  function renderEndpointTag(tag) {
    const endpoint = el('small', 'endpoint-tag');
    const button = endpointCopyButton.cloneNode(true);
    const label = t('copyEndpoint')(tag);
    button.title = label;
    button.setAttribute('aria-label', label);
    let reset;
    button.addEventListener('click', async () => {
      let feedback = 'copied';
      try {
        await navigator.clipboard.writeText(tag);
      } catch {
        feedback = 'error';
      }
      const message = t(feedback === 'copied' ? 'copiedEndpoint' : 'copyEndpointError')(tag);
      button.dataset.feedback = feedback;
      button.title = endpointCopyStatus.textContent = message;
      clearTimeout(reset);
      reset = setTimeout(() => {
        delete button.dataset.feedback;
        button.title = label;
        if (endpointCopyStatus.textContent === message) endpointCopyStatus.textContent = '';
      }, 1800);
    });
    endpoint.append(el('span', null, tag), button);
    return endpoint;
  }

  function renderEndpointName(quote, { winner = false, shortfall = false } = {}) {
    const title = el('p', winner ? 'endpoint-name winner' : 'endpoint-name');
    const name = el('span');
    name.append(shortfall ? el('mark', 'cache-shortfall', pricing.name(quote)) : pricing.name(quote));
    title.append(name);
    if (quote.endpointId) {
      const link = endpointLink.cloneNode(true);
      link.href = `https://openrouter.ai/${activeModel.id}?endpoint=${encodeURIComponent(quote.endpointId)}`;
      link.title = t('endpointDetails')(quote.tag);
      link.setAttribute('aria-label', link.title);
      title.append(link);
    }
    return title;
  }

  const browserOffset = -new Date().getTimezoneOffset();
  const preferredOffset = Number.isInteger(preferences.offset) && Math.abs(preferences.offset) < 1440 ? preferences.offset : browserOffset;
  const offsets = new Set([...Array.from({ length: 53 }, (_, index) => -720 + index * 30), 345, 525, 765, 825, browserOffset, preferredOffset]);
  utcOffset.replaceChildren(...[...offsets].sort((a, b) => a - b).map((minutes) => {
    const hours = minutes / 60;
    const option = el('option', null, hours > 0 ? `+${hours}` : String(hours));
    option.value = minutes;
    return option;
  }));
  utcOffset.value = String(preferredOffset);
  rateTable.open = preferences.ratesOpen === true;
  if (typeof preferences.search === 'string') modelSearch.value = preferences.search.slice(0, modelSearch.maxLength);
  if (typeof preferences.tiers === 'boolean') tiers.checked = preferences.tiers;
  streamCancellation.checked = preferences.streamCancellation === true;
  if (Array.isArray(preferences.policies)) {
    for (const option of policyOptions) option.checked = preferences.policies.includes(option.value);
  }
  for (const [select, value] of [[quantization, preferences.quantization], [throughputPercentile, preferences.percentile]]) {
    if ([...select.options].some((option) => option.value === value)) select.value = value;
  }
  for (const [field, value] of [[output, preferences.output], [cache, preferences.cache], [cacheTolerance, preferences.cacheTolerance], [throughputMinimum, preferences.minimum]]) {
    if (Number.isFinite(value) && value >= Number(field.min) && (!field.max || value <= Number(field.max))) field.value = value;
  }
  let cacheTolerancePoints = cacheTolerance.valueAsNumber;
  outputRange.value = output.value;
  cacheRange.value = cache.value;
  providersData.checked = preferences.providersData === true;
  excludeCacheShortfall.checked = preferences.excludeCacheShortfall === true;
  cache.disabled = cacheRange.disabled = cacheTolerance.disabled = providersData.checked;

  function renderList() {
    const search = modelSearch.value.toLocaleLowerCase().trim();
    const matches = models.filter((model) => `${model.name} ${model.id}`.toLocaleLowerCase().includes(search));
    const list = byId('model-list');
    const oldScroll = list.scrollTop;
    const items = matches.map((model) => {
      const item = el('li');
      const control = el('button', 'model-button');
      control.type = 'button';
      control.dataset.model = model.id;
      if (model.id === activeModel.id) control.setAttribute('aria-current', 'true');
      control.append(el('span', 'model-number', String(model.rank).padStart(2, '0')), el('span', 'model-title', model.name), el('span', 'model-value', model.volume));
      item.append(control);
      return item;
    });
    list.replaceChildren(...items);
    list.scrollTop = oldScroll;
    byId('model-count').textContent = matches.length;
    byId('empty').hidden = matches.length > 0;
  }

  function renderFree() {
    const price = el('div', 'fixed-price');
    price.append(el('strong', null, '$0'), el('span', null, t('fixedCash')));
    byId('fixed').replaceChildren(price);
  }

  function periodDayLabel(days) {
    if (days.length === 7) return t('daily');
    const runs = [];
    for (const day of days) {
      const previous = runs.at(-1);
      if (previous && (previous.at(-1) + 1) % 7 === day) previous.push(day);
      else runs.push([day]);
    }
    const names = t('weekdays');
    return runs.map((run) => run.length === 1 ? names[run[0]] : t('dayRange')(names[run[0]], names[run.at(-1)])).join(lang === 'zh' ? '、' : ', ');
  }

  function periodClock(minute) {
    const hour = String(Math.floor(minute / 60)).padStart(2, '0');
    return `${hour}:${String(minute % 60).padStart(2, '0')}`;
  }

  function periodRows(period) {
    const byDay = new Map();
    for (const { weekday, start, end } of pricing.shiftWindows(period.windows, Number(utcOffset.value))) {
      if (!byDay.has(weekday)) byDay.set(weekday, []);
      byDay.get(weekday).push(`${periodClock(start)}–${periodClock(end)}`);
    }
    const byHours = new Map();
    for (const [day, ranges] of byDay) {
      const key = ranges.join();
      if (!byHours.has(key)) byHours.set(key, { days: [], ranges });
      byHours.get(key).days.push(day);
    }
    return [...byHours.values()].map(({ days, ranges }) => {
      const row = el('span', 'period-line');
      const hours = el('span', 'period-hours');
      hours.append(...ranges.map((range) => el('span', null, range)));
      row.append(el('span', 'period-days', periodDayLabel(days)), hours);
      return row;
    });
  }

  function renderPeriodButtons() {
    byId('pricing-periods').hidden = periods.length < 2;
    periodButtons.replaceChildren(...periods.map((period, index) => {
      const button = el('button', 'period-button');
      button.type = 'button';
      button.dataset.period = index;
      button.setAttribute('aria-pressed', String(period === selectedPeriod));
      button.append(...periodRows(period));
      return button;
    }));
  }

  function refreshEligibility() {
    const policies = policyOptions.filter((input) => input.checked).map((input) => input.value);
    const percentile = throughputPercentile.value;
    const minimum = throughputMinimum.valueAsNumber;
    const valid = throughputMinimum.validity.valid;
    const speedFilter = valid && Number.isFinite(minimum) ? { percentile, minimum } : null;
    throughputMinimum.setAttribute('aria-invalid', String(!valid));
    byId('throughput-error').hidden = valid;
    byId('throughput-column').textContent = `(${percentile.toUpperCase()})`;
    eligible = pricing.eligibleEndpoints(activeModel, tiers.checked, quantization.value, policies, speedFilter, streamCancellation.checked);
    periods = pricing.periodsFor(eligible);
    const time = selections.get(activeModel.id) ?? new Date();
    selectedPeriod = periods.find((period) => pricing.includesTime(period, time)) ?? periods[0];
    renderPeriodButtons();
    rebuild();
  }

  function renderModel() {
    const free = pricing.fixedType(activeModel) === 'free';
    const endpoints = pricing.listed(activeModel);
    byId('model-name').textContent = activeModel.name;
    byId('model-rank').textContent = t('volume')(activeModel.rank, activeModel.volume);
    byId('model-source').href = `https://openrouter.ai/${activeModel.id}#providers`;
    byId('comparison').hidden = free || !endpoints.length;
    byId('no-prices').hidden = Boolean(endpoints.length);
    byId('fixed').hidden = !free;
    if (free || !endpoints.length) {
      periodQuotes = [];
      updateResult();
      if (free) renderFree();
      return;
    }
    byId('tier-option').hidden = !endpoints.some((endpoint) => endpoint.tier);
    refreshEligibility();
  }

  function formulaText(quote) {
    const cacheTerm = Math.abs(quote.delta) > 1e-12 ? ` ${quote.delta < 0 ? '−' : '+'} ${fmt(Math.abs(quote.delta))}c` : '';
    const outputTerm = quote.output ? ` + ${fmt(quote.output)}r` : '';
    return `${fmt(quote.input)}${cacheTerm}${outputTerm}`;
  }

  function rebuild() {
    periodQuotes = pricing.quotesFor(eligible, selectedPeriod?.time ?? new Date());
    updateResult();
  }

  function updateChartQuotes(quotes) {
    byId('chart-section').hidden = !quotes.length;
    byId('formula-section').hidden = !quotes.length;
    if (!quotes.length) {
      calculation = null;
      return;
    }
    if (calculation?.quotes.length === quotes.length && quotes.every((quote, index) => calculation.quotes[index] === quote)) return;
    const byEndpoint = pricing.comparesEndpoints(pricing.listed(activeModel));
    const groups = pricing.groupQuotes(quotes, byEndpoint);
    const cap = pricing.chartLimit(groups);
    let regions = pricing.regionsFor(groups, cap);
    const lastSwitch = Math.max(0, ...regions.flatMap((region) => region.vertices.map(([r]) => r).filter((r) => r > 1e-8 && r < cap - 1e-8)));
    const axis = [0.025, 0.04, 0.05, 0.10, 0.20, 0.40, 0.50, 1, 2, 4, 5, 10, 20, 40, 50, 100].find((value) => value > lastSwitch * 1.01) ?? cap;
    const max = lastSwitch ? axis : 0.5;
    if (max !== cap) regions = pricing.regionsFor(groups, max);
    calculation = { quotes, groups, max, regions };
    byId('chart-title').textContent = t(byEndpoint ? 'endpointChartTitle' : 'chartTitle');
    chart.setAttribute('aria-label', t(byEndpoint ? 'endpointChartAria' : 'chartAria'));
    renderLegend(regions);
    byId('formulas').replaceChildren(...regions.map((region) => {
      const item = el('div', 'formula');
      item.append(el('strong', null, region.names.join(' / ')), el('code', null, formulaText(region)));
      return item;
    }));
  }

  function renderLegend(regions) {
    byId('legend').replaceChildren(...regions.map((region, index) => {
      const item = el('li');
      const swatch = el('i', null, String(index + 1));
      swatch.setAttribute('aria-hidden', 'true');
      const [fill, border] = chartTheme.regions[index % chartTheme.regions.length];
      swatch.style.background = fill;
      swatch.style.borderColor = border;
      swatch.style.color = chartTheme.label;
      item.append(swatch, region.names.join(' / '));
      return item;
    }));
  }

  function applyTheme() {
    const dark = themePreference === 'dark' || (themePreference === 'system' && systemDark.matches);
    document.documentElement.dataset.theme = themePreference;
    for (const button of themeButtons) button.setAttribute('aria-pressed', String(button.dataset.themeChoice === themePreference));
    for (const meta of document.querySelectorAll('meta[name="theme-color"]')) meta.content = dark ? '#101913' : '#f4f7f3';
    chartTheme = chartThemes[dark ? 'dark' : 'light'];
    if (calculation) renderLegend(calculation.regions);
    draw();
  }

  function workload() {
    if (!Number.isFinite(output.valueAsNumber) || !output.validity.valid) return null;
    const r = output.valueAsNumber / 100;
    if (providersData.checked) return { r, c: null };
    return Number.isFinite(cache.valueAsNumber) && cache.validity.valid ? { r, c: cache.valueAsNumber / 100 } : null;
  }

  function boundarySegments(regions, max, x, y) {
    const epsilon = 1e-9;
    const edge = ([r0, c0], [r1, c1]) => (
      Math.max(r0, r1) / max < epsilon || Math.min(r0, r1) / max > 1 - epsilon ||
      Math.max(c0, c1) < epsilon || Math.min(c0, c1) > 1 - epsilon
    );
    return regions.flatMap(({ vertices }) => vertices.flatMap((from, index) => {
      const to = vertices[(index + 1) % vertices.length];
      if (edge(from, to)) return [];
      const cx = x(from[0]);
      const cy = y(from[1]);
      const dx = x(to[0]) - cx;
      const dy = y(to[1]) - cy;
      const lengthSquared = dx ** 2 + dy ** 2;
      return lengthSquared > epsilon ? [{ from, to, cx, cy, dx, dy, lengthSquared }] : [];
    }));
  }

  function hideBoundary() {
    boundaryTooltip.hidden = true;
    boundaryDot.hidden = true;
  }

  function showBoundary(event) {
    if (!chartGeometry || event.pointerType === 'touch') return;
    const rect = chart.getBoundingClientRect();
    const eventX = event.clientX - rect.left;
    const eventY = event.clientY - rect.top;
    let nearest;
    let distance = 9 ** 2;
    for (const segment of chartGeometry.segments) {
      const { cx, cy, dx, dy, lengthSquared } = segment;
      const fraction = Math.max(0, Math.min(1, ((eventX - cx) * dx + (eventY - cy) * dy) / lengthSquared));
      const x = cx + dx * fraction;
      const y = cy + dy * fraction;
      const squared = (x - eventX) ** 2 + (y - eventY) ** 2;
      if (squared >= distance) continue;
      nearest = { segment, fraction, x, y };
      distance = squared;
    }
    if (!nearest) { hideBoundary(); return; }

    const { segment: { from, to }, fraction, x, y } = nearest;
    const [output, cache] = from.map((start, axis) => start + (to[axis] - start) * fraction);
    byId('boundary-cache').textContent = percent(cache);
    byId('boundary-output').textContent = percent(output);
    boundaryDot.hidden = false;
    boundaryDot.style.left = `${x}px`;
    boundaryDot.style.top = `${y}px`;
    boundaryTooltip.hidden = false;
    const maxLeft = chartGeometry.width - boundaryTooltip.offsetWidth;
    const above = y - boundaryTooltip.offsetHeight - 8;
    boundaryTooltip.style.left = `${Math.max(0, Math.min(x + 10, maxLeft))}px`;
    boundaryTooltip.style.top = `${above >= 0 ? above : y + 8}px`;
  }

  function fitLabel(context, region, index, x, y) {
    const vertices = region.vertices.map(([r, c]) => [x(r), y(c)]);
    const [px, py] = vertices.reduce(([sumX, sumY], [vx, vy]) => [sumX + vx / vertices.length, sumY + vy / vertices.length], [0, 0]);
    const distances = vertices.map(([vx, vy], i) => {
      const [nx, ny] = vertices[(i + 1) % vertices.length];
      return Math.abs((nx - vx) * (vy - py) - (vx - px) * (ny - vy)) / (Math.hypot(nx - vx, ny - vy) || 1);
    });
    if (Math.min(...distances) < 8) return;
    context.fillStyle = chartTheme.label;
    context.font = '600 12px Segoe UI, sans-serif';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(String(index + 1), px, py);
  }

  function draw() {
    chartGeometry = null;
    hideBoundary();
    if (!calculation) return;
    const width = chart.clientWidth;
    const height = chart.clientHeight;
    if (!width || !height) return;
    const dpr = window.devicePixelRatio || 1;
    chart.width = Math.round(width * dpr);
    chart.height = Math.round(height * dpr);
    const ctx = chart.getContext('2d');
    ctx.scale(dpr, dpr);
    const { max, regions } = calculation;
    const left = 40;
    const right = width - (max >= 10 ? 25 : 19);
    const top = 13;
    const bottom = height - 26;
    const x = (r) => left + (right - left) * (r / max);
    const y = (c) => bottom - (bottom - top) * c;
    chartGeometry = { width, segments: boundarySegments(regions, max, x, y) };
    const line = (x1, y1, x2, y2) => {
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    };
    regions.forEach((region, index) => {
      const [fill, border] = chartTheme.regions[index % chartTheme.regions.length];
      ctx.beginPath();
      region.vertices.forEach(([r, c], i) => i ? ctx.lineTo(x(r), y(c)) : ctx.moveTo(x(r), y(c)));
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.strokeStyle = border;
      ctx.fill(); ctx.stroke();
    });
    ctx.strokeStyle = chartTheme.grid;
    ctx.fillStyle = chartTheme.axis;
    ctx.font = '12px Segoe UI, sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (const c of [0, .25, .5, .75, 1]) {
      line(left, y(c), right, y(c));
      ctx.fillText(percent(c), left - 6, y(c));
    }
    ctx.textAlign = 'center';
    const divisions = width < 410 || max === .04 ? 4 : 5;
    for (let i = 0; i <= divisions; i++) {
      const r = max * i / divisions;
      line(x(r), bottom, x(r), bottom + 4);
      ctx.fillText(percent(r), x(r), bottom + 16);
    }
    regions.forEach((region, index) => fitLabel(ctx, region, index, x, y));
    const current = workload();
    if (current && current.c !== null && current.r <= max) {
      ctx.beginPath();
      ctx.arc(x(current.r), y(current.c), 5.25, 0, Math.PI * 2);
      ctx.fillStyle = chartTheme.marker; ctx.strokeStyle = chartTheme.outline; ctx.lineWidth = 2;
      ctx.fill(); ctx.stroke();
    }
  }

  function updateRates() {
    const { offers, rankByQuote, emptyMessage } = comparison;
    if (!offers.length) {
      const row = el('tr');
      const cell = el('td', null, t(emptyMessage));
      cell.colSpan = rateHeaders.querySelectorAll('th').length;
      row.append(cell);
      byId('rate-rows').replaceChildren(row);
      return;
    }
    const sortValue = {
      endpoint: ({ quote }) => pricing.name(quote),
      quantization: ({ quote }) => quote.quantization && quote.quantization !== 'unknown' ? quote.quantization.replace(/^(\D+)(\d+)$/, '$2 $1') : null,
      policy: ({ quote }) => policyIcons.get(quote.privacy)?.name ?? null,
      throughput: ({ quote }) => quote.throughput?.[throughputPercentile.value],
      cacheHitRate: ({ quote }) => quote.cacheHitRate,
      input: ({ quote }) => quote.input,
      cached: ({ quote }) => quote.hasCachePrice ? quote.cached : null,
      output: ({ quote }) => quote.output,
      estimated: ({ total }) => total,
    }[rateSort.column];
    const sorted = offers.toSorted((a, b) => {
      const first = sortValue(a);
      const second = sortValue(b);
      const tie = () => compareText(a.quote.tag, b.quote.tag);
      if (first == null || second == null) return first == null && second == null ? tie() : first == null ? 1 : -1;
      const comparison = typeof first === 'number' ? first - second : compareText(first, second);
      return comparison * (rateSort.ascending ? 1 : -1) || tie();
    });
    byId('rate-rows').replaceChildren(...sorted.map(({ quote, total }) => {
      const row = el('tr');
      const endpoint = el('td');
      const title = renderEndpointName(quote);
      const rank = rankByQuote.get(quote);
      if (rank) {
        const badge = el('span', 'endpoint-rank', `#${rank}`);
        badge.title = t('endpointRank')(rank);
        title.append(badge);
      }
      endpoint.append(title, renderEndpointTag(quote.tag));
      if (quote.write !== undefined) endpoint.append(el('small', null, t('write')(usd.format(quote.write))));
      const quantization = el('td', 'rate-centered');
      if (quote.quantization && quote.quantization !== 'unknown') {
        quantization.textContent = quote.quantization.toUpperCase();
      } else {
        const abbreviation = el('abbr', 'rate-abbreviation', t('quantUnknownShort'));
        abbreviation.title = t('quantUnknown');
        quantization.append(abbreviation);
      }
      const privacy = policyIcons.get(quote.privacy);
      const badge = el('span', 'rate-policy');
      badge.title = privacy?.name ?? t('policyUnreported');
      badge.setAttribute('role', 'img');
      badge.setAttribute('aria-label', badge.title);
      badge.append(privacy ? privacy.icon.cloneNode(true) : '—');
      const policy = el('td', 'rate-centered');
      policy.append(badge);
      const estimated = el('td', null, total === null ? '—' : usd.format(total));
      const columns = [speedText(quote), cacheRateText(quote), usd.format(quote.input), quote.hasCachePrice ? usd.format(quote.cached) : '—', usd.format(quote.output)];
      row.append(endpoint, estimated, quantization, policy, ...columns.map((label) => el('td', null, label)));
      return row;
    }));
  }

  function updateResult() {
    const current = workload();
    const manual = !providersData.checked;
    const cacheShare = manual && cache.validity.valid ? cache.valueAsNumber / 100 : null;
    const belowThreshold = new Set(periodQuotes.filter((quote) => pricing.cacheShortfall(quote, cacheShare, cacheTolerancePoints / 100)));
    const quotes = periodQuotes.filter((quote) => {
      if (!manual) return Number.isFinite(quote.cacheHitRate);
      return !excludeCacheShortfall.checked || !belowThreshold.has(quote);
    });
    const offers = quotes.map((quote) => ({ quote, total: current ? pricing.estimatedCost(quote, current.r, current.c) : null }));
    const ranked = pricing.endpointRanks(offers).slice(0, 3);
    const rankByQuote = new Map(ranked.flatMap(({ quotes }, index) => quotes.map((quote) => [quote, index + 1])));
    const emptyMessage = periodQuotes.length ? (manual ? 'noCacheMatches' : 'noCacheData') : 'noEligible';
    comparison = { offers, rankByQuote, emptyMessage };
    endpointCount.textContent = String(offers.length);
    updateChartQuotes(quotes);
    const first = ranked[0];
    const hasWarning = belowThreshold.size > 0;
    const showExclusion = periodQuotes.length && manual && (hasWarning || excludeCacheShortfall.checked);
    byId('cache-notice').hidden = !showExclusion;
    byId('cache-notice').classList.toggle('cache-alert', hasWarning);
    byId('cache-warning').hidden = !hasWarning;
    const thresholdUnit = cacheTolerancePoints === 1 ? 'percentage point' : 'percentage points';
    byId('cache-warning').textContent = t(excludeCacheShortfall.checked ? 'cacheExcluded' : 'cacheWarning')(fmt(cacheTolerancePoints, 20), thresholdUnit);
    byId('input-error').textContent = t(providersData.checked ? 'outputError' : 'inputError');
    byId('input-error').hidden = !periodQuotes.length || Boolean(current);
    byId('no-eligible').hidden = Boolean(quotes.length);
    byId('no-eligible').textContent = t(emptyMessage);
    byId('result').hidden = !first;
    byId('switchpoints').hidden = !current;
    byId('shared-cache-hint').hidden = !providersData.checked;
    const outside = manual && current && calculation && current.r > calculation.max;
    byId('marker-key').hidden = !manual || !current || Boolean(outside);
    byId('axis-x').textContent = t(outside ? 'outside' : 'output');
    renderAlternates(ranked, belowThreshold);
    if (first) {
      byId('winner-label').textContent = t(first.quotes.length > 1 ? 'tied' : 'cheapestEndpoint');
      renderRankDetails('winner', first, belowThreshold);
      byId('cost').textContent = usd.format(first.total);
    }
    if (current && calculation) {
      const intervals = pricing.intervalsFor(calculation.groups, current.r);
      const segments = intervals.map(({ names, start, end }) => `${start === 0 && end === 1 ? t('across') : `${percent(start)}–${percent(end)}`} ${names.join(' / ')}`);
      byId('switchpoints').replaceChildren(el('strong', null, t('atOutput')(percent(current.r))), ' · ', segments.join(' · '));
    }
    if (rateTable.open) updateRates();
    draw();
  }

  function renderAlternates(rank, belowThreshold) {
    for (const [prefix, entry] of [['second', rank[1]], ['third', rank[2]]]) {
      const result = byId(`${prefix}-result`);
      result.hidden = !entry;
      if (!entry) continue;
      renderRankDetails(prefix, entry, belowThreshold);
      byId(`${prefix}-cost`).textContent = usd.format(entry.total);
    }
  }

  function speedText(quote) {
    const speed = quote.throughput?.[throughputPercentile.value];
    return Number.isFinite(speed) ? `${fmt(speed)} tps` : '—';
  }

  function cacheRateText(quote) {
    return Number.isFinite(quote.cacheHitRate) ? observedPercent.format(quote.cacheHitRate) : '—';
  }

  function renderRankDetails(prefix, entry, belowThreshold) {
    const quotes = entry.quotes.toSorted((a, b) => compareText(a.tag, b.tag));
    const isWinner = prefix === 'winner';
    const providers = byId(isWinner ? 'winner' : `${prefix}-provider`);
    providers.replaceChildren(...quotes.map((quote) => {
      const endpoint = el('div', 'rank-endpoint');
      const title = renderEndpointName(quote, { winner: isWinner, shortfall: belowThreshold.has(quote) });
      endpoint.append(title, renderEndpointTag(quote.tag));
      return endpoint;
    }));
    for (const [key, format] of [['throughput', speedText], ['cache-rate', cacheRateText]]) {
      const values = quotes.map((quote) => [quote.tag, format(quote)]);
      const cell = byId(`${prefix}-${key}`);
      cell.title = values.map(([name, value]) => `${name} · ${value}`).join('\n');
      cell.textContent = values.map(([, value]) => value).join(' / ');
    }
  }

  function setLanguage(language) {
    lang = language;
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : 'en';
    document.title = t('brand');
    for (const element of document.querySelectorAll('[data-i]')) element.textContent = t(element.dataset.i);
    for (const element of document.querySelectorAll('[data-placeholder]')) element.placeholder = t(element.dataset.placeholder);
    for (const element of document.querySelectorAll('[data-aria]')) element.setAttribute('aria-label', t(element.dataset.aria));
    const descriptions = { private: 'policyPrivate', logs: 'policyLogs', train: 'policyTrain', safety: 'policySafety' };
    for (const label of policyFilter.querySelectorAll('label')) label.title = t(descriptions[label.dataset.policy]);
    for (const button of document.querySelectorAll('[data-lang]')) button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
    byId('week-date').dateTime = weekThrough;
    byId('week-date').textContent = dateText(weekThrough);
    byId('pricing-date').textContent = t('costTime')(dateText(pricingDate));
    renderList();
    renderModel();
  }

  function renderRateSort() {
    rateHeaders.querySelector('[aria-sort]')?.removeAttribute('aria-sort');
    sortHeaders.get(rateSort.column).setAttribute('aria-sort', rateSort.ascending ? 'ascending' : 'descending');
  }

  for (const button of document.querySelectorAll('[data-lang]')) {
    button.addEventListener('click', () => {
      remember('language', button.dataset.lang);
      setLanguage(button.dataset.lang);
    });
  }
  modelSearch.addEventListener('input', () => {
    remember('search', modelSearch.value.slice(0, modelSearch.maxLength));
    renderList();
  });
  byId('model-list').addEventListener('click', (event) => {
    const button = event.target.closest('button[data-model]');
    if (!button) return;
    byId('model-list').querySelector('[aria-current]')?.removeAttribute('aria-current');
    button.setAttribute('aria-current', 'true');
    activeModel = models.find((model) => model.id === button.dataset.model);
    remember('model', activeModel.id);
    renderModel();
    if (window.matchMedia('(max-width: 760px)').matches) {
      byId('calculator').scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  });
  for (const [field, range] of [[output, outputRange], [cache, cacheRange]]) {
    range.addEventListener('input', () => {
      field.value = range.value;
      remember(field.id, field.valueAsNumber);
      updateResult();
    });
    field.addEventListener('input', () => {
      const value = field.valueAsNumber;
      if (Number.isFinite(value)) {
        range.value = Math.min(Number(range.max), Math.max(0, value));
        if (field.validity.valid) remember(field.id, value);
      }
      updateResult();
    });
  }
  providersData.addEventListener('change', () => {
    cache.disabled = cacheRange.disabled = cacheTolerance.disabled = providersData.checked;
    remember('providersData', providersData.checked);
    updateResult();
  });
  cacheTolerance.addEventListener('input', () => {
    const valid = cacheTolerance.validity.valid;
    cacheTolerance.setAttribute('aria-invalid', String(!valid));
    cacheToleranceError.hidden = valid;
    if (!valid) return;
    cacheTolerancePoints = cacheTolerance.valueAsNumber;
    remember('cacheTolerance', cacheTolerancePoints);
    updateResult();
  });
  cacheTolerance.addEventListener('blur', () => {
    if (!cacheTolerance.validity.valid) cacheTolerance.value = cacheTolerancePoints;
    cacheTolerance.removeAttribute('aria-invalid');
    cacheToleranceError.hidden = true;
  });
  excludeCacheShortfall.addEventListener('change', () => {
    remember('excludeCacheShortfall', excludeCacheShortfall.checked);
    updateResult();
  });
  for (const [checkbox, key] of [[tiers, 'tiers'], [streamCancellation, 'streamCancellation']]) {
    checkbox.addEventListener('change', () => {
      remember(key, checkbox.checked);
      refreshEligibility();
    });
  }
  policyFilter.addEventListener('change', () => {
    remember('policies', policyOptions.filter((input) => input.checked).map((input) => input.value));
    refreshEligibility();
  });
  for (const [select, key] of [[quantization, 'quantization'], [throughputPercentile, 'percentile']]) {
    select.addEventListener('change', () => {
      remember(key, select.value);
      refreshEligibility();
    });
  }
  throughputMinimum.addEventListener('input', () => {
    if (throughputMinimum.validity.valid) remember('minimum', throughputMinimum.valueAsNumber);
    refreshEligibility();
  });
  for (const button of themeButtons) {
    button.addEventListener('click', () => {
      themePreference = button.dataset.themeChoice;
      remember('theme', themePreference);
      applyTheme();
    });
  }
  systemDark.addEventListener('change', applyTheme);
  utcOffset.addEventListener('change', () => {
    remember('offset', Number(utcOffset.value));
    renderPeriodButtons();
  });
  periodButtons.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-period]');
    if (!button) return;
    const period = periods[Number(button.dataset.period)];
    const time = period.time;
    selections.set(activeModel.id, time);
    remember('periods', (saved) => Object.fromEntries(models.flatMap(({ id }) => {
      const value = id === activeModel.id ? time.getTime() : saved?.[id];
      return Number.isFinite(value) ? [[id, value]] : [];
    })));
    if (period === selectedPeriod) return;
    periodButtons.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-pressed', 'true');
    selectedPeriod = period;
    rebuild();
  });
  rateTable.querySelector('summary').addEventListener('click', () => {
    if (!rateTable.open) updateRates();
  });
  rateTable.addEventListener('toggle', () => remember('ratesOpen', rateTable.open));
  rateHeaders.addEventListener('click', (event) => {
    const header = event.target.closest('button[data-sort]');
    if (!header) return;
    const column = header.dataset.sort;
    rateSort.ascending = rateSort.column !== column || !rateSort.ascending;
    rateSort.column = column;
    remember('sort', rateSort);
    renderRateSort();
    updateRates();
  });
  chart.addEventListener('pointermove', showBoundary);
  chart.addEventListener('pointerleave', hideBoundary);
  new ResizeObserver(draw).observe(chart);
  renderRateSort();
  applyTheme();
  setLanguage(lang);
})();
