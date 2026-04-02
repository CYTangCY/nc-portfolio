export default function GloriaDavidChar() {
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:"4px" }}>
      <div style={{
        width: "100px",
        height: "110px",
        overflow: "hidden",
        borderRadius: "2px",
        border: "1px solid #c8a00033",
      }}>
        <img
          src="/Gloria&David.jpg"
          alt="Gloria & David"
          style={{ width:"100px", height:"110px", objectFit:"contain", display:"block" }}
        />
      </div>
      <span style={{ fontFamily:"monospace", fontSize:"9px", color:"#c8a000", letterSpacing:"2px", textTransform:"uppercase" }}>GLORIA & DAVID</span>
      <span style={{ fontFamily:"monospace", fontSize:"7px", color:"#8a7040", textAlign:"center", lineHeight:1.3 }}>Trauma Team<br/>Edgerunner</span>
    </div>
  );
}
