export default function ScoreBar({ v, max = 10 }) {
  const c = v >= 9 ? "#c8a000" : v >= 7 ? "#cc4400" : v >= 5 ? "#884400" : "#cc2222";
  return (
    <div style={{ display:"flex", alignItems:"center", gap:"6px" }}>
      <div style={{ flex:1, height:"4px", background:"#1a0800", borderRadius:"0", overflow:"hidden" }}>
        <div style={{ height:"100%", width:`${v * 10}%`, background:c }}/>
      </div>
      <span style={{ fontFamily:"monospace", fontSize:"11px", color:c, minWidth:"20px" }}>{v}</span>
    </div>
  );
}
