import { useState } from "react";
import STag from "../components/atoms/STag.jsx";

export default function SinsView({ stocks, sins }) {
  const [focus, setFocus] = useState(null);

  const filtered   = sins;
  const activeSin  = focus ? sins.find(s => s.sin === focus) : null;

  const ranking = stocks.map(stock => ({
    t:       stock.t,
    n:       stock.n,
    total:   stock.sinCount,
    sins:    stock.sins,
  })).sort((a,b) => b.total - a.total);

  return (
    <div>

      {/* Sin grid */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:"4px", marginBottom:"12px" }}>
        {filtered.map(s => (
          <div key={s.sin} onClick={() => setFocus(focus===s.sin ? null : s.sin)}
            style={{
              background:`${s.neon}0a`, border:`1px solid ${focus===s.sin ? s.neon : s.neon+"33"}`,
              borderRadius:"0", padding:"10px 6px", textAlign:"center", cursor:"pointer",
              boxShadow: focus===s.sin ? `0 0 8px ${s.neon}44` : "none",
            }}>
            <div style={{ fontSize:"20px", marginBottom:"3px" }}>{s.emoji}</div>
            <div style={{ fontFamily:"monospace", fontSize:"10px", fontWeight:"bold", color:s.neon, letterSpacing:"0.5px" }}>{s.sin}</div>
            <div style={{ fontFamily:"monospace", fontSize:"8px", color:"#6688aa", marginTop:"2px" }}>{s.kind} · {s.stocks.length}</div>
          </div>
        ))}
      </div>

      {/* Active sin expansion */}
      {activeSin && (
        <div style={{
          background:`${activeSin.neon}08`, border:`1px solid ${activeSin.neon}55`,
          borderRadius:"0", padding:"12px", marginBottom:"12px",
          boxShadow:`0 0 16px ${activeSin.neon}22`,
        }}>
          <div style={{ fontFamily:"monospace", fontSize:"12px", fontWeight:"bold", color:activeSin.neon, marginBottom:"8px" }}>
            {activeSin.emoji} {activeSin.sin}
            <span style={{ fontSize:"9px", color:"#c0a888" }}>——七宗罪 · {activeSin.stocks.length}支股票</span>
          </div>
          <div style={{ display:"flex", flexWrap:"wrap", gap:"4px" }}>
            {activeSin.stocks.map(t => (
              <span key={t} style={{
                fontFamily:"monospace", fontWeight:"bold", fontSize:"12px",
                color:activeSin.neon, background:`${activeSin.neon}15`,
                padding:"4px 10px", borderRadius:"0",
                border:`1px solid ${activeSin.neon}44`, letterSpacing:"1px",
              }}>{t}</span>
            ))}
          </div>
        </div>
      )}

      {/* Corruption ranking */}
      <div style={{ fontFamily:"monospace", fontSize:"8px", color:"#ff2288", letterSpacing:"2px", marginBottom:"8px" }}>
        // CORRUPTION_RANKING — ALL {ranking.length} STOCKS
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"4px" }}>
        {ranking.map((x, i) => (
          <div key={x.t} style={{ display:"flex", alignItems:"center", gap:"6px", background:"#0e0805", border:"1px solid #1a0800", borderRadius:"0", padding:"6px 8px" }}>
            <span style={{ fontFamily:"monospace", fontSize:"10px", color: i<3?"#c8a000":i<8?"#c0a888":"#a09080", minWidth:"20px" }}>#{i+1}</span>
            <span style={{ fontFamily:"monospace", fontWeight:"bold", fontSize:"11px", color:"#f0e8e0", minWidth:"48px" }}>{x.t}</span>
            <div style={{ display:"flex", gap:"2px", flex:1, flexWrap:"wrap" }}>
              {x.sins.map(s => <STag key={s.sin} l={s.sin}/>)}
            </div>
            <div style={{ display:"flex", gap:"1px" }}>
              {Array.from({ length:Math.min(x.total,8) }, (_,j) => (
                <div key={j} style={{ width:"5px", height:"5px", borderRadius:"1px",
                  background: j<x.sins.length ? "#ff2288" : j<x.total ? "#bb44ff" : "#1a1a2e" }}/>
              ))}
            </div>
            <span style={{ fontFamily:"monospace", fontWeight:"900", fontSize:"12px", minWidth:"12px",
              color: x.total>=6?"#44ff88":x.total>=4?"#ffe600":x.total>=2?"#ff8800":"#6688aa" }}>
              {x.total}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
