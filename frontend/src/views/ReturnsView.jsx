import { useState, useMemo } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, ReferenceLine, CartesianGrid,
} from "recharts";

const BENCH = { c5:13, c10:12.9, c20:10.5 };

function CustomTip({ active, payload, label, mgmtMap, mode }) {
  if (!active || !payload?.[0]) return null;
  const m  = mgmtMap[label];
  const yr = mode.replace("c", "");
  return (
    <div style={{ background:"#0e0805", border:"1px solid #cc220033", padding:"8px 12px", fontFamily:"monospace" }}>
      <div style={{ fontWeight:"bold", color:"#c8b898", fontSize:"12px" }}>{label}</div>
      <div style={{ color:"#cc4400", fontSize:"11px" }}>{yr === "5" ? "5Y" : yr === "10" ? "10Y" : "20Y"} CAGR: {payload[0].value}%</div>
      {m && <div style={{ color:m.neon, fontSize:"10px", marginTop:"2px" }}>◆ {m.origin} | 氣運{m.luck}</div>}
    </div>
  );
}

export default function ReturnsView({ returns, mgmtMap }) {
  const [mode,    setMode]    = useState("c20");
  const [visible, setVisible] = useState(null); // null = all visible

  const bench  = BENCH[mode];

  // Build sorted + filtered data
  const allTickers = useMemo(() => returns.map(r => r.t), [returns]);
  const activeSet  = useMemo(() => visible ?? new Set(allTickers), [visible, allTickers]);

  const sorted = useMemo(() =>
    returns
      .filter(r => activeSet.has(r.t))
      .sort((a, b) => (b[mode] || 0) - (a[mode] || 0)),
    [returns, mode, activeSet]
  );

  const toggleTicker = t => {
    setVisible(prev => {
      const cur = prev ?? new Set(allTickers);
      const next = new Set(cur);
      if (next.has(t)) {
        if (next.size <= 1) return cur; // keep at least 1
        next.delete(t);
      } else {
        next.add(t);
      }
      // If all selected, reset to null (all)
      return next.size === allTickers.length ? null : next;
    });
  };

  const selectAll  = () => setVisible(null);
  const selectNone = () => setVisible(new Set([allTickers[0]]));

  return (
    <div>
      {/* Mode tabs */}
      <div style={{ display:"flex", gap:"6px", marginBottom:"12px" }}>
        {[["c5","5Y"],["c10","10Y"],["c20","20Y"]].map(([k, l]) => (
          <button key={k} onClick={() => setMode(k)} style={{
            fontFamily:"monospace", fontSize:"11px", padding:"5px 14px",
            cursor:"pointer",
            background: mode === k ? "#cc110022" : "#0e0805",
            border:     mode === k ? "1px solid #cc1100" : "1px solid #1a0800",
            color:      mode === k ? "#cc3300" : "#a09080",
          }}>{l}</button>
        ))}
      </div>

      {/* Stock selector */}
      <div style={{ background:"#0e0805", border:"1px solid #1a0800", padding:"10px", marginBottom:"12px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"7px" }}>
          <span style={{ fontSize:"8px", color:"#ff2288", letterSpacing:"2px" }}>// SELECT_CORPS</span>
          <div style={{ display:"flex", gap:"4px" }}>
            <button onClick={selectAll} style={{
              fontFamily:"monospace", fontSize:"7px", padding:"1px 6px", cursor:"pointer",
              background:"transparent", border:"1px solid #2a1000", color:"#706050",
            }}>全選</button>
            <button onClick={selectNone} style={{
              fontFamily:"monospace", fontSize:"7px", padding:"1px 6px", cursor:"pointer",
              background:"transparent", border:"1px solid #2a1000", color:"#706050",
            }}>清除</button>
          </div>
        </div>
        <div style={{ display:"flex", flexWrap:"wrap", gap:"3px" }}>
          {allTickers.map(t => {
            const on = activeSet.has(t);
            return (
              <button key={t} onClick={() => toggleTicker(t)} style={{
                fontFamily:"monospace", fontSize:"9px", padding:"2px 7px", cursor:"pointer",
                background: on ? "#cc110022" : "#050200",
                border:     on ? "1px solid #cc2200" : "1px solid #1a0800",
                color:      on ? "#cc4400" : "#706050",
              }}>{t}</button>
            );
          })}
        </div>
      </div>

      {/* Chart */}
      <div style={{ background:"#070402", border:"1px solid #1a0800", padding:"16px" }}>
        <ResponsiveContainer width="100%" height={Math.max(300, sorted.length * 14 + 80)}>
          <BarChart data={sorted} margin={{ top:10, right:10, left:-20, bottom:60 }}>
            <CartesianGrid strokeDasharray="2 4" stroke="#1a0800" vertical={false}/>
            <XAxis dataKey="t" angle={-45} textAnchor="end" tick={{ fill:"#a09080", fontSize:10, fontFamily:"monospace" }}/>
            <YAxis tick={{ fill:"#a09080", fontSize:10, fontFamily:"monospace" }} unit="%"/>
            <Tooltip content={<CustomTip mgmtMap={mgmtMap} mode={mode}/>}/>
            <ReferenceLine y={bench} stroke="#cc110066" strokeDasharray="4 2"
              label={{ value:`SPY ${bench}%`, fill:"#cc3300", fontSize:9, fontFamily:"monospace" }}/>
            <Bar dataKey={mode} radius={[0, 0, 0, 0]}
              label={{ position:"top", fill:"#a09080", fontSize:9, fontFamily:"monospace", formatter: v => v ? `${v}%` : "" }}
              fill="#cc220044" stroke="#cc220088" strokeWidth={1}/>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
