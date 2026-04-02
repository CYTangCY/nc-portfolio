import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine, CartesianGrid } from "recharts";

function MetricRow({ label, value, color = "#cc4400", max = 10 }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:"8px", marginBottom:"4px" }}>
      <span style={{ fontFamily:"monospace", fontSize:"8px", color:"#a09080", width:"64px", flexShrink:0 }}>{label}</span>
      <div style={{ flex:1, height:"4px", background:"#180800", borderRadius:"0", overflow:"hidden" }}>
        <div style={{ height:"100%", width:`${(value/max)*100}%`, background:color }}/>
      </div>
      <span style={{ fontFamily:"monospace", fontSize:"10px", color, minWidth:"24px", textAlign:"right" }}>{value}</span>
    </div>
  );
}

function CryptoCard({ asset }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{
      background:"#0e0805",
      border:`1px solid ${asset.hedgeColor}33`,
      borderRadius:"0",
      overflow:"hidden",
      cursor:"pointer",
    }}
      onClick={() => setOpen(o => !o)}
    >
      <div style={{ height:"2px", background:`linear-gradient(90deg, transparent, ${asset.hedgeColor}, transparent)` }}/>
      <div style={{ padding:"12px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
          <div>
            <div style={{ fontFamily:"monospace", fontWeight:"900", fontSize:"18px", color:"#f0e8e0", letterSpacing:"2px" }}>
              {asset.t}
            </div>
            <div style={{ fontFamily:"monospace", fontSize:"9px", color:"#b0a090" }}>{asset.n}</div>
          </div>
          <div style={{ textAlign:"right" }}>
            <div style={{ fontFamily:"monospace", fontWeight:"900", fontSize:"28px", color:asset.hedgeColor, lineHeight:1 }}>
              {asset.hedgeRating}
            </div>
            <div style={{ fontFamily:"monospace", fontSize:"8px", color:"#a09080" }}>對沖評級</div>
          </div>
        </div>

        <div style={{ display:"flex", gap:"12px", marginTop:"6px" }}>
          <span style={{ fontFamily:"monospace", fontSize:"9px", color:asset.corrColor }}>
            S&P {asset.sp500Corr >= 0 ? "+" : ""}{asset.sp500Corr}
          </span>
          <span style={{ fontFamily:"monospace", fontSize:"9px", color:"#cc2200" }}>
            波動{asset.volatility}/5
          </span>
          <span style={{ fontFamily:"monospace", fontSize:"8px", color:"#ff2288", marginLeft:"auto" }}>
            {open ? "▲" : "▼"} DETAIL
          </span>
        </div>
      </div>

      {open && (
        <div style={{ borderTop:"1px solid #ff228822", background:"#070402", padding:"12px" }}
          onClick={e => e.stopPropagation()}
        >
          <div style={{ fontFamily:"monospace", fontSize:"8px", color:"#c0a888", marginBottom:"4px" }}>
            {asset.consensus} · {asset.supply}
          </div>
          <div style={{ marginBottom:"10px" }}>
            <MetricRow label="對沖效力" value={asset.hedgeRating}    color={asset.hedgeColor}/>
            <MetricRow label="通膨對沖" value={asset.inflationHedge} color="#c87000"/>
            <MetricRow label="抗審查性" value={asset.censorResist}   color="#994400"/>
            <MetricRow label="波動程度" value={asset.volatility}     color="#cc2200" max={5}/>
          </div>
          <div style={{
            background:"#0a0602", border:"1px solid #1a0800",
            padding:"6px 8px", marginBottom:"8px",
            display:"flex", justifyContent:"space-between", alignItems:"center",
          }}>
            <span style={{ fontFamily:"monospace", fontSize:"8px", color:"#a09080" }}>S&P500 相關係數</span>
            <span style={{ fontFamily:"monospace", fontSize:"11px", fontWeight:"bold", color:asset.corrColor }}>
              {asset.sp500Corr >= 0 ? "+" : ""}{asset.sp500Corr} &nbsp;{asset.corrLabel}
            </span>
          </div>
          <div style={{ fontFamily:"monospace", fontSize:"9px", color:"#c8b8a8", lineHeight:"1.5", marginBottom:"8px" }}>
            {asset.desc}
          </div>
          <div style={{ fontFamily:"monospace", fontSize:"9px", color:"#cc4455", marginBottom:"8px" }}>
            ✗ {asset.risk}
          </div>
          <div style={{
            background:`${asset.verdictColor}11`, border:`1px solid ${asset.verdictColor}33`,
            padding:"6px 10px",
            fontFamily:"monospace", fontSize:"10px", fontWeight:"bold",
            color:asset.verdictColor,
          }}>
            ▸ {asset.verdict}
          </div>
        </div>
      )}
    </div>
  );
}

const CustomTip = ({ active, payload, label }) => {
  if (!active || !payload?.[0]) return null;
  return (
    <div style={{ background:"#0e0805", border:"1px solid #ff228833", borderRadius:"0", padding:"8px 12px", fontFamily:"monospace" }}>
      <div style={{ fontWeight:"bold", color:"#f0e8e0" }}>{label}</div>
      <div style={{ color:"#cc4400", fontSize:"11px" }}>對沖評級: {payload[0].value}/10</div>
    </div>
  );
};

export default function CryptoView({ crypto }) {
  const sorted = [...crypto].sort((a, b) => b.hedgeRating - a.hedgeRating);

  return (
    <div>
      <div style={{ marginBottom:"16px" }}>
        <div style={{ fontFamily:"monospace", fontSize:"8px", color:"#ff2288", letterSpacing:"4px", marginBottom:"4px" }}>
          // 數位資產對沖評級
        </div>
        <p style={{ fontFamily:"monospace", fontSize:"10px", color:"#b0a090", margin:0 }}>
          評估各數位資產作為傳統股票組合對沖工具的有效性 · 越低S&P相關性越好 · 非投資建議
        </p>
      </div>

      <div style={{ background:"#070402", border:"1px solid #1a0800", borderRadius:"0", padding:"16px", marginBottom:"20px" }}>
        <div style={{ fontFamily:"monospace", fontSize:"8px", color:"#ff2288", letterSpacing:"2px", marginBottom:"12px" }}>
          // HEDGE_RATING_COMPARISON
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={sorted} margin={{ top:5, right:10, left:-20, bottom:5 }}>
            <CartesianGrid strokeDasharray="2 4" stroke="#1a0800" vertical={false}/>
            <XAxis dataKey="t" tick={{ fill:"#a09080", fontSize:10, fontFamily:"monospace" }}/>
            <YAxis domain={[0,10]} tick={{ fill:"#a09080", fontSize:10, fontFamily:"monospace" }}/>
            <Tooltip content={<CustomTip/>}/>
            <ReferenceLine y={5} stroke="#cc226677" strokeDasharray="4 2"
              label={{ value:"中性線", fill:"#cc4466", fontSize:9, fontFamily:"monospace" }}/>
            <Bar dataKey="hedgeRating" radius={[0,0,0,0]}
              fill="#cc110044" stroke="#cc110088" strokeWidth={1}
              label={{ position:"top", fill:"#c8b8a8", fontSize:9, fontFamily:"monospace" }}/>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))", gap:"8px" }}>
        {sorted.map(a => <CryptoCard key={a.t} asset={a}/>)}
      </div>
    </div>
  );
}
