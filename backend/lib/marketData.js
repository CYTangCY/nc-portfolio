import YahooFinance from "yahoo-finance2";
const yahooFinance = new YahooFinance({ suppressNotices: ["ripHistorical"] });

const CACHE_TTL = 6 * 60 * 60 * 1000; // 6 hours
const cache = new Map();

const CRYPTO_MAP = {
  BTC: "BTC-USD", ETH: "ETH-USD", SOL: "SOL-USD",
  BNB: "BNB-USD", XRP: "XRP-USD", AVAX: "AVAX-USD",
};

function resolveTicker(t) { return CRYPTO_MAP[t] ?? t; }

function toYM(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  return `${y}-${m}`;
}

async function fetchMonthly(ticker, from, to) {
  const sym = resolveTicker(ticker);
  const key = `${sym}|${toYM(from)}|${toYM(to)}`;
  const hit = cache.get(key);
  if (hit && Date.now() - hit.ts < CACHE_TTL) return hit.data;

  try {
    const rows = await yahooFinance.historical(sym, {
      period1: from,
      period2: to,
      interval: "1mo",
      includeAdjustedClose: true,
    });

    const data = rows
      .filter(r => r.close > 0 && r.adjClose > 0)
      .map(r => ({ ym: toYM(r.date), close: r.close, adj: r.adjClose }))
      .sort((a, b) => a.ym.localeCompare(b.ym));

    cache.set(key, { ts: Date.now(), data });
    return data;
  } catch (e) {
    console.warn(`[marketData] ${ticker} (${sym}): ${e.message}`);
    return [];
  }
}

// Pearson correlation on two equal-length arrays
function pearson(a, b) {
  const n = Math.min(a.length, b.length);
  if (n < 3) return null;
  const ma = a.slice(0, n).reduce((s, v) => s + v, 0) / n;
  const mb = b.slice(0, n).reduce((s, v) => s + v, 0) / n;
  let cov = 0, va = 0, vb = 0;
  for (let i = 0; i < n; i++) {
    const da = a[i] - ma, db = b[i] - mb;
    cov += da * db; va += da * da; vb += db * db;
  }
  const d = Math.sqrt(va * vb);
  return d === 0 ? null : Math.round(cov / d * 100) / 100;
}

// Log monthly returns from adj field
function logReturns(rows) {
  const out = [];
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i].adj / rows[i - 1].adj;
    if (r > 0) out.push(Math.log(r));
  }
  return out;
}

// Annualized stats from a monthly price series
function annualStats(rows) {
  if (!rows || rows.length < 13) return null;
  const months = rows.length - 1;
  const totalRet = rows[rows.length - 1].adj / rows[0].adj;
  const cagr = (Math.pow(totalRet, 12 / months) - 1) * 100;
  const lr = logReturns(rows);
  const mean = lr.reduce((s, v) => s + v, 0) / lr.length;
  const variance = lr.reduce((s, v) => s + (v - mean) ** 2, 0) / (lr.length - 1);
  const vol = Math.sqrt(variance * 12) * 100;
  return {
    cagr: Math.round(cagr * 10) / 10,
    vol: Math.round(vol * 10) / 10,
    months,
  };
}

// Max drawdown from a value series
function maxDrawdown(vals) {
  let peak = vals[0], maxDD = 0;
  for (const v of vals) {
    if (v > peak) peak = v;
    const dd = (peak - v) / peak;
    if (dd > maxDD) maxDD = dd;
  }
  return Math.round(maxDD * 1000) / 10; // percent, 1dp
}

