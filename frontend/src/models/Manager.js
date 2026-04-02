function originColor(origin = "") {
  if (/工程|航太|機械|物理/.test(origin)) return "#cc6622";
  if (/金融|投資|財務|期貨/.test(origin)) return "#c8a000";
  if (/軟體|IT|資訊/.test(origin)) return "#cc4433";
  if (/生物|科學/.test(origin)) return "#779944";
  if (/法律/.test(origin)) return "#884422";
  if (/商業|博彩/.test(origin)) return "#cc8833";
  return "#887755";
}

export class Manager {
  constructor(raw) {
    Object.assign(this, raw);
  }

  get neon() { return originColor(this.origin); }

  get judgmentColor() {
    if (this.judgment >= 80) return "#c8a000";
    if (this.judgment >= 65) return "#cc5522";
    if (this.judgment >= 50) return "#884422";
    return "#cc2222";
  }
}
