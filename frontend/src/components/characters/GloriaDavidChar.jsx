export default function GloriaDavidChar() {
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:"4px" }}>
      <div style={{
        width:"100px", height:"110px", border:"1px solid #c8a00033",
        background:"#0a0800", display:"flex", alignItems:"center", justifyContent:"center",
        flexDirection:"column", gap:"3px",
      }}>
        <div style={{ fontFamily:"monospace", fontSize:"18px", lineHeight:1, color:"#c8a000" }}>◈◈</div>
        <div style={{ fontFamily:"monospace", fontSize:"8px", color:"#c8a00044", letterSpacing:"1px", textAlign:"center" }}>
          {["▌█ █▐","▐▄▌▄▌","·▪·▪·"].map((r,i) => <div key={i}>{r}</div>)}
        </div>
      </div>
      <span style={{ fontFamily:"monospace", fontSize:"9px", color:"#c8a000", letterSpacing:"2px", textTransform:"uppercase" }}>GLORIA & DAVID</span>
      <span style={{ fontFamily:"monospace", fontSize:"7px", color:"#8a7040", textAlign:"center", lineHeight:1.3 }}>Trauma Team<br/>Edgerunner</span>
    </div>
  );
}
