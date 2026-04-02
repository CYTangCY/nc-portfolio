export class Sin {
  constructor(raw) {
    Object.assign(this, raw);
  }

  get isPoison() { return this.kind === "毒"; }
  get label()    { return `${this.emoji} ${this.sin}`; }

  containsStock(ticker) {
    return Array.isArray(this.stocks) && this.stocks.includes(ticker);
  }

  // 取得特定公司被列入此罪/毒的具體原因
  reasonFor(ticker) {
    return this.reasons?.[ticker] ?? null;
  }
}
