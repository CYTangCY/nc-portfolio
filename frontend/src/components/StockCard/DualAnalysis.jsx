import ScoreBar from "../atoms/ScoreBar.jsx";

export default function DualAnalysis({ manager }) {
  if (!manager) return null;
  return (
    <div style={{ marginBottom:"12px" }}>
      <div style={{ fontFamily:"monospace", fontSize:"8px", color:"#ff2288", letterSpacing:"2px", marginBottom:"6px" }}>// DUAL_ANALYSIS</div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"6px" }}>
        {/* Quote signal */}
        <div style={{ background:"#0a0602", border:"1px solid #ff228818", borderRadius:"0", padding:"8px" }}>
          <div style={{ fontFamily:"monospace", fontSize:"8px", color:"#ff66bb", letterSpacing:"1px", marginBottom:"4px" }}>📡 言論訊號分析</div>
          <div style={{ fontFamily:"monospace", fontSize:"9px", color:"#c8b8a8", lineHeight:"1.5" }}>{manager.quoteAnalysis}</div>
          <div style={{ fontFamily:"monospace", fontSize:"8px", color:"#aa6644", marginTop:"6px", borderTop:"1px solid #cc220011", paddingTop:"4px" }}>
            {manager.quoteVsScore}
          </div>
        </div>
        {/* Traditional score */}
        <div style={{ background:"#0a0602", border:"1px solid #99440022", borderRadius:"0", padding:"8px" }}>
          <div style={{ fontFamily:"monospace", fontSize:"8px", color:"#994400", letterSpacing:"1px", marginBottom:"4px" }}>📊 傳統評估分析</div>
          <div style={{ fontFamily:"monospace", fontSize:"9px", color:"#c8b8a8", marginBottom:"4px" }}>{manager.whyScore}</div>
          <div style={{ fontFamily:"monospace", fontSize:"8px", color:"#a09080", display:"flex", alignItems:"center", gap:"4px" }}>
            <span>管理</span><ScoreBar v={manager.score}/>
          </div>
          <div style={{ marginTop:"6px", borderTop:"1px solid #99440011", paddingTop:"4px" }}>
            <div style={{ fontFamily:"monospace", fontSize:"8px", color:"#c8a000", marginBottom:"2px" }}>✦ 氣運：{manager.luck}/10</div>
            <div style={{ fontFamily:"monospace", fontSize:"9px", color:"#c8b8a8" }}>{manager.whyLuck}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
