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

## Overview

NC Portfolio is a **personal investment research tool** built around 42 hand-curated stocks. It features CEO behavioral profiling, a medieval virtue/sin classification system, macroeconomic wind analysis, and a real backtesting engine powered by live Yahoo Finance data.

Everything runs locally. No accounts, no subscriptions, no cloud required.

---

## Data Transparency

Understanding what is real versus estimated is important:

| Data Source | Type | Updates Automatically? |
|-------------|------|----------------------|
| **CHRONO TERMINAL** historical backtest | ✅ **Real** — Yahoo Finance monthly OHLCV | Yes, on each run |
| **DRIP** total return calculation | ✅ **Real** — Yahoo `adjClose` ratio | Yes, on each run |
| **Correlation matrix** | ✅ **Real** — Pearson r on real log returns | Yes, on each run |
| PE / Forward PE / Yield in stock cards | ⚠️ **Static snapshot** — manually entered | No |
| Historical CAGR in Returns tab | ⚠️ **Static snapshot** — manually entered | No |
| CEO scores and virtue ratings | 📝 **Subjective** — author's analysis | No |
| **CHRONO TERMINAL** forecast (Monte Carlo) | 🎲 **Simulated** — random paths from real stats | Each render |

> **Bottom line:** The backtest engine (CHRONO TERMINAL) uses fully real data from Yahoo Finance.
> Everything else — PE ratios, yields, CEO scores — is a manually curated snapshot and may be outdated.

### About the Yahoo Finance API

