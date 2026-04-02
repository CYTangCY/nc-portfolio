import { useRef, useEffect } from "react";

// Rebecca — yellow bg removed via Canvas pixel manipulation
export default function RebeccaChar() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = "/rebecca.png";
    img.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      // Draw at display resolution to avoid giant imageData
      const W = 80, H = 80;
      canvas.width  = W;
      canvas.height = H;

      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, W, H);

      const imageData = ctx.getImageData(0, 0, W, H);
      const d = imageData.data;

      for (let i = 0; i < d.length; i += 4) {
        const r = d[i], g = d[i + 1], b = d[i + 2];
        // Yellow-ish: high R, high G, low B
        if (r > 160 && g > 160 && b < 110) {
          // Smooth alpha falloff based on "yellowness"
          const yellowness = Math.min(r, g) - b;
          d[i + 3] = Math.max(0, 255 - Math.round(yellowness * 2.8));
        }
      }

      ctx.putImageData(imageData, 0, 0);
    };
  }, []);

  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:"4px" }}>
      <div style={{
        width: "80px",
        height: "80px",
        overflow: "hidden",
        borderRadius: "2px",
        border: "1px solid #ff44aa22",
      }}>
        <canvas
          ref={canvasRef}
          style={{ width:"80px", height:"80px", imageRendering:"pixelated", display:"block" }}
        />
      </div>
      <span style={{ fontFamily:"monospace", fontSize:"9px", color:"#ff44aa", letterSpacing:"2px", textTransform:"uppercase" }}>REBECCA</span>
      <span style={{ fontFamily:"monospace", fontSize:"7px", color:"#aa4488", textAlign:"center", lineHeight:1.3 }}>Corpo<br/>Killer</span>
    </div>
  );
}
