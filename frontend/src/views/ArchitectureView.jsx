// ArchitectureView.jsx
// 每次系統更新時同步更新此檔案
// 最後更新：2026-Q1

const C = {
  border:  "#1c1830",
  cyan:    "#00e5ff",
  purple:  "#aa44ff",
  green:   "#44ff88",
  yellow:  "#ffe600",
  orange:  "#ff8800",
  red:     "#ff2244",
  dim:     "#334455",
  dimmer:  "#1c2233",
  bg:      "#080810",
  card:    "#0c0a18",
  text:    "#c0c8e0",
  sub:     "#556688",
};

function Block({ title, color = C.cyan, children, style = {} }) {
  return (
    <div style={{
      border: `1px solid ${color}44`,
      borderTop: `2px solid ${color}`,
      borderRadius: "6px",
      background: C.card,
      padding: "12px",
      ...style,
    }}>
      <div style={{ fontFamily:"monospace", fontSize:"9px", color, letterSpacing:"3px", marginBottom:"8px", fontWeight:"bold" }}>
        {title}
      </div>
      {children}
    </div>
  );
}

function FileRow({ icon = "├", name, desc, color = C.dim }) {
  return (
    <div style={{ fontFamily:"monospace", fontSize:"9px", marginBottom:"2px" }}>
      <span style={{ color: C.dimmer }}>{icon} </span>
      <span style={{ color }}>{name}</span>
      {desc && <span style={{ color:"#334455" }}> — {desc}</span>}
    </div>
  );
}

function Arrow({ label, color = C.cyan, vertical = false }) {
  return (
    <div style={{
      display:"flex", alignItems:"center", justifyContent:"center",
      flexDirection: vertical ? "column" : "row",
      gap:"4px", padding: vertical ? "8px 0" : "0 8px",
    }}>
      <div style={{
        background: `linear-gradient(${vertical?"180deg":"90deg"}, transparent, ${color}44, transparent)`,
        width: vertical ? "1px" : "100%",
        height: vertical ? "100%" : "1px",
        minWidth: vertical ? undefined : "40px",
        minHeight: vertical ? "40px" : undefined,
      }}/>
      <span style={{ fontFamily:"monospace", fontSize:"9px", color, letterSpacing:"1px", flexShrink:0 }}>
        {vertical ? "▼" : "▶"} {label}
      </span>
    </div>
  );
}

function LayerLabel({ label, color = C.dim }) {
  return (
    <div style={{
      writingMode: "vertical-rl", textOrientation: "mixed",
      fontFamily:"monospace", fontSize:"9px", color, letterSpacing:"3px",
      padding:"8px 4px", opacity:0.6,
    }}>{label}</div>
  );
}

function Tag({ text, color }) {
  return (
    <span style={{
      fontFamily:"monospace", fontSize:"8px", padding:"1px 6px",
      border:`1px solid ${color}44`, color, background:`${color}11`,
      borderRadius:"2px", marginRight:"4px",
    }}>{text}</span>
  );
}