The app uses [`yahoo-finance2`](https://github.com/gadicc/yahoo-finance2), an open-source Node.js wrapper around Yahoo Finance's public (but unofficial) data endpoints.

- **Cost:** Free — no API key, no account required
- **Reliability:** Generally stable; Yahoo occasionally changes their internal API which can cause temporary breakage
- **Rate limits:** Undocumented; fine for personal use, not suitable for high-frequency production systems
- **Data quality:** Real exchange-adjusted prices, suitable for long-term backtesting

---

## Features

### `▸ CORP CARDS` — Stock Intelligence Cards
- **42 stocks** across Defense, Healthcare, Finance, Tech, Energy, and more
- Expandable cards with CEO profiles, background, judgment score, and notable quotes
- **七美德 Virtue Scoring** — 7-axis: Humility, Generosity, Temperance, Diligence, Kindness, Patience, Purity
- **Macro Wind Analysis** — How each stock is affected by: geopolitical conflict, AI wave, deglobalization, rate trends, aging demographics, fiscal deficits

### `▸ SIN MATRIX` — Seven Deadly Sins Classification
- Every company is classified across **七宗罪** (Pride, Greed, Lust, Envy, Gluttony, Wrath, Sloth)
- Visual sin vector breakdown per stock

### `▸ NEURAL RETURNS` — Historical Performance
- 5-year, 10-year, 20-year annualized returns
- Benchmark comparison vs SPY / QQQ

### `▸ ₿ CRYPTO HEDGE` — Crypto as Portfolio Insurance
- 6 assets rated on: hedge effectiveness, volatility, S&P 500 correlation, inflation hedge, censorship resistance
- BTC vs ETH vs SOL vs BNB vs XRP vs AVAX

### `▸ ALT ASSETS` — Alternative Asset Analysis
- Gold, Silver, TIPS, Oil, Real Estate, Collectibles
- Crisis performance matrix (2008 / 2020 / inflation scenarios)

### `▸ CHRONO TERMINAL` — Real Backtesting Engine

> Flagship feature — powered by real Yahoo Finance data.

**History Mode**

Real monthly OHLCV data, buy-and-hold, no simulation:

```
DRIP line  = adjShares × adjClose[t]   (total return, dividends fully reinvested)
Price line = clsShares × close[t]      (price appreciation only)
DRIP Boost = DRIP Final − Price Final  (exact dollar and % gain from reinvestment)
```

Stats returned: CAGR (DRIP & Price), Max Drawdown, DRIP Boost (+$X / +Y%), Capital Multiple.

**Correlation Matrix**

Pearson r computed from log monthly returns across all selected assets:

```
r(A,B) = cov(ln(A), ln(B)) / (σ_A × σ_B)
```

Color-coded heatmap — 🔴 positive → ⚫ neutral → 🔵 negative.

**Forecast Mode (Monte Carlo)**

After running a history backtest, the forecast uses **real** historical CAGR and volatility as inputs:

```
ret[t] = μ × model_factor + σ × Z,   Z ~ N(0,1)
V[t+1] = V[t] × (1 + ret[t])
```

400 paths, P10 / P50 / P90 percentile bands displayed.

| Model | Factor | Basis |
|-------|--------|-------|
| Historical Continuation | 1.00 | Raw historical CAGR |
| Shiller CAPE | 0.55 | CAPE ~36 mean reversion (Yale) |
| Gordon Growth | 0.50 | D/P + g framework (Vanguard/GMO) |
| Goldman ECY | 0.28 | Excess CAPE Yield (GS 2024) |
| Bear / Fiscal Crisis | 0.15 | 1929/2008 style deleveraging |

### `▸ SYS ARCHITECTURE` — System Architecture Diagram

---

## Quick Start

### Prerequisites
- **Node.js 18+** — [Download here](https://nodejs.org/)
- Two terminal windows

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

Expected output:
```
Night City Portfolio API → http://localhost:3001
```

**Terminal 2 — Frontend** (port 5173)
```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173**

No Firebase credentials needed — the app automatically falls back to local data files.

---

## Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18, Vite 5, Recharts |
| Backend | Node.js 18+, Express 4, ESM modules |
| Market Data | `yahoo-finance2` v3 (real monthly OHLCV + adjClose) |
| Database | Firebase Firestore *(optional)* — auto-fallback to local JS files |
| Styling | Zero CSS frameworks · Zero border-radius · Monospace throughout |

---

## Project Structure

```
nc-portfolio/
├── backend/
│   ├── data/              # Static data files (42 stocks, CEOs, sins, returns, crypto)
│   │   ├── stocks.js      # 42 stocks: PE, FPE, yield, virtue scores, macro winds
│   │   ├── mgmt.js        # CEO profiles: scores, quotes, analysis
│   │   ├── sins.js        # Sin classification
│   │   ├── returns.js     # Historical CAGR (static snapshot)
│   │   ├── crypto.js      # Crypto hedge ratings
│   │   └── altAssets.js   # Alternative assets
│   ├── lib/
│   │   ├── db.js          # DataStore (Firestore → local fallback)
│   │   ├── firebase.js    # Firebase Admin init
│   │   └── marketData.js  # Yahoo Finance fetcher + backtest engine
│   ├── routes/
│   │   └── index.js       # All API endpoints
│   └── server.js          # Express entry point
│
└── frontend/
    └── src/
        ├── api/ApiClient.js
        ├── components/StockCard/   # Expandable card with CEO profile
        ├── hooks/usePortfolioData.js
        ├── models/                 # Stock, Manager, Sin, Crypto classes
        ├── views/
        │   ├── CardsView.jsx
        │   ├── SinsView.jsx
        │   ├── ReturnsView.jsx
        │   ├── CryptoView.jsx
        │   ├── AltAssetsView.jsx
        │   ├── BacktestView.jsx    # CHRONO TERMINAL
        │   └── ArchitectureView.jsx
        └── theme.js                # Central color constants (T object)
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/stocks` | All 42 stocks |
| `GET` | `/api/stocks/:ticker` | Single stock |
| `GET` | `/api/mgmt` | All CEO profiles |
| `GET` | `/api/mgmt/:ticker` | CEO by ticker |
| `GET` | `/api/sins` | Sin classification |
| `GET` | `/api/returns` | Historical returns |
| `GET` | `/api/crypto` | Crypto hedge ratings |
| `GET` | `/api/altAssets` | Alternative assets |
| `POST` | `/api/backtest` | **Real** historical backtest |

**POST `/api/backtest` example:**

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

Response: `chartData` · `stats` (CAGR, maxDrawdown, DRIP boost) · `correlations` (Pearson r matrix) · `realStats` (annualized return + vol per ticker)

---

## Firebase Setup (Optional)

Works without Firebase. To enable Firestore:
1. Create a project at [console.firebase.google.com](https://console.firebase.google.com)
2. Generate a service account key → save as `backend/firebase-service-account.json`
3. Run: `cd backend && node scripts/seed.js`

---

## Design Principles

- **Zero CSS frameworks** — all styling is inline React
- **Zero border-radius** — pixel-art aesthetic
- **Zero transitions** — pure static rendering
- **Monospace font** — everywhere
- All colors defined in `frontend/src/theme.js`

---

<div align="center">

*"The market is not your friend. But at least you can understand it."*

**// NIGHT CITY PORTFOLIO · JACK IN · STAY CHROME //**

</div>
