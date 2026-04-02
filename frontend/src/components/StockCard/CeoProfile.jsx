import ScoreBar from "../atoms/ScoreBar.jsx";

export default function CeoProfile({ stock }) {
  const m = stock.manager;
  if (!m) return null;
  const neon = m.neon;

  return (
    <div style={{ marginBottom:"12px" }}>
      <div style={{ fontFamily:"monospace", fontSize:"8px", color:"#ff2288", letterSpacing:"2px", marginBottom:"6px" }}>// CEO_PROFILE</div>
      <div style={{
        border:`1px solid ${neon}33`,
        background:"#0a0602",
        borderRadius:"0", padding:"8px",
        borderLeft:`2px solid ${neon}`,
      }}>
        <div style={{ fontFamily:"monospace", fontSize:"11px", fontWeight:"bold", color:"#f0e8e0", marginBottom:"2px" }}>
          {m.ceo}{" "}
          <span style={{ color:neon, fontSize:"10px" }}>◆ {m.origin}</span>
        </div>
        <div style={{ fontFamily:"monospace", fontSize:"9px", color:"#c0a888", marginBottom:"6px" }}>
          {m.bkgd?.join(" / ")}
        </div>

        {/* Judgment bar */}
        {m.judgment != null && (
          <div style={{ marginBottom:"6px" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"2px" }}>
              <span style={{ fontFamily:"monospace", fontSize:"8px", color:"#a09080", letterSpacing:"1px" }}>JUDGMENT</span>
              <span style={{ fontFamily:"monospace", fontSize:"9px", color:m.judgmentColor, fontWeight:"bold" }}>{m.judgment}</span>
            </div>
            <div style={{ height:"3px", background:"#1a0800" }}>
              <div style={{ height:"100%", width:`${m.judgment}%`, background:m.judgmentColor }}/>
            </div>
            {m.judgmentNote && (
              <div style={{ fontFamily:"monospace", fontSize:"8px", color:"#c0a888", marginTop:"3px", lineHeight:"1.4" }}>
                {m.judgmentNote}
              </div>
            )}
          </div>
        )}

        <div style={{ fontFamily:"monospace", fontSize:"9px", color:"#c8b8a8", lineHeight:"1.4", marginBottom:"4px" }}>{m.resume}</div>
        <div style={{ fontFamily:"monospace", fontSize:"9px", color:"#667733" }}>✓ {m.good}</div>
        <div style={{ fontFamily:"monospace", fontSize:"9px", color:"#cc4455", marginTop:"2px" }}>✗ {m.risk}</div>
        <div style={{ fontFamily:"monospace", fontSize:"9px", color:neon, fontStyle:"italic", marginTop:"4px", opacity:.7 }}>{m.analogy}</div>
      </div>
    </div>
  );
}
