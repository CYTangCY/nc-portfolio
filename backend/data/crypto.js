// 數位資產對沖評級
// hedgeRating    : 0-10，作為投資組合對沖工具的有效性
// volatility     : 1-5 (1=穩定, 5=極端波動)
// sp500Corr      : 與S&P500的相關係數，越低越好作為對沖
// inflationHedge : 1-10，抵禦通膨能力
// censorResist   : 1-10，抗審查/抗沒收能力

export const CRYPTO = [
  {
    t:"BTC", n:"Bitcoin",
    hedgeRating:9,
    volatility:5,
    sp500Corr:-0.05,
    inflationHedge:9,
    censorResist:10,
    supply:"2100萬枚硬上限",
    consensus:"PoW",
    desc:"數字黃金。去中心化最強，供應絕對有限，最接近真正的非主權對沖工具。持有超過4年幾乎從未虧損。",
    risk:"極端波動性；監管封禁風險；能源消耗爭議",
    verdict:"長期對沖核心倉位"
  },
  {
    t:"ETH", n:"Ethereum",
    hedgeRating:6,
    volatility:4,
    sp500Corr:0.35,
    inflationHedge:6,
    censorResist:8,
    supply:"無硬上限，動態通縮",
    consensus:"PoS",
    desc:"去中心化計算平台。DeFi/NFT/L2生態底層。技術護城河強，但與科技股相關性高，對沖效果次於BTC。",
    risk:"L2競爭侵蝕手續費；PoS中心化質疑；SEC監管",
    verdict:"科技風險對沖，非純避險"
  },
  {
    t:"SOL", n:"Solana",
    hedgeRating:3,
    volatility:5,
    sp500Corr:0.55,
    inflationHedge:3,
    censorResist:5,
    supply:"動態通膨",
    consensus:"PoH+PoS",
    desc:"高性能L1，交易速度快費用低。但歷史宕機、驗證者集中、FTX陰影讓其去中心化程度存疑。",
    risk:"中心化風險；歷史宕機記錄；高通膨發行",
    verdict:"高風險投機，不建議作為對沖"
  },
  {
    t:"BNB", n:"BNB Chain",
    hedgeRating:2,
    volatility:4,
    sp500Corr:0.60,
    inflationHedge:2,
    censorResist:3,
    supply:"定期燒毀機制",
    consensus:"PoSA (21驗證者)",
    desc:"幣安交易所代幣，極度中心化。與幣安平台風險高度綁定，CZ法律問題拖累信心，去中心化對沖幾乎無效。",
    risk:"幣安監管風險；21個驗證者=準中心化；法律尾巴",
    verdict:"不建議作為對沖工具"
  },
  {
    t:"XRP", n:"Ripple XRP",
    hedgeRating:3,
    volatility:4,
    sp500Corr:0.40,
    inflationHedge:3,
    censorResist:4,
    supply:"1000億枚，Ripple持有大量",
    consensus:"RPCA",
    desc:"跨境支付協議，與銀行合作。SEC訴訟基本結案，商業化進度加快，但Ripple公司控制大量供應，去中心化存疑。",
    risk:"Ripple公司控制供應；半中心化；SEC歷史陰影仍在",
    verdict:"支付賽道投機，非傳統對沖"
  },
  {
    t:"AVAX", n:"Avalanche",
    hedgeRating:3,
    volatility:5,
    sp500Corr:0.50,
    inflationHedge:3,
    censorResist:7,
    supply:"7.2億枚上限",
    consensus:"Avalanche共識",
    desc:"高速L1，子網架構靈活，企業採用案例增加。但生態系統規模遠小於ETH，對沖效果有限。",
    risk:"競爭激烈；生態規模小；通膨解鎖壓力",
    verdict:"技術投機，對沖效果弱"
  },
];
