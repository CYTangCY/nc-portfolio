import { useState } from "react";
import { T } from "../theme.js";

const TYPES = ["貴金屬", "不動產", "大宗商品", "債券"];

function Bar({ v, max = 10, color, width = 120 }) {
  const pct = Math.max(0, Math.min(1, v / max));
  return (
    <div style={{ display:"flex", alignItems:"center", gap:"6px" }}>
      <div style={{ width, height:"6px", background:T.bgInner, border:`1px solid ${T.border}`, position:"relative" }}>
        <div style={{ position:"absolute", left:0, top:0, height:"100%", width:`${pct*100}%`, background:color }}/>
      </div>
      <span style={{ fontFamily:"monospace", fontSize:"9px", color:T.textSub, minWidth:"24px" }}>
        {v}
      </span>
    </div>
  );
}

function CorrBar({ v, width = 120 }) {
  // sp500Corr: range roughly -0.3 to 0.7. Negative = good (green/gold), positive = bad (red)
  const isNeg = v < 0;
  const color = isNeg ? "#c8a000" : v > 0.4 ? "#cc1100" : "#884400";
  const absV = Math.abs(v);
  const pct = Math.min(1, absV / 0.7);
  return (
    <div style={{ display:"flex", alignItems:"center", gap:"6px" }}>
      <div style={{ width, height:"6px", background:T.bgInner, border:`1px solid ${T.border}`, position:"relative" }}>
        <div style={{ position:"absolute", left:0, top:0, height:"100%", width:`${pct*100}%`, background:color }}/>
      </div>
      <span style={{ fontFamily:"monospace", fontSize:"9px", color: isNeg ? "#c8a000" : T.textSub, minWidth:"36px" }}>
        {isNeg ? "▼" : "▲"}{Math.abs(v).toFixed(2)}
      </span>
    </div>
  );
}

