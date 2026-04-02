export class Crypto {
  constructor(raw) {
    Object.assign(this, raw);
  }

  get hedgeColor() {
    if (this.hedgeRating >= 8) return "#c8a000";
    if (this.hedgeRating >= 6) return "#cc4400";
    if (this.hedgeRating >= 4) return "#884400";
    return "#cc2222";
  }

  get volatilityLabel() {
    return ["穩定","低","中","高","極端"][this.volatility - 1] ?? "?";
  }

  get corrLabel() {
    const c = this.sp500Corr;
    if (c <= 0)   return "負相關 ✓";
    if (c <= 0.2) return "極低";
    if (c <= 0.4) return "低";
    if (c <= 0.6) return "中";
    return "高 ✗";
  }

  get corrColor() {
    const c = this.sp500Corr;
    if (c <= 0)   return "#c8a000";
    if (c <= 0.3) return "#cc4400";
    if (c <= 0.5) return "#884400";
    return "#cc2222";
  }

  get verdictColor() {
    if (this.hedgeRating >= 7) return "#c8a000";
    if (this.hedgeRating >= 4) return "#cc4400";
    return "#cc2222";
  }
}
