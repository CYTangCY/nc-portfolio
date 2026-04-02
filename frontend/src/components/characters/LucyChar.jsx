// Lucy — dark bg image, mix-blend-mode:screen removes the dark background
export default function LucyChar() {
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:"4px" }}>
      <div style={{
        width: "72px",
        height: "96px",
        overflow: "hidden",
        borderRadius: "2px",
        border: "1px solid #00e5ff22",
      }}>
        <img
          src="/lucy.jpg"
          alt="Lucy"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 55%",
            imageRendering: "pixelated",
            mixBlendMode: "screen",
            display: "block",
          }}
        />
      </div>
      <span style={{ fontFamily:"monospace", fontSize:"9px", color:"#00e5ff", letterSpacing:"2px", textTransform:"uppercase" }}>LUCY</span>
      <span style={{ fontFamily:"monospace", fontSize:"7px", color:"#44aaaa", textAlign:"center", lineHeight:1.3 }}>Solo<br/>Edgerunner</span>
    </div>
  );
}
