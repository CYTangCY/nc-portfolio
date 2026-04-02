import { useState } from "react";
import StockCard from "../components/StockCard/StockCard.jsx";

export default function CardsView({ stocks }) {
  const [cat,    setCat]    = useState("ALL");
  const [sortBy, setSortBy] = useState("luck");

  const getSortVal = stock => {
    if (sortBy === "luck")    return stock.luck;
    if (sortBy === "score")   return stock.mgrScore;
    if (sortBy === "overlap") return stock.sinCount;
    return 0;
  };

  const data = stocks
    .filter(s => cat === "ALL" || s.cat === cat)
    .sort((a, b) => getSortVal(b) - getSortVal(a));

  const btnBase = { fontFamily:"monospace", fontSize:"10px", padding:"4px 12px", borderRadius:"0", cursor:"pointer", letterSpacing:"1px" };
  const sortBase = { fontFamily:"monospace", fontSize:"9px", padding:"3px 8px", borderRadius:"0", cursor:"pointer", letterSpacing:"1px" };

  return (
    <div>
      <div style={{ display:"flex", gap:"8px", marginBottom:"16px", flexWrap:"wrap", alignItems:"center" }}>
        {[["ALL","全部"],["🛡️","護城河"],["🚀","高成長"]].map(([k,l]) => (
          <button key={k} onClick={() => setCat(k)} style={{
            ...btnBase,
            background: cat===k ? "#cc110022" : "#0e0805",
            border:     cat===k ? "1px solid #cc1100" : "1px solid #1a0800",
            color:      cat===k ? "#cc3300" : "#b0a090",
            boxShadow:  "none",
          }}>{l}</button>
        ))}
        <div style={{ marginLeft:"auto", display:"flex", gap:"4px" }}>
          {[["luck","✦氣運"],["score","管理"],["overlap","重疊"]].map(([k,l]) => (
            <button key={k} onClick={() => setSortBy(k)} style={{
              ...sortBase,
              background: sortBy===k ? "#99440022" : "#0e0805",
              border:     sortBy===k ? "1px solid #994400" : "1px solid #1a0800",
              color:      sortBy===k ? "#c87000" : "#b0a090",
            }}>↓{l}</button>
          ))}
        </div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"8px" }}>
        {data.map(s => <StockCard key={s.t} stock={s}/>)}
      </div>
    </div>
  );
}
