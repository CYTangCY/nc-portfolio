import { useState } from "react";
import NeonBar     from "../atoms/NeonBar.jsx";
import ScoreBar    from "../atoms/ScoreBar.jsx";
import STag        from "../atoms/STag.jsx";
import CeoProfile  from "./CeoProfile.jsx";
import QuoteBlock  from "./QuoteBlock.jsx";
import DualAnalysis from "./DualAnalysis.jsx";

const VL = ["謙遜","慷慨","節制","勤勉","仁慈","耐心","純潔"];

const FACTOR_LABEL = {
  geo:     "地緣衝突",
  aiSW:    "AI民主化",
  aiInd:   "AI浪潮",
  rate:    "利率趨勢",
  degen:   "去全球化",
  demo:    "人口老化",
  deficit: "財政赤字",
};
const FACTOR_COLOR = {
  geo:     "#cc4422",
  aiSW:    "#c8a000",
  aiInd:   "#6688cc",
  rate:    "#aa44cc",
  degen:   "#cc7722",
  demo:    "#44aa88",
  deficit: "#aa3388",
};

function MacroWind({ w }) {
  const color = w.d > 0 ? (w.d >= 3 ? "#c8a000" : w.d >= 2 ? "#cc5500" : "#996633") : (w.d <= -3 ? "#cc1100" : w.d <= -2 ? "#aa2200" : "#883322");
  const arrow = w.d > 0 ? `↑${w.d > 1 ? w.d : ""}` : `↓${Math.abs(w.d) > 1 ? Math.abs(w.d) : ""}`;
  const fc = FACTOR_COLOR[w.f] ?? "#666";
  return (
    <div style={{ marginBottom:"4px" }}>
      <div style={{ display:"flex", alignItems:"center", gap:"6px" }}>
        <span style={{ fontFamily:"monospace", fontSize:"8px", color:fc, border:`1px solid ${fc}44`, padding:"0 4px", flexShrink:0 }}>
          {FACTOR_LABEL[w.f]}
        </span>
        <span style={{ fontFamily:"monospace", fontSize:"10px", color, fontWeight:"bold", flexShrink:0 }}>{arrow}</span>
        <span style={{ fontFamily:"monospace", fontSize:"8px", color:"#b0a090", lineHeight:"1.3" }}>{w.n}</span>
      </div>
    </div>
  );
}

function getLuckColor(l) {
  if (l >= 10) return "#c8a000";
  if (l >= 8)  return "#cc4400";
  if (l >= 6)  return "#994400";
  if (l >= 4)  return "#8a6040";
  return "#7a4820";
}

function getLuckStyle(luck) {
  if (!luck) return { border:"1px solid #1a0800" };
  const pinkGlow = (b, o1, o2) => `0 0 0 1px ${b}, 0 0 16px ${o1}, 0 0 40px ${o2}, inset 0 0 20px #ff228806`;
  if (luck >= 10) return { border:"2px solid #ff2288", boxShadow: pinkGlow("#ff228899","#ff228855","#ff228833") };
  if (luck >= 9)  return { border:"2px solid #ff228888", boxShadow: pinkGlow("#ff228877","#ff228844","#ff228822") };
  if (luck >= 8)  return { border:"1px solid #ff228877", boxShadow: pinkGlow("#ff228866","#ff228833","#ff228818") };
  if (luck >= 7)  return { border:"1px solid #ff228855", boxShadow: pinkGlow("#ff228844","#ff228822","#ff228810") };
  if (luck >= 6)  return { border:"1px solid #cc220066", boxShadow:"0 0 6px #cc220033" };
  if (luck >= 5)  return { border:"1px solid #6a3020" };
  return { border:"1px solid #1a0800" };
}

function VirtueRow({ name, score }) {
  const pct = score / 100;
  const color = score >= 80 ? "#c8a000" : score >= 60 ? "#884400" : score >= 40 ? "#6a4020" : "#2a1208";
  const labelColor = score >= 60 ? "#c8b8a8" : "#907868";
  const textColor  = score >= 60 ? "#c8b8a8" : "#907868";
  return (
    <div style={{ display:"flex", alignItems:"center", gap:"6px", marginBottom:"4px" }}>
      <span style={{ fontFamily:"monospace", fontSize:"8px", color:labelColor, width:"28px", flexShrink:0 }}>
        {name}
      </span>
      <div style={{ flex:1, height:"3px", background:"#1a0800" }}>
        <div style={{ height:"100%", width:`${pct*100}%`, background:color }}/>
      </div>
      <span style={{ fontFamily:"monospace", fontSize:"8px", color:textColor, minWidth:"22px", textAlign:"right" }}>
        {score >= 80 ? "★" : ""}{score}
      </span>
    </div>
  );
}

