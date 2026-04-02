export const ALT_ASSETS = [
  // Precious metals
  { t:"GLD", n:"SPDR Gold Shares", type:"貴金屬", hedgeRating:8, inflationHedge:9, sp500Corr:0.05, volatility:2, yieldPct:0, expenseRatio:0.40, desc:"全球最大黃金ETF，追蹤金價每股持有約0.093盎司黃金。黃金是最古老的避險資產，在貨幣危機和地緣衝突中表現突出。", risk:"不產生現金流；倉儲成本體現在費用率；漲跌純靠市場情緒", verdict:"核心避險倉位，危機時代的必持標配" },
  { t:"IAU", n:"iShares Gold Trust", type:"貴金屬", hedgeRating:8, inflationHedge:9, sp500Corr:0.05, volatility:2, yieldPct:0, expenseRatio:0.25, desc:"BlackRock旗下黃金ETF，費用率低於GLD，機構採用率高。功能與GLD相同但持有單位更小，費用更低。", risk:"與GLD相同，無現金流", verdict:"GLD的低費用替代品，長期持有選IAU" },
  { t:"SLV", n:"iShares Silver Trust", type:"貴金屬", hedgeRating:6, inflationHedge:7, sp500Corr:0.15, volatility:3, yieldPct:0, expenseRatio:0.50, desc:"全球最大白銀ETF，追蹤白銀現貨價格。白銀兼具避險屬性和工業屬性（太陽能板、電動車），波動性高於黃金。", risk:"工業需求聯動景氣週期；比黃金更波動；費用率偏高", verdict:"黃金補充倉位，適合看好綠能/工業需求者" },
  // REITs
  { t:"VNQ", n:"Vanguard Real Estate ETF", type:"不動產", hedgeRating:6, inflationHedge:7, sp500Corr:0.60, volatility:3, yieldPct:3.8, expenseRatio:0.13, desc:"Vanguard最大房地產ETF，持有160+家REITs，覆蓋辦公、零售、住宅、工業、數據中心等各類不動產。提供穩定股息配合資本增值。", risk:"利率升升時估值受壓；與股市相關性偏高；辦公室空置率上升", verdict:"通膨對沖 + 被動收益，但注意利率敏感性" },
  { t:"O", n:"Realty Income", type:"不動產", hedgeRating:6, inflationHedge:7, sp500Corr:0.55, volatility:2, yieldPct:5.5, expenseRatio:0, desc:"「每月股息公司」——連續30年每月配息，持有15000+家商業物業，租客包括7-Eleven、Dollar General、Walgreens。長期合約提供可預測現金流。", risk:"零售業趨勢風險；利率敏感；D/E高", verdict:"月配息 + 通膨保護，守業型持有人的最愛" },
  // Commodities
  { t:"PDBC", n:"Invesco DB Commodity ETF", type:"大宗商品", hedgeRating:5, inflationHedge:8, sp500Corr:0.35, volatility:3, yieldPct:0, expenseRatio:0.59, desc:"廣泛商品指數ETF，追蹤原油、天然氣、黃金、白銀、銅、農產品等14種大宗商品期貨。通膨保護效果優異但波動大。", risk:"期貨展期損耗；大宗商品週期性強；高費用率", verdict:"通膨最佳防護之一，但非穩定收益工具" },
  // Bonds
  { t:"TLT", n:"iShares 20Y+ Treasury ETF", type:"債券", hedgeRating:7, inflationHedge:3, sp500Corr:-0.20, volatility:3, yieldPct:4.5, expenseRatio:0.15, desc:"追蹤20年期以上美國國債，利率下行時資本增值顯著。危機期間（股市崩盤）通常大漲，是最純粹的股票對沖工具之一。", risk:"通膨期間表現極差；利率上行時資本損失大；久期風險高", verdict:"股市崩盤對沖首選，但通膨環境要避開" },
  { t:"TIPS", n:"iShares TIPS Bond ETF", type:"債券", hedgeRating:7, inflationHedge:9, sp500Corr:0.10, volatility:2, yieldPct:3.8, expenseRatio:0.19, desc:"通膨保值債券ETF（Treasury Inflation-Protected Securities），本金和利息與CPI掛鉤，通膨上升時自動調整。兼顧通膨保護和債券穩定性。", risk:"通縮環境下表現遜色；實質利率上升時仍承壓", verdict:"通膨保護最純粹的債券工具，持有配置必選" },
];