export default function ArchitectureView() {
  return (
    <div style={{ fontFamily:"monospace", color: C.text }}>

      {/* Header */}
      <div style={{ marginBottom:"20px" }}>
        <div style={{ fontSize:"8px", color: C.purple, letterSpacing:"4px", marginBottom:"4px" }}>
          // SYSTEM_ARCHITECTURE · 最後更新 2026-Q1
        </div>
        <p style={{ fontSize:"10px", color: C.sub, margin:0 }}>
          三層架構：Firebase Firestore → Express Backend → React Frontend
        </p>
      </div>

      {/* Main diagram: 3 columns */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr auto 1fr auto 1fr", gap:"0", alignItems:"start", marginBottom:"24px" }}>

        {/* ── Layer 1: Database ── */}
        <Block title="// DATABASE · Firebase Firestore" color={C.orange}>
          <div style={{ fontSize:"9px", color: C.sub, marginBottom:"8px" }}>
            <Tag text="GCP" color={C.orange}/>
            <Tag text="NoSQL" color={C.orange}/>
            <Tag text="可選" color={C.dim}/>
          </div>
          <div style={{ fontSize:"9px", color: C.dim, marginBottom:"6px" }}>Collections：</div>
          {[
            ["stocks",    "42支股票完整資料 + intro"],
            ["mgmt",      "CEO檔案 + 言論分析"],
            ["sins",      "罪/毒分類 + 公司原因"],
            ["returns",   "20Y/10Y/5Y CAGR"],
            ["crypto",    "6大加密資產對沖評級"],
            ["altAssets", "8大另類/避險資產評級"],
          ].map(([col, desc]) => (
            <FileRow key={col} icon="◈" name={col} desc={desc} color={C.yellow}/>
          ))}
          <div style={{ marginTop:"8px", padding:"6px", background:"#1a1200", borderRadius:"3px", border:"1px solid #ff880022", fontSize:"8px", color:C.dim }}>
            未設定憑證時自動 fallback 到本地 data/*.js
          </div>
          <div style={{ marginTop:"6px", fontSize:"8px", color:"#334444" }}>
            📄 firebase-service-account.json<br/>
            ⚙️  node scripts/seed.js (一次性 seed)
          </div>
        </Block>

        {/* Arrow DB → Backend */}
        <div style={{ display:"flex", flexDirection:"column", justifyContent:"center", padding:"0 8px", minHeight:"200px" }}>
          <Arrow label="admin SDK" color={C.orange} vertical/>
          <div style={{ fontSize:"8px", color:"#332211", textAlign:"center", marginTop:"4px" }}>
            firebase-admin
          </div>
        </div>

        {/* ── Layer 2: Backend ── */}
        <Block title="// BACKEND · Express :3001" color={C.yellow}>
          <div style={{ fontSize:"9px", color: C.sub, marginBottom:"8px" }}>
            <Tag text="Node.js" color={C.yellow}/>
            <Tag text="ESM" color={C.yellow}/>
            <Tag text="node --watch" color={C.dim}/>
          </div>

          <FileRow icon="▸" name="server.js" desc="Express init + Firebase init" color={C.yellow}/>
          <div style={{ marginLeft:"8px", marginBottom:"6px" }}>
            <FileRow name="lib/firebase.js" desc="Admin SDK 初始化" color={C.dim}/>
            <FileRow name="lib/db.js" desc="DataStore — Firestore/local fallback" color={C.dim}/>
          </div>

          <FileRow icon="▸" name="routes/index.js" desc="API 路由" color={C.yellow}/>
          <div style={{ marginLeft:"8px", marginBottom:"6px", fontSize:"8px", color:"#445566" }}>
            GET /api/stocks &nbsp; /api/mgmt &nbsp; /api/sins<br/>
            GET /api/returns &nbsp; /api/crypto &nbsp; /api/altAssets
          </div>

          <FileRow icon="▸" name="data/" desc="本地備份資料" color={C.yellow}/>
          <div style={{ marginLeft:"8px" }}>
            {["stocks.js","mgmt.js","sins.js","returns.js","crypto.js","altAssets.js"].map(f => (
              <FileRow key={f} icon="·" name={f} color={C.dim}/>
            ))}
          </div>

          <div style={{ marginTop:"8px", padding:"6px", background:"#1a1800", borderRadius:"3px", border:"1px solid #ffe60022", fontSize:"8px", color:C.dim }}>
            scripts/seed.js — 一次性寫入 Firestore
          </div>
        </Block>

        {/* Arrow Backend → Frontend */}
        <div style={{ display:"flex", flexDirection:"column", justifyContent:"center", padding:"0 8px", minHeight:"200px" }}>
          <Arrow label="HTTP/JSON" color={C.cyan} vertical/>
          <div style={{ fontSize:"8px", color:"#113333", textAlign:"center", marginTop:"4px" }}>
            Vite proxy
          </div>
        </div>

        {/* ── Layer 3: Frontend ── */}
        <Block title="// FRONTEND · Vite + React :5173" color={C.cyan}>
          <div style={{ fontSize:"9px", color: C.sub, marginBottom:"8px" }}>
            <Tag text="React 18" color={C.cyan}/>
            <Tag text="Recharts" color={C.cyan}/>
            <Tag text="ESM" color={C.dim}/>
          </div>

          <FileRow icon="▸" name="api/ApiClient.js" desc="所有 fetch 集中管理" color={C.cyan}/>
          <FileRow icon="▸" name="hooks/usePortfolioData.js" desc="並行取得全部資料" color={C.cyan}/>

          <div style={{ margin:"6px 0 4px", fontSize:"8px", color:C.dim }}>models/ (OOP)：</div>
          <div style={{ marginLeft:"8px", marginBottom:"6px" }}>
            <FileRow name="Stock.js"   desc="sins/macro/computed colors" color={C.green}/>
            <FileRow name="Manager.js" desc="originColor, judgmentColor" color={C.green}/>
            <FileRow name="Sin.js"     desc="reasonFor(ticker)" color={C.green}/>
            <FileRow name="Crypto.js"  desc="hedgeColor, corrLabel" color={C.green}/>
          </div>

          <div style={{ fontSize:"8px", color:C.dim, marginBottom:"4px" }}>views/ (4 tabs)：</div>
          <div style={{ marginLeft:"8px", marginBottom:"6px" }}>
            <FileRow name="BacktestView"      desc="CHRONO TERMINAL 回測/預測引擎" color={C.purple}/>
            <FileRow name="CardsView"        desc="股票卡片 + 排序篩選" color={C.purple}/>
            <FileRow name="SinsView"         desc="罪矩陣 + 排行榜" color={C.purple}/>
            <FileRow name="ReturnsView"      desc="歷史回報長條圖" color={C.purple}/>
            <FileRow name="CryptoView"       desc="加密對沖評級" color={C.purple}/>
            <FileRow name="ArchitectureView" desc="系統架構圖(此頁)" color={C.purple}/>
          </div>

          <div style={{ fontSize:"8px", color:C.dim, marginBottom:"4px" }}>components/：</div>
          <div style={{ marginLeft:"8px" }}>
            <FileRow name="StockCard/"     desc="CeoProfile, QuoteBlock, DualAnalysis" color={C.dim}/>
            <FileRow name="atoms/"         desc="NeonBar, ScoreBar, STag" color={C.dim}/>
            <FileRow name="characters/"    desc="LucyChar, RebeccaChar" color={C.dim}/>
          </div>
        </Block>
      </div>

      {/* Data flow detail */}
      <Block title="// DATA_FLOW · 請求生命週期" color={C.green} style={{ marginBottom:"16px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:"6px" }}>
          {[
            { step:"1", label:"App mount", desc:"usePortfolioData()", color:C.cyan },
            { step:"2", label:"並行 fetch",  desc:"6 個 API 同時請求", color:C.cyan },
            { step:"3", label:"DataStore",  desc:"Firestore 或 local", color:C.yellow },
            { step:"4", label:"OOP 建構",   desc:"Stock/Sin/Crypto 實例", color:C.green },
            { step:"5", label:"Render",     desc:"views 接收 props 渲染", color:C.purple },
          ].map(({ step, label, desc, color }) => (
            <div key={step} style={{ textAlign:"center", padding:"8px", background: C.bg, borderRadius:"4px", border:`1px solid ${color}22` }}>
              <div style={{ fontSize:"16px", fontWeight:"900", color, marginBottom:"4px" }}>
                {step}
              </div>
              <div style={{ fontSize:"9px", color, marginBottom:"2px", fontWeight:"bold" }}>{label}</div>
              <div style={{ fontSize:"8px", color:C.dim }}>{desc}</div>
            </div>
          ))}
        </div>
      </Block>

      {/* Sin classification principle */}
      <Block title="// SIN_CLASSIFICATION · 分類原則" color={C.red} style={{ marginBottom:"16px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"12px" }}>
          <div>
            <div style={{ fontSize:"9px", color:C.red, marginBottom:"6px", fontWeight:"bold" }}>核心規則</div>
            {[
              "業務直接相關才列入（如 LMT 製造武器 → 暴怒）",
              "每家公司在每個罪/毒下有具體原因文字",
              "美德分數 ≥ 3 才在卡片顯示，5分標★定義美德",
              "分類變動時同步更新 reasons 欄位和此架構圖",
            ].map((r, i) => (
              <div key={i} style={{ fontSize:"9px", color:C.sub, marginBottom:"3px" }}>
                › {r}
              </div>
            ))}
          </div>
          <div>
            <div style={{ fontSize:"9px", color:C.red, marginBottom:"6px", fontWeight:"bold" }}>現有分類統計</div>
            {[
              ["暴怒", 6], ["貪婪", 6], ["懶惰", 3], ["暴食", 3],
              ["傲慢", 2], ["色慾", 4], ["嫉妒", 2],
              // wind factors: geo / aiInd / aiSW / rate / degen / demo
            ].map(([sin, n]) => (
              <div key={sin} style={{ display:"flex", justifyContent:"space-between", fontSize:"9px", marginBottom:"2px" }}>
                <span style={{ color:C.sub }}>{sin}</span>
                <span style={{ color:C.dim }}>{n} 支</span>
              </div>
            ))}
          </div>
        </div>
      </Block>

      {/* Update checklist */}
      <Block title="// UPDATE_CHECKLIST · 新增股票時需同步更新的檔案" color={C.dim}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:"8px" }}>
          {[
            { file:"backend/data/stocks.js",    desc:"加入股票基本資料 + intro + v[0-100] 七美德 + winds（geo/aiInd/aiSW/rate/degen/demo）" },
            { file:"backend/data/mgmt.js",       desc:"加入 CEO 分析 + 語錄 + 評分" },
            { file:"backend/data/sins.js",       desc:"加入相關罪/毒 + 撰寫 reason" },
            { file:"backend/data/returns.js",    desc:"加入歷史回報數據（若有）" },
            { file:"backend/data/altAssets.js",  desc:"另類/避險資產評級數據" },
            { file:"views/BacktestView.jsx",     desc:"CHRONO TERMINAL 回測預測引擎（純前端）" },
            { file:"views/ArchitectureView.jsx", desc:"更新分類統計數字" },
            { file:"scripts/seed.js",            desc:"重新 seed 到 Firestore" },
          ].map(({ file, desc }) => (
            <div key={file} style={{ padding:"6px", background:C.bg, borderRadius:"3px" }}>
              <div style={{ fontSize:"9px", color:C.cyan, marginBottom:"2px" }}>□ {file}</div>
              <div style={{ fontSize:"8px", color:C.dim }}>{desc}</div>
            </div>
          ))}
        </div>
      </Block>
    </div>
  );
}
