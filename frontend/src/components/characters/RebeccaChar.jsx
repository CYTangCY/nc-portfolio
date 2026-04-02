export default function RebeccaChar() {
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:"4px" }}>
      <div style={{
        width:"80px", height:"80px", border:"1px solid #ff44aa22",
        background:"#100508", display:"flex", alignItems:"center", justifyContent:"center",
        flexDirection:"column", gap:"2px",
      }}>
        <div style={{ fontFamily:"monospace", fontSize:"20px", lineHeight:1 }}>◆</div>
        <div style={{ fontFamily:"monospace", fontSize:"8px", color:"#ff44aa44", letterSpacing:"1px" }}>
          {["▸█◂","▐▄▌"].map((r,i) => <div key={i}>{r}</div>)}
        </div>
      </div>
      <span style={{ fontFamily:"monospace", fontSize:"9px", color:"#ff44aa", letterSpacing:"2px", textTransform:"uppercase" }}>REBECCA</span>
      <span style={{ fontFamily:"monospace", fontSize:"7px", color:"#aa4488", textAlign:"center", lineHeight:1.3 }}>Corpo<br/>Killer</span>
    </div>
  );
}
