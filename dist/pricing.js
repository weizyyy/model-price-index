'use strict';

window.PriceIndex = (() => {
  const epsilon = 1e-12;
  const weekdays = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const minutesPerDay = 1440;

  function listed(model) {
    return model.endpoints.filter((endpoint) => endpoint.status !== -5);
  }

  function quantizationBits(label) {
    return label?.trim().match(/^(?:[a-z]*fp|int)?([48])(?:[- ]?bit)?$/i)?.[1];
  }

  function eligibleEndpoints(model, includeTiers, filter, policies = [], throughput = null, requireStreamCancellation = false) {
    return listed(model).filter((endpoint) => {
      if (!includeTiers && endpoint.tier) return false;
      if (policies.length && !policies.includes(endpoint.privacy)) return false;
      if (throughput && !(endpoint.throughput?.[throughput.percentile] > throughput.minimum)) return false;
      if (requireStreamCancellation && endpoint.streamCancellation !== true) return false;
      if (filter === 'any') return true;
      const bits = quantizationBits(endpoint.quantization);
      if (filter === 'not4') return bits !== '4';
      return filter === 'other' ? bits === undefined : bits === filter;
    });
  }

  function rateKey(rates) {
    const [input, cached, output] = rates;
    return `${input}/${cached ?? input}/${output}`;
  }

  function comparesEndpoints(endpoints) {
    return endpoints.length > 1 && endpoints.every(({ provider }) => provider === endpoints[0].provider);
  }

  function fixedType(model) {
    const endpoints = listed(model);
    if (!endpoints.length) return null;
    if (model.id.endsWith(':free')) return 'free';
    const rates = endpoints.flatMap((endpoint) => [endpoint.rates, ...(endpoint.schedule ?? []).map((entry) => entry.rates)]);
    return rates.every((row) => row.every((rate) => !rate)) ? 'free' : null;
  }

  function currentRates(endpoint, time) {
    if (!endpoint.schedule) return endpoint.rates;
    const weekday = weekdays[time.getUTCDay()];
    const hour = time.getUTCHours() * 100 + time.getUTCMinutes();
    const override = endpoint.schedule.find((rule) => {
      if (rule.utc_days && !rule.utc_days.includes(weekday)) return false;
      if (rule.utc_start === undefined) return true;
      const { utc_start: start, utc_end: end } = rule;
      return end > start ? hour >= start && hour < end : hour >= start || hour < end;
    });
    return override?.rates ?? endpoint.rates;
  }

  function minutesOf(hhmm) {
    return Math.floor(hhmm / 100) * 60 + hhmm % 100;
  }

  function periodsFor(endpoints) {
    const scheduled = endpoints.filter((endpoint) => endpoint.schedule?.length);
    if (!scheduled.length) return [];

    function pricesAt(weekday, minute) {
      // January 4, 1970 was Sunday. Only the UTC weekday and minute affect these rates.
      const time = new Date(Date.UTC(1970, 0, 4 + weekday, 0, minute));
      const key = scheduled.map((endpoint) => JSON.stringify(currentRates(endpoint, time))).join('|');
      return { key, time };
    }

    const groups = new Map();
    for (const weekday of [1, 2, 3, 4, 5, 6, 0]) {
      const boundaries = new Set([0, 1440]);
      for (const endpoint of scheduled) {
        for (const rule of endpoint.schedule) {
          if (rule.utc_start === undefined || (rule.utc_days && !rule.utc_days.includes(weekdays[weekday]))) continue;
          boundaries.add(minutesOf(rule.utc_start));
          boundaries.add(minutesOf(rule.utc_end));
        }
      }
      const breaks = [...boundaries].sort((a, b) => a - b);
      const day = breaks.slice(0, -1).reduce((windows, start, index) => {
        const end = breaks[index + 1];
        const { key, time } = pricesAt(weekday, start);
        const previous = windows.at(-1);
        if (previous?.key === key) previous.end = end;
        else windows.push({ key, time, start, end });
        return windows;
      }, []);

      for (const { key, time, start, end } of day) {
        if (!groups.has(key)) groups.set(key, { key, time, windows: [] });
        groups.get(key).windows.push({ weekday, start, end });
      }
    }
    return [...groups.values()];
  }

  function includesTime(period, time) {
    const weekday = time.getUTCDay();
    const minute = time.getUTCHours() * 60 + time.getUTCMinutes();
    return period.windows.some((slot) => slot.weekday === weekday && minute >= slot.start && minute < slot.end);
  }

  function shiftWindows(windows, offset) {
    const shifted = windows.flatMap(({ weekday, start, end }) => {
      const local = weekday * minutesPerDay + start + offset;
      const day = (Math.floor(local / minutesPerDay) + 7) % 7;
      const localStart = ((local % minutesPerDay) + minutesPerDay) % minutesPerDay;
      const localEnd = localStart + end - start;
      const first = { weekday: day, start: localStart, end: Math.min(localEnd, minutesPerDay) };
      if (localEnd <= minutesPerDay) return [first];
      return [first, { weekday: (day + 1) % 7, start: 0, end: localEnd - minutesPerDay }];
    });
    const weekOrder = (day) => (day + 6) % 7;
    shifted.sort((a, b) => weekOrder(a.weekday) - weekOrder(b.weekday) || a.start - b.start);
    return shifted.reduce((merged, window) => {
      const previous = merged.at(-1);
      if (previous?.weekday === window.weekday && previous.end === window.start) previous.end = window.end;
      else merged.push(window);
      return merged;
    }, []);
  }

  function quotesFor(endpoints, time) {
    return endpoints.map((entry) => {
      const [input, cacheRate, output] = currentRates(entry, time);
      const cached = cacheRate ?? input;
      return { ...entry, input, cached, hasCachePrice: cacheRate !== null, output, delta: cached - input };
    });
  }

  function cost(quote, r, c) {
    return quote.input * (1 - c) + quote.cached * c + quote.output * r;
  }

  function estimatedCost(quote, r, cacheShare) {
    const c = cacheShare ?? quote.cacheHitRate;
    return Number.isFinite(c) ? cost(quote, r, c) : null;
  }

  function cacheShortfall(quote, c) {
    return Number.isFinite(c) && Number.isFinite(quote.cacheHitRate) && c - quote.cacheHitRate > 0.03 + epsilon;
  }

  function name(quote, byEndpoint = false) {
    if (byEndpoint) return quote.tag;
    return quote.tier ? `${quote.provider} ${quote.tier[0].toUpperCase()}${quote.tier.slice(1)}` : quote.provider;
  }

  function distinctNames(quotes, byEndpoint) {
    return [...new Set(quotes.map((quote) => name(quote, byEndpoint)))].sort((a, b) => a.localeCompare(b, 'en'));
  }

  function providerRanks(quotes, r, c, byEndpoint) {
    const bestByKey = new Map();
    for (const quote of quotes) {
      const total = estimatedCost(quote, r, c);
      if (total === null) continue;
      const key = byEndpoint ? quote.tag : quote.provider;
      const current = bestByKey.get(key);
      if (!current || total < current.total - epsilon || (Math.abs(total - current.total) <= epsilon && current.quote.tier && !quote.tier)) {
        bestByKey.set(key, { quote, total });
      }
    }
    const ranked = [...bestByKey.values()].sort((a, b) => a.total - b.total);
    const levels = [];
    for (const { quote, total } of ranked) {
      const previous = levels.at(-1);
      if (previous && Math.abs(total - previous.total) <= epsilon) previous.quotes.push(quote);
      else levels.push({ total, quotes: [quote] });
    }
    return levels.map((level) => ({ ...level, names: distinctNames(level.quotes, byEndpoint) }));
  }

  function groupQuotes(quotes, byEndpoint) {
    const groups = new Map();
    for (const quote of quotes) {
      const key = rateKey([quote.input, quote.cached, quote.output]);
      if (!groups.has(key)) groups.set(key, { ...quote, key, members: [] });
      groups.get(key).members.push(quote);
    }
    return [...groups.values()].map((group) => ({ ...group, names: distinctNames(group.members, byEndpoint) }));
  }

  function chartLimit(groups) {
    const anchor = groups.reduce((chosen, quote) => quote.output < chosen.output ? quote : chosen);
    const upperBound = groups.reduce((limit, quote) => {
      if (quote.output <= anchor.output) return limit;
      const upper = Math.max(anchor.input - quote.input, anchor.cached - quote.cached) / (quote.output - anchor.output);
      return Math.max(limit, upper);
    }, 0);
    const candidates = [0.025, 0.04, 0.05, 0.10, 0.20, 0.40, 0.50, 1, 2, 4, 5, 10, 20, 40, 50, 100];
    return candidates.find((candidate) => candidate > upperBound * 1.002) ?? Math.ceil(upperBound * 1.1);
  }

  function clip(vertices, difference) {
    return vertices.flatMap((start, index) => {
      const end = vertices[(index + 1) % vertices.length];
      const d0 = difference(start);
      const d1 = difference(end);
      const inside0 = d0 <= epsilon;
      const inside1 = d1 <= epsilon;
      if (inside0 === inside1) return inside1 ? [end] : [];
      const fraction = (d0 - epsilon) / (d0 - d1);
      const cross = start.map((coordinate, axis) => coordinate + (end[axis] - coordinate) * fraction);
      return inside1 ? [cross, end] : [cross];
    });
  }

  function area(vertices) {
    return Math.abs(vertices.reduce((sum, [x, y], index) => {
      const [nextX, nextY] = vertices[(index + 1) % vertices.length];
      return sum + x * nextY - y * nextX;
    }, 0)) / 2;
  }

  function regionsFor(groups, max) {
    return groups.map((group) => {
      const vertices = groups.reduce((region, other) => {
        if (group === other) return region;
        return clip(region, ([r, c]) => cost(group, r, c) - cost(other, r, c));
      }, [[0, 0], [max, 0], [max, 1], [0, 1]]);
      return { ...group, vertices, size: area(vertices) / max };
    }).filter((group) => group.size > 1e-9).sort((a, b) => b.size - a.size);
  }

  function intervalsFor(groups, r) {
    return groups.flatMap((group) => {
      let start = 0;
      let end = 1;
      for (const other of groups) {
        const initialGap = cost(group, r, 0) - cost(other, r, 0);
        const slopeGap = group.delta - other.delta;
        if (Math.abs(slopeGap) < epsilon) {
          if (initialGap > epsilon) return [];
        } else if (slopeGap > 0) {
          end = Math.min(end, -initialGap / slopeGap);
        } else {
          start = Math.max(start, -initialGap / slopeGap);
        }
      }
      return end - start > 1e-9 ? [{ names: group.names, start, end }] : [];
    }).sort((a, b) => a.start - b.start || a.end - b.end);
  }

  return { listed, comparesEndpoints, fixedType, eligibleEndpoints, currentRates, periodsFor, includesTime, shiftWindows, quotesFor, cost, estimatedCost, cacheShortfall, name, providerRanks, groupQuotes, chartLimit, regionsFor, intervalsFor };
})();