function AssetCard({ asset }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{
      background: T.bgCard,
      border: `1px solid ${asset.hedgeColor}33`,
      borderTop: `2px solid ${asset.hedgeColor}`,
      cursor: "pointer",
    }}
      onClick={() => setOpen(o => !o)}
    >
      {/* Header — always visible */}
      <div style={{ padding:"12px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
          <div>
            <div style={{ display:"flex", alignItems:"baseline", gap:"8px" }}>
              <span style={{ fontFamily:"monospace", fontWeight:"900", fontSize:"16px", color: T.textPri, letterSpacing:"1px" }}>
                {asset.t}
              </span>
              <span style={{
                fontFamily:"monospace", fontSize:"8px", padding:"1px 5px",
                border:`1px solid ${asset.typeColor}55`, color: asset.typeColor,
                background:`${asset.typeColor}11`,
              }}>{asset.type}</span>
            </div>
            <div style={{ fontFamily:"monospace", fontSize:"9px", color:"#b0a090", marginTop:"2px" }}>
              {asset.n}
            </div>
          </div>
          <div style={{ textAlign:"right" }}>
            <div style={{ fontFamily:"monospace", fontWeight:"900", fontSize:"28px", color: asset.hedgeColor, lineHeight:1 }}>
              {asset.hedgeRating}
            </div>
            <div style={{ fontFamily:"monospace", fontSize:"8px", color: T.textSub, letterSpacing:"1px" }}>HEDGE</div>
          </div>
        </div>
        {/* Quick preview */}
        <div style={{ display:"flex", gap:"12px", marginTop:"6px" }}>
          {asset.yieldPct > 0 && (
            <span style={{ fontFamily:"monospace", fontSize:"9px", color:"#c8a000" }}>殖利率 {asset.yieldPct}%</span>
          )}
          <span style={{ fontFamily:"monospace", fontSize:"9px", color: T.textSub }}>S&P {asset.sp500Corr >= 0 ? "+" : ""}{asset.sp500Corr}</span>
          <span style={{ fontFamily:"monospace", fontSize:"8px", color:"#ff2288", marginLeft:"auto" }}>
            {open ? "▲" : "▼"} DETAIL
          </span>
        </div>
      </div>

      {/* Expanded details */}
      {open && (
        <div style={{ borderTop:`1px solid ${T.border}`, background: T.bgInner, padding:"12px" }}
          onClick={e => e.stopPropagation()}
        >
          {/* Metrics grid */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"8px", marginBottom:"10px" }}>
            <div>
              <div style={{ fontFamily:"monospace", fontSize:"8px", color: T.textDim, marginBottom:"3px", letterSpacing:"1px" }}>避險評級 /10</div>
              <Bar v={asset.hedgeRating} max={10} color={asset.hedgeColor}/>
            </div>
            <div>
              <div style={{ fontFamily:"monospace", fontSize:"8px", color: T.textDim, marginBottom:"3px", letterSpacing:"1px" }}>通膨對沖 /10</div>
              <Bar v={asset.inflationHedge} max={10} color="#c87000"/>
            </div>
            <div>
              <div style={{ fontFamily:"monospace", fontSize:"8px", color: T.textDim, marginBottom:"3px", letterSpacing:"1px" }}>S&amp;P500 相關性</div>
              <CorrBar v={asset.sp500Corr}/>
            </div>
            <div>
              <div style={{ fontFamily:"monospace", fontSize:"8px", color: T.textDim, marginBottom:"3px", letterSpacing:"1px" }}>波動性</div>
              <div style={{ display:"flex", gap:"6px", alignItems:"center" }}>
                <Bar v={asset.volatility} max={5} color="#994400" width={80}/>
                <span style={{ fontFamily:"monospace", fontSize:"8px", color: T.textSub }}>{asset.volatilityLabel}</span>
              </div>
            </div>
          </div>

          {/* Yield + expense */}
          <div style={{ display:"flex", gap:"16px", marginBottom:"8px" }}>
            <div style={{ fontFamily:"monospace", fontSize:"10px" }}>
              <span style={{ color: T.textSub }}>殖利率 </span>
              <span style={{ color: asset.yieldPct > 0 ? "#c8a000" : T.textDim, fontWeight:"bold" }}>
                {asset.yieldPct > 0 ? `${asset.yieldPct}%` : "—"}
              </span>
            </div>
            <div style={{ fontFamily:"monospace", fontSize:"10px" }}>
              <span style={{ color: T.textSub }}>費用率 </span>
              <span style={{ color: asset.expenseRatio > 0 ? "#994400" : "#444" }}>
                {asset.expenseRatio > 0 ? `${asset.expenseRatio}%` : "免費"}
              </span>
            </div>
          </div>

          <div style={{ fontFamily:"monospace", fontSize:"9px", color: T.textSub, lineHeight:"1.5", marginBottom:"6px" }}>
            {asset.desc}
          </div>
          <div style={{ background:"#050200", border:`1px solid ${T.border}`, padding:"6px 8px", marginBottom:"6px" }}>
            <span style={{ fontFamily:"monospace", fontSize:"8px", color:"#cc1100" }}>⚠ RISK  </span>
            <span style={{ fontFamily:"monospace", fontSize:"8px", color:"#c0a888" }}>{asset.risk}</span>
          </div>
          <div style={{ background:`${asset.hedgeColor}0d`, border:`1px solid ${asset.hedgeColor}33`, padding:"6px 8px" }}>
            <span style={{ fontFamily:"monospace", fontSize:"8px", color: asset.hedgeColor }}>▸ </span>
            <span style={{ fontFamily:"monospace", fontSize:"8px", color: T.textPri }}>{asset.verdict}</span>
          </div>
        </div>
      )}
    </div>
  );
}

