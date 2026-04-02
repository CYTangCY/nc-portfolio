export class Stock {
  constructor(raw, mgmtMap, sinsArr) {
    Object.assign(this, raw);
    this._mgmt = mgmtMap[raw.t] ?? null;
    this._sins = sinsArr.filter(s => s.stocks.includes(raw.t));
  }

  get manager()    { return this._mgmt; }
  get sins()       { return this._sins; }
  get sinCount()   { return this._sins.length; }
  get luck()       { return this._mgmt?.luck ?? 0; }
  get mgrScore()   { return this._mgmt?.score ?? 0; }
  get macroScore() { return (this.winds ?? []).reduce((s, w) => s + w.d, 0); }

  get peColor() {
    if (!this.pe) return "#4a3020";
    if (this.pe <= 20) return "#c8a000";
    if (this.pe <= 35) return "#cc4400";
    return "#cc2222";
  }

  get fyColor() {
    if (!this.fy) return "#4a3020";
    if (this.fy >= 5)  return "#c8a000";
    if (this.fy >= 3)  return "#cc4400";
    return "#884422";
  }

  get rvColor() {
    if (!this.rv) return "#4a3020";
    if (this.rv >= 30) return "#c8a000";
    if (this.rv >= 10) return "#cc4400";
    return "#4a3020";
  }
}
