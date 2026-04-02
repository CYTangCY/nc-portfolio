import { useState, useMemo, useCallback } from "react";
import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid, ReferenceLine,
} from "recharts";
import ApiClient from "../api/ApiClient.js";

// ── Forecast models ───────────────────────────────────────────────────────────
const MODELS = [
  { id:"hist",   label:"歷史延續",       color:"#ff2288", factor:1.00, volatile:true,
    desc:"以過去CAGR直線複利外推，最樂觀情境。不考慮均值回歸或估值壓縮。" },
  { id:"cape",   label:"Shiller CAPE",   color:"#c8a000", factor:0.55, volatile:true,
    desc:"CAPE~36回歸歷史均值16，未來10年實質年化2-4%（Robert Shiller, Yale）。" },
  { id:"gordon", label:"Gordon股息成長", color:"#44ccaa", factor:0.50, volatile:false,
    desc:"E(R)=D/P+g，殖利率加名義GDP增長。Vanguard/GMO框架，低波動模擬。" },
  { id:"ecy",    label:"Goldman ECY",    color:"#aa44ff", factor:0.28, volatile:true,
    desc:"Excess CAPE Yield歷史低位，Goldman預測未來10年S&P名義年化僅3%。" },
  { id:"bear",   label:"熊市/財政危機", color:"#cc4422", factor:0.15, volatile:true,
    desc:"美國債務危機+去槓桿，類1929/2008。估值壓縮+流動性緊縮+長期拖累。" },
];

const INST_FORECASTS = [
  { name:"Goldman Sachs", ret:"3%",   note:"ECY低位+CAPE~36，未來10年名義年化3%。",                src:"GS 2024 Equity Research" },
  { name:"JPMorgan",      ret:"5%",   note:"Building Block模型：ERP 4.5%+無風險利率收縮，5-6%。",  src:"2025 LTCMA" },
  { name:"Vanguard",      ret:"4.4%", note:"CAPE調整後美股預期4.4-6.4%名義回報。",                  src:"2025 Vanguard Outlook" },
  { name:"BofA",          ret:"~0%",  note:"估值過高+財政赤字壓力，預測未來10年名義報酬接近零。",   src:"2024 BofA Report" },
  { name:"AQR",           ret:"4-5%", note:"風險溢酬收縮但基本面支撐，主張多因子+替代資產對沖。",  src:"2025 AQR Insights" },
  { name:"Moody's降評",   ret:"⚠️",   note:"2025年5月將美國信評降至Aa1，財政赤字路徑不可持續。",   src:"Moody's May 2025" },
];

// ── Reference asset groups (for strategy picker + forecast fallback) ──────────
const REF_GROUPS = [
  { label:"US指數", items:[
    { t:"SPY", n:"S&P 500 ETF",      fy:1.3, c20:10.5, vol:0.16 },
    { t:"QQQ", n:"Nasdaq 100 ETF",   fy:0.5, c20:15.2, vol:0.22 },
    { t:"DIA", n:"Dow Jones ETF",    fy:1.8, c20:9.5,  vol:0.15 },
    { t:"VTI", n:"Total Market ETF", fy:1.4, c20:10.2, vol:0.16 },
  ]},
  { label:"債券", items:[
    { t:"BND", n:"Total Bond ETF",    fy:3.8, c20:3.5, vol:0.05 },
    { t:"TLT", n:"Long Treasury ETF", fy:4.2, c20:4.5, vol:0.12 },
    { t:"HYG", n:"High Yield Bond",   fy:6.5, c20:5.0, vol:0.10 },
  ]},
  { label:"REIT", items:[
    { t:"VNQ", n:"US REIT ETF",     fy:4.0, c20:8.5, vol:0.18 },
    { t:"IYR", n:"Real Estate ETF", fy:3.5, c20:8.0, vol:0.18 },
  ]},
  { label:"商品", items:[
    { t:"GLD", n:"Gold ETF",   fy:0, c20:9.0, vol:0.15 },
    { t:"SLV", n:"Silver ETF", fy:0, c20:7.0, vol:0.22 },
    { t:"USO", n:"Oil ETF",    fy:0, c20:2.0, vol:0.35 },
  ]},
  { label:"國際", items:[
    { t:"VEA", n:"Developed Markets", fy:3.0, c20:5.5, vol:0.17 },
    { t:"VWO", n:"Emerging Markets",  fy:3.2, c20:6.0, vol:0.22 },
  ]},
  { label:"加密", items:[
    { t:"BTC", n:"Bitcoin",   fy:0, c20:50, vol:0.75 },
    { t:"ETH", n:"Ethereum",  fy:0, c20:40, vol:0.85 },
    { t:"SOL", n:"Solana",    fy:0, c20:30, vol:0.95 },
    { t:"BNB", n:"BNB Chain", fy:0, c20:25, vol:0.90 },
  ]},
];
const ALL_REF = REF_GROUPS.flatMap(g => g.items);

