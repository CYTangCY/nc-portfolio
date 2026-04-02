<div align="center">

```
███╗   ██╗ ██████╗    ██████╗  ██████╗ ██████╗ ████████╗███████╗ ██████╗ ██╗     ██╗ ██████╗
████╗  ██║██╔════╝    ██╔══██╗██╔═══██╗██╔══██╗╚══██╔══╝██╔════╝██╔═══██╗██║     ██║██╔═══██╗
██╔██╗ ██║██║         ██████╔╝██║   ██║██████╔╝   ██║   █████╗  ██║   ██║██║     ██║██║   ██║
██║╚██╗██║██║         ██╔═══╝ ██║   ██║██╔══██╗   ██║   ██╔══╝  ██║   ██║██║     ██║██║   ██║
██║ ╚████║╚██████╗    ██║     ╚██████╔╝██║  ██║   ██║   ██║     ╚██████╔╝███████╗██║╚██████╔╝
╚═╝  ╚═══╝ ╚═════╝    ╚═╝      ╚═════╝ ╚═╝  ╚═╝   ╚═╝   ╚═╝      ╚═════╝ ╚══════╝╚═╝ ╚═════╝
```

**A personal stock portfolio analysis dashboard with cyberpunk wasteland aesthetics**

![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)
![Express](https://img.shields.io/badge/Express-4-000000?style=flat-square&logo=express&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite&logoColor=white)
![Yahoo Finance](https://img.shields.io/badge/Data-Yahoo%20Finance-720e9e?style=flat-square)
![License](https://img.shields.io/badge/License-Personal%20Use-ff2288?style=flat-square)

</div>

---

<div align="center">
  <img src="frontend/public/lucy.jpg" width="200" alt="Lucy"/>
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="frontend/public/rebecca.png" width="180" alt="Rebecca"/>
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="frontend/public/Gloria&David.jpg" width="220" alt="Gloria & David"/>
</div>

<div align="center">
  <sub><i>Night City's finest analysts — Lucy · Rebecca · Gloria & David</i></sub>
</div>

---

## Overview

NC Portfolio is a **personal investment research tool** built around 42 hand-curated stocks. It features CEO behavioral profiling, a medieval virtue/sin classification system, macroeconomic wind analysis, and a real backtesting engine powered by live Yahoo Finance data.

Everything runs locally. No accounts, no subscriptions, no cloud required.

---

## Features

### `▸ CORP CARDS` — Stock Intelligence Cards
- **42 stocks** across Defense, Healthcare, Finance, Tech, Energy, and more
- Expandable cards with CEO profiles, background, judgment score, and notable quotes
- **七美德 Virtue Scoring** — 7-axis radar: Humility, Generosity, Temperance, Diligence, Kindness, Patience, Purity
- **Macro Wind Analysis** — How each stock is affected by: geopolitical conflict, AI wave, deglobalization, rate trends, aging demographics, fiscal deficits

### `▸ SIN MATRIX` — Seven Deadly Sins Classification
- Every company is classified across **七宗罪** (Pride, Greed, Lust, Envy, Gluttony, Wrath, Sloth)
- Visual sin vector breakdown per stock

### `▸ NEURAL RETURNS` — Historical Performance
- 5-year, 10-year, 20-year annualized returns
- Benchmark comparison vs SPY / QQQ

### `▸ ₿ CRYPTO HEDGE` — Crypto as Portfolio Insurance
- 6 assets rated on: hedge effectiveness, volatility, S&P500 correlation, inflation hedge, censorship resistance
- Honest verdict on BTC vs ETH vs SOL vs BNB vs XRP vs AVAX

### `▸ ALT ASSETS` — Alternative Asset Analysis
- Gold, Silver, TIPS, Oil, Real Estate, Collectibles
- Crisis performance matrix (2008/2020/inflation scenarios)

### `▸ CHRONO TERMINAL` — Real Backtesting Engine

> This is the flagship feature.

| Mode | Description |
|------|-------------|
| **HISTORY** | Real monthly data from Yahoo Finance — no simulation, no fake numbers |
| **FORECAST** | Monte Carlo simulation (400 paths) using real historical CAGR + volatility |

**DRIP (Dividend Reinvestment):**
- `DRIP line` = `adjClose` ratio (total return, dividends fully reinvested)
- `Price line` = `close` ratio (price appreciation only)
- Side-by-side chart shows exactly how much dividends compound over time
- Stats: DRIP Final vs Price Final · CAGR comparison · **DRIP Boost: +$X (+Y%)**

**Correlation Matrix:**
- Pearson r on log monthly returns for all selected assets
- Color-coded heatmap: 🔴 positive correlation → 🔵 negative correlation

**5 Forecast Models:**
| Model | Factor | Basis |
|-------|--------|-------|
| Historical Continuation | 1.00 | Raw historical CAGR |
| Shiller CAPE | 0.55 | CAPE ~36 mean reversion (Yale) |
| Gordon Growth | 0.50 | D/P + g framework (Vanguard/GMO) |
| Goldman ECY | 0.28 | Excess CAPE Yield (GS 2024) |
| Bear / Fiscal Crisis | 0.15 | 1929/2008 style deleveraging |

### `▸ SYS ARCHITECTURE` — System Architecture Diagram
- Interactive visualization of the full data flow

---

## Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18, Vite 5, Recharts, inline styles only |
| Backend | Node.js 18+, Express 4, ESM modules |
| Market Data | `yahoo-finance2` v3 (real monthly OHLCV + adjClose) |
| Database | Firebase Firestore *(optional)* — falls back to local JS files |
| Styling | Zero CSS frameworks · Zero border-radius · Monospace throughout |

---

## Quick Start

### Prerequisites
- **Node.js 18+** — [Download here](https://nodejs.org/)
- Two terminals

### Installation

```bash
git clone https://github.com/CYTangCY/nc-portfolio.git
cd nc-portfolio
```

**Terminal 1 — Backend** (port 3001)
```bash
cd backend
npm install
npm run dev
```

You should see:
```
Night City Portfolio API → http://localhost:3001
```

**Terminal 2 — Frontend** (port 5173)
```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## Project Structure

```
nc-portfolio/
├── backend/
│   ├── data/              # Static data files (42 stocks, CEOs, sins, returns, crypto)
│   │   ├── stocks.js      # 42 stocks: PE, FPE, yield, virtue scores, macro winds
│   │   ├── mgmt.js        # CEO profiles: scores, quotes, analysis
│   │   ├── sins.js        # Sin classification data
│   │   ├── returns.js     # Historical CAGR data
│   │   ├── crypto.js      # Crypto hedge ratings
│   │   └── altAssets.js   # Alternative assets
│   ├── lib/
│   │   ├── db.js          # DataStore abstraction (Firestore → local fallback)
│   │   ├── firebase.js    # Firebase Admin init
│   │   └── marketData.js  # Yahoo Finance fetcher + backtest engine
│   ├── routes/
│   │   └── index.js       # All API endpoints
│   └── server.js          # Express entry point
│
└── frontend/
    └── src/
        ├── api/
        │   └── ApiClient.js      # Fetch wrapper for all endpoints
        ├── components/
        │   └── StockCard/        # Expandable card with full CEO profile
        ├── hooks/
        │   └── usePortfolioData.js  # Central data loader
        ├── models/               # Stock, Manager, Sin, Crypto classes
        ├── views/                # One file per tab
        │   ├── CardsView.jsx
        │   ├── SinsView.jsx
        │   ├── ReturnsView.jsx
        │   ├── CryptoView.jsx
        │   ├── AltAssetsView.jsx
        │   ├── BacktestView.jsx  # CHRONO TERMINAL
        │   └── ArchitectureView.jsx
        └── theme.js              # Central color constants
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/stocks` | All 42 stocks |
| `GET` | `/api/stocks/:ticker` | Single stock by ticker |
| `GET` | `/api/mgmt` | All CEO profiles |
| `GET` | `/api/mgmt/:ticker` | CEO profile by ticker |
| `GET` | `/api/sins` | Sin classification data |
| `GET` | `/api/returns` | Historical returns |
| `GET` | `/api/crypto` | Crypto hedge ratings |
| `GET` | `/api/altAssets` | Alternative assets |
| `POST` | `/api/backtest` | Real historical backtest via Yahoo Finance |

### POST `/api/backtest`

```json
{
  "strategies": [
    { "name": "A", "positions": [{ "ticker": "SPY", "weight": 100 }] },
    { "name": "B", "positions": [{ "ticker": "QQQ", "weight": 60 }, { "ticker": "BND", "weight": 40 }] }
  ],
  "startDate": "2015-01-01",
  "endDate": "2025-01-01",
  "initialValue": 10000
}
```

Response includes: `chartData`, `stats` (CAGR, maxDrawdown, DRIP boost), `correlations` (Pearson r matrix), `realStats` (annualized return + vol per ticker).

---

## Firebase Setup (Optional)

The app works **without Firebase** — all data falls back to local files in `backend/data/`.

To enable Firestore:
1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
2. Generate a service account key (Project Settings → Service Accounts)
3. Save as `backend/firebase-service-account.json`
4. Run the seed script: `cd backend && node scripts/seed.js`

---

## Data Notes

Stock data (PE ratios, yields, CEO scores) is **manually curated** and represents a point-in-time snapshot. It is **not** auto-updated. The backtest engine (`CHRONO TERMINAL`) fetches **real live data** from Yahoo Finance — that part is always current.

> ⚠️ This is a personal research tool. Nothing here constitutes financial advice.

---

## Design Principles

- **Zero CSS frameworks** — all styling is inline React (`style={{ }}`)
- **Zero border-radius** — pixel-art aesthetic throughout
- **Zero transitions/animations** — pure static rendering
- **Monospace font** — everywhere, always
- Colors defined in `frontend/src/theme.js` (`T` object)

---

<div align="center">

*"The market is not your friend. But at least you can understand it."*

**// NIGHT CITY PORTFOLIO · JACK IN · STAY CHROME //**

</div>
