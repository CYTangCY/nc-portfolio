export class AltAsset {
  constructor(raw) {
    Object.assign(this, raw);
  }
  get hedgeColor() {
    if (this.hedgeRating >= 8) return "#c8a000";
    if (this.hedgeRating >= 6) return "#cc1100";
    if (this.hedgeRating >= 4) return "#884400";
    return "#3a2010";
  }
  get typeColor() {
    const map = { "貴金屬":"#c8a000", "不動產":"#884400", "大宗商品":"#994400", "債券":"#666655" };
    return map[this.type] || "#7a6050";
  }
  get volatilityLabel() {
    return ["極穩","低","中","高","極高"][this.volatility-1] || "?";
  }
}
