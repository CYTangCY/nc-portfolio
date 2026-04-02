export default function NeonBar({ v, max = 5, color = "#cc4400" }) {
  return (
    <div style={{ display:"flex", gap:"2px" }}>
      {Array.from({ length: max }, (_, i) => (
        <div key={i} style={{
          width:"8px", height:"8px", borderRadius:"0",
          background: i < v ? color : "#1a0800",
        }}/>
      ))}
    </div>
  );
}
