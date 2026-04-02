import { useState } from "react";
import { usePortfolioData } from "./hooks/usePortfolioData.js";
import LucyChar          from "./components/characters/LucyChar.jsx";
import RebeccaChar       from "./components/characters/RebeccaChar.jsx";
import GloriaDavidChar   from "./components/characters/GloriaDavidChar.jsx";
import CardsView   from "./views/CardsView.jsx";
import SinsView    from "./views/SinsView.jsx";
import ReturnsView from "./views/ReturnsView.jsx";
import CryptoView       from "./views/CryptoView.jsx";
import ArchitectureView from "./views/ArchitectureView.jsx";
import AltAssetsView    from "./views/AltAssetsView.jsx";
import BacktestView     from "./views/BacktestView.jsx";

const TABS = [
  { k:"cards",  l:"▸ CORP CARDS" },
  { k:"sins",   l:"▸ SIN MATRIX" },
  { k:"returns",l:"▸ NEURAL RETURNS" },
  { k:"crypto", l:"▸ ₿ CRYPTO HEDGE" },
  { k:"alt",    l:"▸ ALT ASSETS" },
  { k:"backtest",l:"▸ CHRONO TERMINAL" },
  { k:"arch",   l:"▸ SYS ARCHITECTURE" },
];

export default function App() {
  const [tab, setTab] = useState("cards");
  const { stocks, mgmtMap, sins, returns, crypto, altAssets, loading, error } = usePortfolioData();

  return (
    <div style={{
      minHeight:"100vh", background:"#070402",
      color:"#c8b898", fontFamily:"monospace", position:"relative", overflow:"hidden",
    }}>
      {/* Scanline overlay */}
      <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:0,
        background:"repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(0,0,0,0.06) 3px,rgba(0,0,0,0.06) 4px)",
        mixBlendMode:"multiply",
      }}/>
      {/* Grid bg */}
      <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:0, opacity:.08,
        backgroundImage:"linear-gradient(#cc110011 1px,transparent 1px),linear-gradient(90deg,#cc110011 1px,transparent 1px)",
        backgroundSize:"40px 40px",
      }}/>

      {/* Header */}
      <header style={{
        borderBottom:"1px solid #1e0800", padding:"12px 20px",
        position:"sticky", top:0, background:"#070402ee",
        backdropFilter:"blur(12px)", zIndex:10,
        display:"flex", alignItems:"center", justifyContent:"space-between",
      }}>
        <div>
          <h1 style={{
            fontFamily:"monospace", fontWeight:"900", fontSize:"18px",
            letterSpacing:"4px", textTransform:"uppercase",
            color:"transparent",
            background:"linear-gradient(90deg,#cc1100,#ff4400,#c8a000)",
            backgroundClip:"text", WebkitBackgroundClip:"text",
            margin:0, lineHeight:1,
          }}>NC PORTFOLIO</h1>
          <p style={{ fontFamily:"monospace", fontSize:"8px", color:"#706050", letterSpacing:"2px", margin:"2px 0 0 0" }}>
            Q1·2026 // {stocks.length} CORPS // NON-INVESTMENT-ADVICE // STAY HYDRATED
          </p>
        </div>
        <div style={{ display:"flex", gap:"20px", alignItems:"flex-end" }}>
          <GloriaDavidChar/>
          <LucyChar/>
          <RebeccaChar/>
        </div>
      </header>

      {/* Nav */}
      <nav style={{ padding:"0 20px", borderBottom:"1px solid #1e0800", display:"flex", gap:0, background:"#070402" }}>
        {TABS.map(t => (
          <button key={t.k} onClick={() => setTab(t.k)} style={{
            fontFamily:"monospace", fontSize:"10px", letterSpacing:"2px",
            padding:"10px 16px", cursor:"pointer",
            background:"transparent", border:"none",
            borderBottom: tab===t.k ? "2px solid #ff2288" : "2px solid transparent",
            color:        tab===t.k ? "#ff2288" : "#706050",
            textShadow:   tab===t.k ? "0 0 10px #ff228888" : "none",
            transition:"all 0.15s",
          }}>{t.l}</button>
        ))}
      </nav>

      {/* Main */}
      <main style={{ padding:"20px", maxWidth:"1400px", margin:"0 auto", position:"relative", zIndex:1 }}>
        {loading && (
          <div style={{ textAlign:"center", padding:"80px", fontFamily:"monospace", color:"#cc1100", letterSpacing:"4px" }}>
            JACKING IN...
          </div>
        )}
        {error && (
          <div style={{ textAlign:"center", padding:"40px", fontFamily:"monospace", color:"#ff2244" }}>
            NETRUNNER FLATLINED: {error}
            <br/>
            <span style={{ fontSize:"10px", color:"#3a2010" }}>make sure backend is running on port 3001</span>
          </div>
        )}
        {!loading && !error && (
          <>
            {tab === "cards"   && <CardsView   stocks={stocks}/>}
            {tab === "sins"    && <SinsView    stocks={stocks} sins={sins}/>}
            {tab === "returns" && <ReturnsView returns={returns} mgmtMap={mgmtMap}/>}
            {tab === "crypto"  && <CryptoView  crypto={crypto}/>}
            {tab === "alt"     && <AltAssetsView altAssets={altAssets}/>}
            {tab === "backtest" && <BacktestView stocks={stocks}/>}
            {tab === "arch"    && <ArchitectureView/>}
          </>
        )}
      </main>

      {/* Corner neon */}
      <div style={{ position:"fixed", bottom:0, right:0, width:"300px", height:"300px", pointerEvents:"none", zIndex:0,
        background:"radial-gradient(circle at 100% 100%,#cc110011 0%,transparent 70%)" }}/>
      <div style={{ position:"fixed", top:0, left:0, width:"200px", height:"200px", pointerEvents:"none", zIndex:0,
        background:"radial-gradient(circle at 0% 0%,#c8a00008 0%,transparent 70%)" }}/>
    </div>
  );
}