// ── Monte Carlo helpers ───────────────────────────────────────────────────────
function normal() {
  let u, v;
  do { u = Math.random(); } while (u === 0);
  do { v = Math.random(); } while (v === 0);
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

function runMonteCarlo(mu, vol, years, initVal, N = 400) {
  const paths = Array.from({ length: N }, () => {
    const p = [initVal];
    for (let y = 0; y < years; y++) {
      const ret = mu + vol * normal();
      p.push(Math.max(1, p[p.length - 1] * (1 + ret)));
    }
    return p;
  });

  return Array.from({ length: years + 1 }, (_, y) => {
    const vals = paths.map(p => p[y]).sort((a, b) => a - b);
    return {
      p10: Math.round(vals[Math.floor(N * 0.10)]),
      p50: Math.round(vals[Math.floor(N * 0.50)]),
      p90: Math.round(vals[Math.floor(N * 0.90)]),
    };
  });
}

// ── Formatting helpers ────────────────────────────────────────────────────────
const fmt = v =>
  v >= 1e6 ? `$${(v / 1e6).toFixed(2)}M`
  : v >= 1e3 ? `$${(v / 1e3).toFixed(1)}K`
  : `$${Math.round(v)}`;

const fmtPct = v => `${v > 0 ? "+" : ""}${v}%`;

// ── Tooltip ───────────────────────────────────────────────────────────────────
function BtTip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background:"#0e0805", border:"1px solid #ff228833", padding:"8px 12px", fontFamily:"monospace", fontSize:"9px" }}>
      <div style={{ color:"#ff2288", marginBottom:"4px" }}>{label}</div>
      {payload.map(p => (
        <div key={p.dataKey} style={{ color:p.color, marginBottom:"2px" }}>
          {p.name}: {fmt(p.value)}
        </div>
      ))}
    </div>
  );
}

// ── Correlation Heatmap ───────────────────────────────────────────────────────
function corrColor(v) {
  if (v === null || v === undefined) return "#1a0800";
  const abs = Math.min(1, Math.abs(v));
  if (v >= 0) {
    const r = Math.round(40 + 215 * abs);
    const g = Math.round(50 * (1 - abs));
    return `rgb(${r},${g},30)`;
  }
  const b = Math.round(40 + 215 * abs);
  return `rgb(30,${Math.round(80 * (1 - abs))},${b})`;
}

