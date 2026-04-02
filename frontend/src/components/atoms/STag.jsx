const SIN_NEON = {
  "暴怒":"#ff2244","貪婪":"#ffe600","懶惰":"#4488ff","暴食":"#ff8800",
  "傲慢":"#aa44ff","色慾":"#ff44aa","嫉妒":"#44ff88",
  "貪毒":"#ffaa00","瞋毒":"#ff4444","痴毒":"#bb44ff",
};

export default function STag({ l }) {
  const c = SIN_NEON[l] || "#666";
  return (
    <span style={{
      fontSize:"10px", fontFamily:"monospace", padding:"2px 6px",
      border:`1px solid ${c}44`, color:c, background:`${c}11`,
      borderRadius:"2px", fontWeight:"bold", letterSpacing:"0.5px",
    }}>{l}</span>
  );
}
