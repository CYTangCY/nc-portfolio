# NC Portfolio

個人股票組合分析儀表板，賽博龐克廢土美學。

追蹤 42 支股票，含 CEO 檔案、七美德評分、宏觀風向分析、真實歷史回測引擎（CHRONO TERMINAL）。

## 快速開始

需要 **Node.js 18+**，開兩個終端分別啟動後端與前端。

**後端** (port 3001)
```bash
cd backend
npm install
npm run dev
```

**前端** (port 5173)
```bash
cd frontend
npm install
npm run dev
```

打開 http://localhost:5173

## Firebase（選用）

不設定也能跑，系統自動 fallback 到本地資料檔。  
如需連接 Firestore，將 service account 金鑰存為 `backend/firebase-service-account.json`。

## 主要功能

| 頁籤 | 說明 |
|------|------|
| Cards | 42 支股票卡片，含 CEO 評分、七美德、宏觀風向 |
| Sins | 七宗罪分類矩陣 |
| Returns | 歷史年化報酬比較 |
| Crypto | 加密資產對沖評級 |
| Backtest | 真實市場回測（Yahoo Finance）+ DRIP 複利 + 相關性矩陣 |
| Architecture | 系統架構圖 |
