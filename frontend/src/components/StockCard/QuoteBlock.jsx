export default function QuoteBlock({ manager }) {
  if (!manager) return null;
  return (
    <div style={{ marginBottom:"12px" }}>
      <div style={{ fontFamily:"monospace", fontSize:"8px", color:"#ff2288", letterSpacing:"2px", marginBottom:"6px" }}>// CEO_TRANSMISSION</div>
      <div style={{
        background:"#0e0602",
        border:"1px solid #ff228822",
        borderRadius:"0", padding:"10px",
        borderLeft:"2px solid #ff2288",
      }}>
        <div style={{ fontFamily:"monospace", fontSize:"10px", color:"#e8d8c8", fontStyle:"italic", lineHeight:"1.5", marginBottom:"6px" }}>
          "{manager.quote}"
        </div>
        <span style={{
          fontFamily:"monospace", fontSize:"8px", color:"#c0a888",
          letterSpacing:"1px", background:"#0e0602", padding:"2px 6px", borderRadius:"0",
          border:"1px solid #ff228833",
        }}>
          {manager.quoteType}
        </span>
      </div>
    </div>
  );
}