function SinWithReason({ sin, ticker }) {
  const reason = sin.reasonFor(ticker);
  return (
    <div style={{ marginBottom:"5px" }}>
      <STag l={sin.sin}/>
      {reason && (
        <div style={{ fontFamily:"monospace", fontSize:"8px", color:"#c0a888", marginTop:"2px", paddingLeft:"6px", lineHeight:"1.4" }}>
          └ {reason}
        </div>
      )}
    </div>
  );
}

export default function StockCard({ stock }) {
  const [open, setOpen] = useState(false);
  const luck   = stock.luck;
  const lcolor = getLuckColor(luck);

  return (
    <div
      style={{ ...getLuckStyle(luck), background:"#0e0805", borderRadius:"0", cursor:"pointer", overflow:"hidden", position:"relative" }}
      onClick={() => setOpen(o => !o)}
      onMouseEnter={e => e.currentTarget.style.outline = "1px solid #ff228866"}
      onMouseLeave={e => e.currentTarget.style.outline = "none"}
    >
      {/* Top luck strip — pink for high luck */}
      <div style={{ height:"2px", background: luck >= 7
        ? `linear-gradient(90deg, transparent, #ff2288, #ff66bb, #ff2288, transparent)`
        : `linear-gradient(90deg, transparent, ${lcolor}, transparent)`
      }}/>

      {/* Mist fog overlay — only for high luck cards */}
      {luck >= 7 && (
        <div style={{
          position:"absolute", inset:0, pointerEvents:"none", zIndex:0,
          background:`radial-gradient(ellipse at 0% 0%, #ff22880a 0%, transparent 55%),
                      radial-gradient(ellipse at 100% 0%, #ff228808 0%, transparent 55%),
                      radial-gradient(ellipse at 50% 100%, #ff228806 0%, transparent 60%)`,
        }}/>
      )}

      <div style={{ padding:"10px 12px", position:"relative", zIndex:1 }}>
        {/* Row 1: ticker + luck */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"4px" }}>
          <div style={{ display:"flex", alignItems:"baseline", gap:"6px" }}>
            <span style={{ fontFamily:"monospace", fontWeight:"900", fontSize:"15px", color:"#f0e8e0", letterSpacing:"1px" }}>{stock.t}</span>
            <span style={{ fontSize:"9px", color:"#b0a090", fontFamily:"monospace" }}>{stock.cat}{stock.sub}</span>
          </div>
          <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:"2px" }}>
            <span style={{ fontFamily:"monospace", fontSize:"9px", color:lcolor, letterSpacing:"1px" }}>✦ {luck || "?"}</span>
            <NeonBar v={Math.ceil(luck/2)} max={5} color={lcolor}/>
          </div>
        </div>

        {/* Name */}
        <p style={{ fontFamily:"monospace", fontSize:"9px", color:"#c8b8a8", marginBottom:"4px", letterSpacing:"0.5px" }}>{stock.n}</p>
        {/* Intro */}
        {stock.intro && (
          <p style={{ fontFamily:"monospace", fontSize:"8px", color:"#b0a090", marginBottom:"6px", lineHeight:"1.4" }}>{stock.intro}</p>
        )}

        {/* Metrics */}
        <div style={{ display:"flex", gap:"8px", fontFamily:"monospace", fontSize:"10px", marginBottom:"6px", flexWrap:"wrap" }}>
          <span style={{ color:stock.peColor }}>{stock.pe ? `PE ${stock.pe}×` : "n/e"}</span>
          {stock.fy  && <span style={{ color:stock.fyColor }}>FCF {stock.fy}%</span>}
          {stock.rv  && <span style={{ color:stock.rvColor }}>+{stock.rv}%</span>}
          {stock.c20 && <span style={{ color:"#a09080" }}>20Y:{stock.c20}%</span>}
        </div>

        {/* Sin tags */}
        <div style={{ display:"flex", flexWrap:"wrap", gap:"3px", marginBottom:"6px" }}>
          {stock.sins.map(s => <STag key={s.sin} l={s.sin}/>)}
          {stock.sinCount >= 3 && (
            <span style={{ fontFamily:"monospace", fontSize:"10px", color:"#cc4400", fontWeight:"bold", padding:"2px" }}>×{stock.sinCount}</span>
          )}
        </div>

        {/* CEO line */}
        {stock.manager && (
          <div style={{ display:"flex", alignItems:"center", gap:"6px" }}>
            <span style={{ fontFamily:"monospace", fontSize:"10px", color:stock.manager.neon, letterSpacing:"0.5px" }}>
              ◆ {stock.manager.origin}
            </span>
            <div style={{ flex:1 }}><ScoreBar v={stock.mgrScore}/></div>
          </div>
        )}

        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:"4px" }}>
          {(stock.winds ?? []).length > 0 && (() => {
            const score = stock.macroScore;
            const color = score >= 3 ? "#c8a000" : score >= 1 ? "#cc5500" : score <= -3 ? "#cc1100" : score <= -1 ? "#883322" : "#6a4828";
            const arrow = score > 0 ? `▲${score}` : score < 0 ? `▼${Math.abs(score)}` : "─";
            return (
              <span style={{ fontFamily:"monospace", fontSize:"8px", color, letterSpacing:"1px" }}>
                MACRO {arrow}
              </span>
            );
          })()}
          <span style={{ fontFamily:"monospace", fontSize:"8px", color:"#ff2288", letterSpacing:"1px", marginLeft:"auto" }}>
            {open ? "▲ DISCONNECT" : "▼ JACK IN"}
          </span>
        </div>
      </div>

      {/* Expanded panel */}
      {open && stock.manager && (
        <div
          style={{ borderTop:"1px solid #ff228822", background:"#070402", padding:"12px" }}
          onClick={e => e.stopPropagation()}
        >
          <CeoProfile stock={stock}/>
          <QuoteBlock manager={stock.manager}/>
          <DualAnalysis manager={stock.manager}/>

          {/* Sin vectors */}
          <div style={{ marginBottom:"10px" }}>
            <div style={{ fontFamily:"monospace", fontSize:"8px", color:"#ff2288", letterSpacing:"2px", marginBottom:"6px" }}>// SIN_VECTORS</div>
            {stock.sins.length
              ? stock.sins.map(s => <SinWithReason key={s.sin} sin={s} ticker={stock.t}/>)
              : <span style={{ fontFamily:"monospace", fontSize:"9px", color:"#4466aa" }}>清白</span>
            }
          </div>

          {/* Macro Winds */}
          {(stock.winds ?? []).length > 0 && (
            <div style={{ marginBottom:"10px" }}>
              <div style={{ fontFamily:"monospace", fontSize:"8px", color:"#ff2288", letterSpacing:"2px", marginBottom:"6px" }}>// MACRO_WINDS</div>
              {stock.winds.map((w, i) => <MacroWind key={i} w={w}/>)}
            </div>
          )}

          {/* Virtues */}
          <div style={{ marginBottom:"8px" }}>
            <div style={{ fontFamily:"monospace", fontSize:"8px", color:"#ff2288", letterSpacing:"2px", marginBottom:"6px" }}>
              // 管理層美德 <span style={{ color:"#706050" }}>(0-100 · ★=≥80)</span>
            </div>
            {VL.map((k, i) => <VirtueRow key={k} name={k} score={stock.v[i]}/>)}
          </div>

          {stock.c20 && (
            <div style={{ background:"#0a0602", border:"1px solid #1a0800", borderRadius:"0", padding:"6px 10px", display:"flex", alignItems:"center", gap:"8px" }}>
              <span style={{ fontFamily:"monospace", fontSize:"8px", color:"#a09080" }}>20Y CAGR</span>
              <span style={{ fontFamily:"monospace", fontSize:"16px", fontWeight:"900", color: stock.c20 >= 15 ? "#c8a000" : stock.c20 >= 10 ? "#cc4400" : "#a09080" }}>
                {stock.c20}%
              </span>
              <span style={{ fontFamily:"monospace", fontSize:"8px", color:"#b0a090" }}>vs SPY 10.5%</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