function ComparisonChart({ altAssets }) {
  const sorted = [...altAssets].sort((a, b) => b.hedgeRating - a.hedgeRating);
  const maxV = 10;
  return (
    <div style={{ background: T.bgCard, border:`1px solid ${T.border}`, padding:"14px", marginBottom:"20px" }}>
      <div style={{ fontFamily:"monospace", fontSize:"9px", color: T.rust, letterSpacing:"3px", marginBottom:"12px", fontWeight:"bold" }}>
        // HEDGE_COMPARISON · 避險評級 vs 通膨對沖
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:"6px" }}>
        {sorted.map(a => (
          <div key={a.t} style={{ display:"flex", alignItems:"center", gap:"8px" }}>
            <span style={{ fontFamily:"monospace", fontSize:"9px", color: T.textPri, width:"44px", textAlign:"right" }}>{a.t}</span>
            <div style={{ display:"flex", gap:"3px", flex:1, alignItems:"center" }}>
              {/* Hedge bar */}
              <div style={{ height:"10px", width:`${(a.hedgeRating/maxV)*160}px`, background: a.hedgeColor, minWidth:"4px" }}/>
              {/* Inflation bar */}
              <div style={{ height:"10px", width:`${(a.inflationHedge/maxV)*120}px`, background:"#c8700066", minWidth:"2px" }}/>
            </div>
            <span style={{ fontFamily:"monospace", fontSize:"8px", color: a.hedgeColor, width:"16px" }}>{a.hedgeRating}</span>
            <span style={{
              fontFamily:"monospace", fontSize:"8px", padding:"1px 4px",
              border:`1px solid ${a.typeColor}44`, color: a.typeColor, background:`${a.typeColor}11`,
            }}>{a.type}</span>
          </div>
        ))}
      </div>
      <div style={{ display:"flex", gap:"16px", marginTop:"10px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:"4px" }}>
          <div style={{ width:"16px", height:"8px", background:"#c8a000" }}/>
          <span style={{ fontFamily:"monospace", fontSize:"8px", color: T.textSub }}>避險評級</span>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:"4px" }}>
          <div style={{ width:"16px", height:"8px", background:"#c8700066" }}/>
          <span style={{ fontFamily:"monospace", fontSize:"8px", color: T.textSub }}>通膨對沖</span>
        </div>
      </div>
    </div>
  );
}

export default function AltAssetsView({ altAssets = [] }) {
  return (
    <div style={{ fontFamily:"monospace", color: T.textPri }}>
      {/* Header */}
      <div style={{ marginBottom:"16px" }}>
        <div style={{ fontSize:"8px", color: T.rust, letterSpacing:"4px", marginBottom:"4px" }}>
          // ALT_ASSETS · 另類資產 & 避險工具
        </div>
        <p style={{ fontSize:"10px", color: T.textSub, margin:0 }}>
          黃金、REITs、大宗商品、抗通膨債券 — 在股票組合之外的防禦性配置
        </p>
      </div>

      {/* Comparison chart */}
      <ComparisonChart altAssets={altAssets}/>

      {/* Assets grouped by type */}
      {TYPES.map(type => {
        const group = altAssets.filter(a => a.type === type);
        if (!group.length) return null;
        const typeColor = group[0].typeColor;
        return (
          <div key={type} style={{ marginBottom:"24px" }}>
            <div style={{
              fontFamily:"monospace", fontSize:"9px", letterSpacing:"3px",
              color: typeColor, marginBottom:"10px", fontWeight:"bold",
              borderBottom:`1px solid ${typeColor}33`, paddingBottom:"6px",
            }}>
              // {type.toUpperCase()} ({group.length})
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(320px,1fr))", gap:"12px" }}>
              {group.map(a => <AssetCard key={a.t} asset={a}/>)}
            </div>
          </div>
        );
      })}

      {/* Footer note */}
      <div style={{ fontFamily:"monospace", fontSize:"8px", color: T.textDim, textAlign:"center", paddingTop:"16px", borderTop:`1px solid ${T.border}` }}>
        NON-INVESTMENT-ADVICE // 避險評級為相對排名，不代表絕對安全 // 費用率數據可能隨時間變動
      </div>
    </div>
  );
}