function CorrHeatmap({ correlations }) {
  const { tickers, matrix } = correlations;
  if (!tickers?.length) return null;

  return (
    <div style={{ background:"#0e0805", border:"1px solid #1a0800", padding:"10px", overflowX:"auto" }}>
      <div style={{ fontSize:"8px", color:"#ff2288", letterSpacing:"2px", marginBottom:"10px" }}>
        // CORRELATION_MATRIX · 月度對數報酬 · Pearson r
      </div>

      <div style={{ display:"inline-block" }}>
        {/* Column headers */}
        <div style={{ display:"flex", marginLeft:"52px", marginBottom:"2px" }}>
          {tickers.map(t => (
            <div key={t} style={{ width:"38px", fontSize:"7px", color:"#a09080", textAlign:"center",
              overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{t}</div>
          ))}
        </div>

        {/* Rows */}
        {tickers.map((ti, i) => (
          <div key={ti} style={{ display:"flex", alignItems:"center", marginBottom:"2px" }}>
            <div style={{ width:"52px", fontSize:"8px", color:"#a09080", textAlign:"right",
              paddingRight:"6px", whiteSpace:"nowrap" }}>{ti}</div>
            {tickers.map((tj, j) => {
              const v = matrix[i]?.[j];
              return (
                <div key={tj} title={`${ti} × ${tj}: ${v ?? "n/a"}`} style={{
                  width:"38px", height:"22px", background: corrColor(v),
                  display:"flex", alignItems:"center", justifyContent:"center",
                  fontSize:"7px", color: Math.abs(v ?? 0) > 0.45 ? "#fff" : "#888",
                  cursor:"default", margin:"1px",
                }}>
                  {v !== null && v !== undefined ? v.toFixed(2) : "--"}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <div style={{ marginTop:"8px", display:"flex", gap:"16px", fontSize:"7px", color:"#504030" }}>
        <span style={{ color:"#cc3300" }}>■ 正相關</span>
        <span style={{ color:"#0044cc" }}>■ 負相關</span>
        <span>1.00=完全同向 · -1.00=完全反向 · 0=無線性關係</span>
      </div>
    </div>
  );
}

// ── Strategy Panel ────────────────────────────────────────────────────────────
function mkStrat(tickers) {
  const eq = Math.round(100 / tickers.length);
  return { tickers, weights: Object.fromEntries(tickers.map(t => [t, eq])) };
}

function StrategyPanel({ strat, setStrat, color, label, portfolioStocks }) {
  const totalW = strat.tickers.reduce((a, t) => a + (strat.weights[t] ?? 0), 0);

  const toggle = t => setStrat(prev => {
    if (prev.tickers.includes(t)) {
      if (prev.tickers.length <= 1) return prev;
      const newT = prev.tickers.filter(x => x !== t);
      const newW = { ...prev.weights };
      delete newW[t];
      return { tickers: newT, weights: newW };
    }
    const newT = [...prev.tickers, t];
    const eq = Math.round(100 / newT.length);
    return { tickers: newT, weights: Object.fromEntries(newT.map(tk => [tk, eq])) };
  });

  const setW = (t, val) => {
    const n = Math.max(0, Math.min(999, Number(val) || 0));
    setStrat(prev => ({ ...prev, weights: { ...prev.weights, [t]: n } }));
  };

  const normalize = () => {
    const total = strat.tickers.reduce((a, t) => a + (strat.weights[t] ?? 0), 0);
    if (!total) return;
    setStrat(prev => ({
      ...prev,
      weights: Object.fromEntries(
        prev.tickers.map(t => [t, Math.round((prev.weights[t] ?? 0) / total * 100)])
      ),
    }));
  };

  return (
    <div style={{ background:"#0e0805", border:`1px solid ${color}44`, padding:"10px" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"8px" }}>
        <span style={{ fontSize:"8px", color, letterSpacing:"2px" }}>{label}</span>
        <div style={{ display:"flex", alignItems:"center", gap:"5px" }}>
          <span style={{ fontSize:"8px", color: totalW === 100 ? "#44aa88" : "#cc6633" }}>Σ {totalW}%</span>
          {totalW !== 100 && (
            <button onClick={normalize} style={{
              fontFamily:"monospace", fontSize:"7px", padding:"1px 5px", cursor:"pointer",
              background:"transparent", border:`1px solid ${color}55`, color,
            }}>正規化</button>
          )}
        </div>
      </div>

      {strat.tickers.map(t => (
        <div key={t} style={{ display:"flex", alignItems:"center", gap:"4px", marginBottom:"4px" }}>
          <span style={{ fontSize:"9px", color:"#c8b8a8", width:"40px", flexShrink:0 }}>{t}</span>
          <div style={{ flex:1, height:"3px", background:"#1a0800" }}>
            <div style={{ height:"100%", width:`${Math.min(100, strat.weights[t] ?? 0)}%`, background:color }}/>
          </div>
          <input type="number" min={0} max={999} value={strat.weights[t] ?? 0}
            onChange={e => setW(t, e.target.value)}
            style={{ width:"40px", fontFamily:"monospace", fontSize:"9px", textAlign:"right",
              padding:"1px 3px", background:"#050200", border:`1px solid ${color}33`, color, outline:"none" }}/>
          <span style={{ fontSize:"8px", color:"#706050", flexShrink:0 }}>%</span>
          <button onClick={() => toggle(t)} style={{
            background:"none", border:"none", color:"#884422", cursor:"pointer",
            fontSize:"12px", padding:"0 2px", lineHeight:1, flexShrink:0,
          }}>×</button>
        </div>
      ))}

      <div style={{ marginTop:"8px", borderTop:"1px solid #1a0800", paddingTop:"8px" }}>
        {REF_GROUPS.map(g => (
          <div key={g.label} style={{ marginBottom:"6px" }}>
            <div style={{ fontSize:"7px", color:"#504030", letterSpacing:"1px", marginBottom:"3px" }}>{g.label}</div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:"2px" }}>
              {g.items.map(a => {
                const on = strat.tickers.includes(a.t);
                return (
                  <button key={a.t} onClick={() => toggle(a.t)} style={{
                    fontFamily:"monospace", fontSize:"8px", padding:"2px 6px", cursor:"pointer",
                    background: on ? `${color}22` : "#050200",
                    border:     on ? `1px solid ${color}` : "1px solid #1a0800",
                    color:      on ? color : "#706050",
                  }}>{a.t}</button>
                );
              })}
            </div>
          </div>
        ))}
        {portfolioStocks?.length > 0 && (
          <div>
            <div style={{ fontSize:"7px", color:"#504030", letterSpacing:"1px", marginBottom:"3px" }}>PORTFOLIO</div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:"2px" }}>
              {portfolioStocks.map(s => {
                const on = strat.tickers.includes(s.t);
                return (
                  <button key={s.t} onClick={() => toggle(s.t)} style={{
                    fontFamily:"monospace", fontSize:"8px", padding:"2px 6px", cursor:"pointer",
                    background: on ? `${color}22` : "#050200",
                    border:     on ? `1px solid ${color}` : "1px solid #1a0800",
                    color:      on ? color : "#706050",
                  }}>{s.t}</button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Stats Panel ───────────────────────────────────────────────────────────────
function StatsPanel({ name, stats, color, initVal }) {
  if (!stats) return null;
  const rows = [
    { l:"最終 (DRIP)",   v:fmt(stats.dripFinal),   c:color },
    { l:"最終 (Price)",  v:fmt(stats.nodripFinal),  c:"#a09080" },
    { l:"DRIP Boost",   v:`${fmt(stats.dripBoost)} (${fmtPct(stats.dripBoostPct)})`, c:"#44cc88" },
    { l:"CAGR (DRIP)",  v:`${fmtPct(stats.dripCagr)}`,   c:"#c8b8a8" },
    { l:"CAGR (Price)", v:`${fmtPct(stats.nodripCagr)}`,  c:"#706050" },
    { l:"最大回撤",      v:`-${stats.maxDrawdown}%`,       c:"#cc4422" },
    { l:"資本倍數",      v:`${stats.mult}×`,               c:"#c8b8a8" },
    { l:"實際月數",      v:`${stats.months}mo`,            c:"#504030" },
  ];
  return (
    <div style={{ background:"#0e0805", border:`1px solid ${color}44`, padding:"12px" }}>
      <div style={{ fontSize:"8px", color, letterSpacing:"2px", marginBottom:"8px" }}>
        // STRATEGY_{name}
      </div>
      {rows.map(r => (
        <div key={r.l} style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", marginBottom:"5px" }}>
          <span style={{ fontSize:"8px", color:"#706050" }}>{r.l}</span>
          <span style={{ fontSize:"11px", fontWeight:"900", color:r.c }}>{r.v}</span>
        </div>
      ))}
    </div>
  );
}

// ── Main ──────────────────────────────────────────────────────────────────────
const CY = 2026;

export default function BacktestView({ stocks }) {
  const [mode,        setMode]        = useState("history");
  const [fromYear,    setFromYear]    = useState(2015);
  const [toYear,      setToYear]      = useState(CY);
  const [forecastEnd, setForecastEnd] = useState(2046);
  const [initVal,     setInitVal]     = useState(10000);
  const [model,       setModel]       = useState("hist");
  const [showInst,    setShowInst]    = useState(false);
  const [stratA,      setStratA]      = useState(() => mkStrat(["SPY"]));
  const [stratB,      setStratB]      = useState(() => mkStrat(["QQQ", "BND"]));

  // Real backtest results
  const [btResult,  setBtResult]  = useState(null);
  const [btLoading, setBtLoading] = useState(false);
  const [btError,   setBtError]   = useState(null);
  const [realStats, setRealStats] = useState(null); // persists across mode switches

  const handleRun = useCallback(async () => {
    setBtLoading(true);
    setBtError(null);
    try {
      const toPositions = s => s.tickers.map(t => ({ ticker: t, weight: s.weights[t] ?? 0 }));
      const result = await ApiClient.runBacktest({
        strategies: [
          { name:"A", positions: toPositions(stratA) },
          { name:"B", positions: toPositions(stratB) },
        ],
        startDate: `${fromYear}-01-01`,
        endDate:   `${toYear}-12-31`,
        initialValue: initVal,
      });
      setBtResult(result);
      if (result.realStats) setRealStats(prev => ({ ...prev, ...result.realStats }));
    } catch (e) {
      setBtError(e.message);
    } finally {
      setBtLoading(false);
    }
  }, [stratA, stratB, fromYear, toYear, initVal]);

  // ── Forecast Monte Carlo ────────────────────────────────────────────────────
  const forecastChartData = useMemo(() => {
    if (mode !== "forecast") return null;
    const years = Math.max(1, forecastEnd - CY);
    const m = MODELS.find(x => x.id === model) ?? MODELS[0];

    const getStats = (strat) => {
      const totalW = strat.tickers.reduce((a, t) => a + (strat.weights[t] ?? 0), 0) || 100;
      let blendCagr = 0, blendVol = 0;
      for (const t of strat.tickers) {
        const w = (strat.weights[t] ?? 0) / totalW;
        const rs = realStats?.[t];
        const fb = ALL_REF.find(r => r.t === t) ?? stocks?.find(s => s.t === t);
        const cagr = rs ? rs.cagr / 100 : (fb?.c20 ?? 10) / 100;
        const vol  = rs ? rs.vol  / 100 : (fb?.vol ?? 0.20);
        blendCagr += w * cagr;
        blendVol  += w * vol;
      }
      return { mu: blendCagr * m.factor, vol: m.volatile ? blendVol : blendVol * 0.35 };
    };

    const statsA = getStats(stratA);
    const statsB = getStats(stratB);

    const percsA = runMonteCarlo(statsA.mu, statsA.vol, years, initVal);
    const percsB = runMonteCarlo(statsB.mu, statsB.vol, years, initVal);

    return Array.from({ length: years + 1 }, (_, y) => ({
      x: CY + y,
      A_p10: percsA[y].p10, A_p50: percsA[y].p50, A_p90: percsA[y].p90,
      B_p10: percsB[y].p10, B_p50: percsB[y].p50, B_p90: percsB[y].p90,
    }));
  }, [mode, forecastEnd, model, stratA, stratB, initVal, realStats, stocks]);

  const inStyle = {
    width:"62px", fontFamily:"monospace", fontSize:"10px", textAlign:"center",
    padding:"5px 4px", background:"#0e0805", border:"1px solid #2a1000",
    color:"#c8b8a8", outline:"none",
  };

  // ── Render ──────────────────────────────────────────────────────────────────
  return (
    <div style={{ fontFamily:"monospace", color:"#f0e8e0" }}>

      {/* Header */}
      <div style={{ marginBottom:"12px" }}>
        <div style={{ fontSize:"8px", color:"#ff2288", letterSpacing:"4px", marginBottom:"4px" }}>
          // CHRONO_TERMINAL · 真實市場回測 &amp; 預測引擎
        </div>
        <p style={{ fontSize:"10px", color:"#b0a090", margin:0 }}>
          歷史模式以Yahoo Finance真實月度資料回測 · DRIP=adjClose總報酬 / Price=close價格報酬 · 相關性矩陣 · Pearson r · 五種預測模型 · 非投資建議
        </p>
      </div>

      {/* Mode + controls */}
      <div style={{ display:"flex", gap:"6px", marginBottom:"14px", flexWrap:"wrap", alignItems:"center" }}>
        {[["history","◀ HISTORY"],["forecast","▶ FORECAST"]].map(([k, l]) => (
          <button key={k} onClick={() => setMode(k)} style={{
            fontFamily:"monospace", fontSize:"10px", letterSpacing:"1px",
            padding:"6px 16px", cursor:"pointer",
            background: mode === k ? "#ff228822" : "#0e0805",
            border:     mode === k ? "1px solid #ff2288" : "1px solid #2a1000",
            color:      mode === k ? "#ff2288" : "#706050",
            textShadow: mode === k ? "0 0 8px #ff228877" : "none",
          }}>{l}</button>
        ))}

        {mode === "history" ? (
          <div style={{ display:"flex", alignItems:"center", gap:"5px" }}>
            <input type="number" value={fromYear} min={1993} max={toYear - 1}
              onChange={e => setFromYear(Math.min(Number(e.target.value), toYear - 1))}
              style={inStyle}/>
            <span style={{ color:"#706050" }}>–</span>
            <input type="number" value={toYear} min={fromYear + 1} max={CY}
              onChange={e => setToYear(Math.max(Number(e.target.value), fromYear + 1))}
              style={inStyle}/>
            <span style={{ fontSize:"9px", color:"#706050" }}>({toYear - fromYear}Y)</span>
          </div>
        ) : (
          <div style={{ display:"flex", alignItems:"center", gap:"5px" }}>
            <span style={{ fontSize:"9px", color:"#706050", padding:"5px 4px" }}>{CY}</span>
            <span style={{ color:"#706050" }}>–</span>
            <input type="number" value={forecastEnd} min={CY + 1} max={CY + 100}
              onChange={e => setForecastEnd(Math.max(Number(e.target.value), CY + 1))}
              style={inStyle}/>
            <span style={{ fontSize:"9px", color:"#706050" }}>({forecastEnd - CY}Y)</span>
          </div>
        )}

        {/* Capital presets */}
        <div style={{ marginLeft:"auto", display:"flex", gap:"3px" }}>
          {[1000, 10000, 50000, 100000].map(v => (
            <button key={v} onClick={() => setInitVal(v)} style={{
              fontFamily:"monospace", fontSize:"9px", padding:"4px 8px", cursor:"pointer",
              background: initVal === v ? "#ff228818" : "#0e0805",
              border:     initVal === v ? "1px solid #ff228866" : "1px solid #2a1000",
              color:      initVal === v ? "#ff2288" : "#a09080",
            }}>{v >= 1000 ? `$${v / 1000}K` : `$${v}`}</button>
          ))}
        </div>

        {/* RUN button (history only) */}
        {mode === "history" && (
          <button onClick={handleRun} disabled={btLoading} style={{
            fontFamily:"monospace", fontSize:"10px", letterSpacing:"2px",
            padding:"6px 20px", cursor: btLoading ? "wait" : "pointer",
            background: btLoading ? "#1a0800" : "#ff228818",
            border:"1px solid #ff2288",
            color: btLoading ? "#706050" : "#ff2288",
            textShadow: btLoading ? "none" : "0 0 8px #ff228877",
          }}>
            {btLoading ? "SCANNING..." : "▶ RUN"}
          </button>
        )}
      </div>

      {/* Main grid */}
      <div style={{ display:"grid", gridTemplateColumns:"300px 1fr", gap:"12px", alignItems:"start" }}>

        {/* Left panel */}
        <div style={{ display:"flex", flexDirection:"column", gap:"10px" }}>
          <StrategyPanel strat={stratA} setStrat={setStratA} color="#ff2288"
            label="// STRATEGY_A" portfolioStocks={stocks}/>
          <StrategyPanel strat={stratB} setStrat={setStratB} color="#c8a000"
            label="// STRATEGY_B" portfolioStocks={stocks}/>

          {/* Forecast model selector */}
          {mode === "forecast" && (
            <div style={{ background:"#0e0805", border:"1px solid #2a1000", padding:"10px" }}>
              <div style={{ fontSize:"8px", color:"#ff2288", letterSpacing:"2px", marginBottom:"8px" }}>
                // FORECAST_MODEL
              </div>
              {realStats
                ? <div style={{ fontSize:"7px", color:"#44aa88", marginBottom:"6px" }}>
                    ✓ 使用真實歷史統計 ({Object.keys(realStats).join(", ")})
                  </div>
                : <div style={{ fontSize:"7px", color:"#cc8833", marginBottom:"6px" }}>
                    ⚠ 先執行歷史回測以使用真實數據；目前使用估計值
                  </div>
              }
              {MODELS.map(m => {
                const on = model === m.id;
                return (
                  <div key={m.id} onClick={() => setModel(m.id)} style={{
                    display:"flex", alignItems:"flex-start", gap:"7px",
                    padding:"7px", marginBottom:"3px", cursor:"pointer",
                    background: on ? `${m.color}11` : "transparent",
                    border:     on ? `1px solid ${m.color}55` : "1px solid transparent",
                  }}>
                    <div style={{
                      width:"10px", height:"10px", borderRadius:"50%", flexShrink:0, marginTop:"2px",
                      background: on ? m.color : "transparent",
                      border: `2px solid ${on ? m.color : "#2a1000"}`,
                    }}/>
                    <div>
                      <div style={{ fontSize:"9px", color: on ? m.color : "#706050", fontWeight:"bold" }}>{m.label}</div>
                      <div style={{ fontSize:"7px", color:"#504030", lineHeight:"1.4", marginTop:"2px" }}>{m.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Institutional consensus */}
          {mode === "forecast" && (
            <div style={{ background:"#0e0805", border:"1px solid #2a1000", padding:"10px" }}>
              <div
                style={{ fontSize:"8px", color:"#ff2288", letterSpacing:"2px", marginBottom:"6px",
                  cursor:"pointer", display:"flex", justifyContent:"space-between" }}
                onClick={() => setShowInst(v => !v)}
              >
                <span>// INST_CONSENSUS</span>
                <span style={{ color:"#706050" }}>{showInst ? "▲" : "▼"}</span>
              </div>
              {showInst && INST_FORECASTS.map(f => (
                <div key={f.name} style={{ marginBottom:"6px", paddingBottom:"6px", borderBottom:"1px solid #1a0800" }}>
                  <div style={{ display:"flex", justifyContent:"space-between" }}>
                    <span style={{ fontSize:"9px", color:"#c8b8a8", fontWeight:"bold" }}>{f.name}</span>
                    <span style={{ fontSize:"11px", color:"#c8a000", fontWeight:"900" }}>{f.ret}/yr</span>
                  </div>
                  <div style={{ fontSize:"7px", color:"#a09080", lineHeight:"1.3", marginTop:"2px" }}>{f.note}</div>
                  <div style={{ fontSize:"7px", color:"#706050", marginTop:"1px" }}>▸ {f.src}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right panel */}
        <div style={{ display:"flex", flexDirection:"column", gap:"10px" }}>

          {/* ── HISTORY MODE ── */}
          {mode === "history" && (
            <>
              {/* Chart */}
              <div style={{ background:"#070402", border:"1px solid #1a0800", padding:"16px" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"10px" }}>
                  <div style={{ fontSize:"8px", color:"#ff2288", letterSpacing:"2px" }}>
                    {btResult
                      ? `// REAL_HISTORY · ${btResult.meta.effectiveStart} → ${btResult.meta.effectiveEnd}`
                      : "// REAL_HISTORY · Yahoo Finance 月度數據"}
                  </div>
                  {btResult?.meta?.missingTickers?.length > 0 && (
                    <span style={{ fontSize:"7px", color:"#cc4422" }}>
                      ⚠ 無數據: {btResult.meta.missingTickers.join(", ")}
                    </span>
                  )}
                </div>

                {/* Legend */}
                <div style={{ display:"flex", gap:"12px", marginBottom:"10px", flexWrap:"wrap" }}>
                  {[
                    { color:"#ff2288", label:`A DRIP (${stratA.tickers.join("+")})`,  dash:false },
                    { color:"#ff228877", label:"A Price only", dash:true },
                    { color:"#c8a000", label:`B DRIP (${stratB.tickers.join("+")})`,  dash:false },
                    { color:"#c8a00077", label:"B Price only", dash:true },
                    { color:"#555",    label:"SPY ref (DRIP)", dash:true },
                  ].map(({ color, label, dash }) => (
                    <div key={label} style={{ display:"flex", alignItems:"center", gap:"4px" }}>
                      <div style={{ width:"14px", height:"2px", background: dash ? "transparent" : color,
                        borderTop: dash ? `1px dashed ${color}` : "none" }}/>
                      <span style={{ fontSize:"7px", color, fontFamily:"monospace" }}>{label}</span>
                    </div>
                  ))}
                </div>

                {/* Loading / error / chart */}
                {btLoading ? (
                  <div style={{ height:"310px", display:"flex", alignItems:"center", justifyContent:"center",
                    color:"#ff2288", fontSize:"10px", letterSpacing:"3px" }}>
                    JACKING INTO TIMELINE...
                  </div>
                ) : btError ? (
                  <div style={{ height:"310px", display:"flex", alignItems:"center", justifyContent:"center",
                    flexDirection:"column", gap:"8px" }}>
                    <span style={{ color:"#cc4422", fontSize:"9px" }}>⚠ {btError}</span>
                    <button onClick={handleRun} style={{
                      fontFamily:"monospace", fontSize:"8px", padding:"4px 12px", cursor:"pointer",
                      background:"transparent", border:"1px solid #cc4422", color:"#cc4422",
                    }}>重試</button>
                  </div>
                ) : !btResult ? (
                  <div style={{ height:"310px", display:"flex", alignItems:"center", justifyContent:"center",
                    flexDirection:"column", gap:"10px" }}>
                    <span style={{ color:"#706050", fontSize:"9px", letterSpacing:"2px" }}>
                      選擇策略與年份 → 點擊 ▶ RUN 載入真實數據
                    </span>
                    <button onClick={handleRun} style={{
                      fontFamily:"monospace", fontSize:"11px", letterSpacing:"3px",
                      padding:"8px 24px", cursor:"pointer",
                      background:"#ff228818", border:"1px solid #ff2288", color:"#ff2288",
                      textShadow:"0 0 8px #ff228877",
                    }}>▶ RUN BACKTEST</button>
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height={310}>
                    <LineChart data={btResult.chartData} margin={{ top:5, right:10, left:10, bottom:5 }}>
                      <CartesianGrid strokeDasharray="2 4" stroke="#1a0800" vertical={false}/>
                      <XAxis dataKey="ym" tick={{ fill:"#a09080", fontSize:9, fontFamily:"monospace" }}
                        tickFormatter={ym => ym.slice(0,4)}/>
                      <YAxis tick={{ fill:"#a09080", fontSize:9, fontFamily:"monospace" }}
                        tickFormatter={fmt} width={72}/>
                      <Tooltip content={<BtTip/>}/>
                      <ReferenceLine y={initVal} stroke="#2a1000" strokeDasharray="2 2"/>
                      <Line dataKey="A_drip"   name="A DRIP"    stroke="#ff2288"   strokeWidth={2} dot={false}/>
                      <Line dataKey="A_nodrip" name="A Price"   stroke="#ff2288"   strokeWidth={1} dot={false} strokeDasharray="4 2"/>
                      <Line dataKey="B_drip"   name="B DRIP"    stroke="#c8a000"   strokeWidth={2} dot={false}/>
                      <Line dataKey="B_nodrip" name="B Price"   stroke="#c8a000"   strokeWidth={1} dot={false} strokeDasharray="4 2"/>
                      <Line dataKey="spy"      name="SPY Ref"   stroke="#555"      strokeWidth={1} dot={false} strokeDasharray="4 2"/>
                    </LineChart>
                  </ResponsiveContainer>
                )}
              </div>

              {/* Stats panels */}
              {btResult && (
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"8px" }}>
                  <StatsPanel name="A" stats={btResult.stats?.A} color="#ff2288" initVal={initVal}/>
                  <StatsPanel name="B" stats={btResult.stats?.B} color="#c8a000" initVal={initVal}/>
                </div>
              )}

              {/* Correlation heatmap */}
              {btResult?.correlations?.tickers?.length > 0 && (
                <CorrHeatmap correlations={btResult.correlations}/>
              )}

              {/* Real stats table */}
              {btResult?.realStats && Object.keys(btResult.realStats).length > 0 && (
                <div style={{ background:"#0e0805", border:"1px solid #1a0800", padding:"10px" }}>
                  <div style={{ fontSize:"8px", color:"#ff2288", letterSpacing:"2px", marginBottom:"8px" }}>
                    // REAL_STATS · 真實年化統計 (本次回測期間)
                  </div>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:"8px" }}>
                    {Object.entries(btResult.realStats).map(([t, s]) => (
                      <div key={t} style={{ background:"#050200", border:"1px solid #1a0800",
                        padding:"6px 10px", minWidth:"90px" }}>
                        <div style={{ fontSize:"9px", color:"#ff2288", marginBottom:"4px" }}>{t}</div>
                        <div style={{ fontSize:"8px", color:"#c8b8a8" }}>CAGR {fmtPct(s.cagr)}</div>
                        <div style={{ fontSize:"8px", color:"#706050" }}>Vol {s.vol}%</div>
                        <div style={{ fontSize:"7px", color:"#504030" }}>{s.months}mo</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {/* ── FORECAST MODE ── */}
          {mode === "forecast" && (
            <>
              <div style={{ background:"#070402", border:"1px solid #1a0800", padding:"16px" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"10px" }}>
                  <div style={{ fontSize:"8px", color:"#ff2288", letterSpacing:"2px" }}>
                    {`// MONTE_CARLO · ${MODELS.find(m=>m.id===model)?.label} · ${CY}–${forecastEnd} · N=400`}
                  </div>
                  <span style={{ fontSize:"7px", color:"#504030" }}>帶狀=P10~P90 · 中線=P50中位數</span>
                </div>

                {/* Legend */}
                <div style={{ display:"flex", gap:"12px", marginBottom:"10px" }}>
                  {[
                    { color:"#ff2288", label:`A: ${stratA.tickers.join("+")}` },
                    { color:"#c8a000", label:`B: ${stratB.tickers.join("+")}` },
                  ].map(({ color, label }) => (
                    <div key={label} style={{ display:"flex", alignItems:"center", gap:"4px" }}>
                      <div style={{ width:"14px", height:"2px", background:color }}/>
                      <span style={{ fontSize:"7px", color, fontFamily:"monospace" }}>{label}</span>
                    </div>
                  ))}
                </div>

                <ResponsiveContainer width="100%" height={310}>
                  <LineChart data={forecastChartData} margin={{ top:5, right:10, left:10, bottom:5 }}>
                    <CartesianGrid strokeDasharray="2 4" stroke="#1a0800" vertical={false}/>
                    <XAxis dataKey="x" tick={{ fill:"#a09080", fontSize:9, fontFamily:"monospace" }}/>
                    <YAxis tick={{ fill:"#a09080", fontSize:9, fontFamily:"monospace" }}
                      tickFormatter={fmt} width={72}/>
                    <Tooltip content={<BtTip/>}/>
                    <ReferenceLine y={initVal} stroke="#2a1000" strokeDasharray="2 2"/>
                    <Line dataKey="A_p50" name="A P50" stroke="#ff2288" strokeWidth={2} dot={false}/>
                    <Line dataKey="A_p90" name="A P90" stroke="#ff228855" strokeWidth={1} dot={false} strokeDasharray="3 3"/>
                    <Line dataKey="A_p10" name="A P10" stroke="#ff228855" strokeWidth={1} dot={false} strokeDasharray="3 3"/>
                    <Line dataKey="B_p50" name="B P50" stroke="#c8a000" strokeWidth={2} dot={false}/>
                    <Line dataKey="B_p90" name="B P90" stroke="#c8a00055" strokeWidth={1} dot={false} strokeDasharray="3 3"/>
                    <Line dataKey="B_p10" name="B P10" stroke="#c8a00055" strokeWidth={1} dot={false} strokeDasharray="3 3"/>
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div style={{ background:"#0e0805", border:"1px solid #1a0800", padding:"8px 10px" }}>
                <div style={{ fontSize:"7px", color:"#504040", lineHeight:"1.4" }}>
                  ⚠ 預測為Monte Carlo統計模型輸出，不代表實際回報。先執行歷史回測可使用真實CAGR/波動率作為輸入參數，否則使用靜態估計值。加密貨幣歷史高報酬不代表未來表現。
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
