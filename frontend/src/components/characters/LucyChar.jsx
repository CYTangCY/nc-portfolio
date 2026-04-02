export default function LucyChar() {
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:"4px" }}>
      <div style={{
        width:"72px", height:"96px", border:"1px solid #00e5ff22",
        background:"#050e10", display:"flex", alignItems:"center", justifyContent:"center",
        flexDirection:"column", gap:"2px",
      }}>
        <div style={{ fontFamily:"monospace", fontSize:"22px", lineHeight:1 }}>◈</div>
        <div style={{ fontFamily:"monospace", fontSize:"8px", color:"#00e5ff44", letterSpacing:"1px" }}>
          {["·▪·","▌█▐","·▪·"].map((r,i) => <div key={i}>{r}</div>)}
        </div>
      </div>
      <span style={{ fontFamily:"monospace", fontSize:"9px", color:"#00e5ff", letterSpacing:"2px", textTransform:"uppercase" }}>LUCY</span>
      <span style={{ fontFamily:"monospace", fontSize:"7px", color:"#44aaaa", textAlign:"center", lineHeight:1.3 }}>Solo<br/>Edgerunner</span>
    </div>
  );
}