export async function runBacktest({ strategies, startDate, endDate, initialValue = 10000 }) {
  // Collect unique tickers, always include SPY as reference
  const stratTickers = strategies.flatMap(s => s.positions.map(p => p.ticker));
  const allTickers = [...new Set([...stratTickers, "SPY"])];

  // Extend end by one month so the last month bar is included
  const from = new Date(startDate);
  const rawTo = new Date(endDate);
  const to = new Date(rawTo);
  to.setMonth(to.getMonth() + 1);

  // Fetch all in parallel
  const fetched = await Promise.all(allTickers.map(t => fetchMonthly(t, from, to)));
  const dataMap = Object.fromEntries(allTickers.map((t, i) => [t, fetched[i]]));

  // Missing tickers
  const missing = allTickers.filter(t => !dataMap[t]?.length);
  if (missing.length) console.warn("[marketData] no data for:", missing);

  // Build price lookups
  const adjMap = {}, closeMap = {};
  for (const t of allTickers) {
    adjMap[t] = {}; closeMap[t] = {};
    (dataMap[t] ?? []).forEach(r => { adjMap[t][r.ym] = r.adj; closeMap[t][r.ym] = r.close; });
  }

  // Common dates: intersection of all strategy tickers with data
  const validStrat = [...new Set(stratTickers)].filter(t => dataMap[t]?.length > 1);
  if (!validStrat.length) return { error: "No valid market data for selected tickers" };

  const dateSets = validStrat.map(t => new Set(dataMap[t].map(r => r.ym)));
  const commonDates = [...dateSets[0]]
    .filter(d => dateSets.every(s => s.has(d)))
    .sort();

  if (commonDates.length < 2) {
    return { error: "Insufficient overlapping data for the selected tickers and date range" };
  }

  const t0 = commonDates[0];
  const tN = commonDates[commonDates.length - 1];

  // Run backtest for each strategy
  const stratResults = {};
  for (const strat of strategies) {
    const { name, positions } = strat;
    const valid = positions.filter(p => validStrat.includes(p.ticker));
    if (!valid.length) continue;

    const totalW = valid.reduce((a, p) => a + (p.weight || 0), 0) || 100;

    // Initial shares: adjClose-based (DRIP) and close-based (price-only)
    const adjSh = {}, clsSh = {};
    for (const { ticker, weight } of valid) {
      const a0 = adjMap[ticker][t0];
      const c0 = closeMap[ticker][t0];
      if (!a0 || !c0) continue;
      const alloc = (weight / totalW) * initialValue;
      adjSh[ticker] = alloc / a0;
      clsSh[ticker] = alloc / c0;
    }

    // Value series
    const dripVals = [], nodripVals = [];
    for (const ym of commonDates) {
      let dv = 0, nv = 0;
      for (const { ticker } of valid) {
        const a = adjMap[ticker][ym];
        const c = closeMap[ticker][ym];
        if (a && adjSh[ticker]) dv += adjSh[ticker] * a;
        if (c && clsSh[ticker]) nv += clsSh[ticker] * c;
      }
      dripVals.push(Math.round(dv));
      nodripVals.push(Math.round(nv));
    }

    const months = commonDates.length - 1;
    const calcCagr = (vals) => {
      const final = vals[vals.length - 1];
      return months > 0
        ? Math.round((Math.pow(final / initialValue, 12 / months) - 1) * 1000) / 10
        : 0;
    };

    const dripFinal   = dripVals[dripVals.length - 1];
    const nodripFinal = nodripVals[nodripVals.length - 1];

    stratResults[name] = {
      dripVals,
      nodripVals,
      dripFinal,
      nodripFinal,
      dripCagr:   calcCagr(dripVals),
      nodripCagr: calcCagr(nodripVals),
      maxDrawdown: maxDrawdown(dripVals),
      dripBoost:    Math.round(dripFinal - nodripFinal),
      dripBoostPct: Math.round((dripFinal / nodripFinal - 1) * 1000) / 10,
      mult: (dripFinal / initialValue).toFixed(2),
      months,
    };
  }

  // SPY reference (DRIP)
  const spyVals = (() => {
    const sh0 = initialValue / (adjMap["SPY"][t0] || 1);
    return commonDates.map(d => Math.round(sh0 * (adjMap["SPY"][d] || 0)));
  })();

  // Chart data
  const chartData = commonDates.map((ym, i) => {
    const pt = { ym };
    for (const strat of strategies) {
      const r = stratResults[strat.name];
      if (!r) continue;
      pt[`${strat.name}_drip`]   = r.dripVals[i];
      pt[`${strat.name}_nodrip`] = r.nodripVals[i];
    }
    pt.spy = spyVals[i] ?? null;
    return pt;
  });

  // Correlations — log returns on common dates for all tickers
  const logRetMap = {};
  for (const t of allTickers) {
    const rows = commonDates.map(d => ({ adj: adjMap[t][d] })).filter(r => r.adj);
    if (rows.length === commonDates.length) logRetMap[t] = logReturns(rows);
  }
  const corrTickers = allTickers.filter(t => logRetMap[t]?.length > 2);
  const matrix = corrTickers.map(ti =>
    corrTickers.map(tj => pearson(logRetMap[ti], logRetMap[tj]) ?? 0)
  );

  // Real stats per ticker for forecast use
  const realStats = {};
  for (const t of allTickers) {
    const rows = dataMap[t];
    if (!rows?.length) continue;
    const s = annualStats(rows);
    if (s) realStats[t] = s;
  }

  // Stats without raw series (for clean JSON)
  const stats = {};
  for (const strat of strategies) {
    const r = stratResults[strat.name];
    if (!r) continue;
    const { dripVals, nodripVals, ...rest } = r;
    stats[strat.name] = rest;
  }

  return {
    chartData,
    stats,
    correlations: { tickers: corrTickers, matrix },
    realStats,
    meta: {
      effectiveStart: t0,
      effectiveEnd: tN,
      months: commonDates.length - 1,
      missingTickers: missing,
    },
  };
}
