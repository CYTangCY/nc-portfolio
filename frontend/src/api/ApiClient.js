const BASE = "/api";

class ApiClient {
  static async #get(path) {
    const res = await fetch(`${BASE}${path}`);
    if (!res.ok) throw new Error(`API error ${res.status}: ${path}`);
    return res.json();
  }

  static async #post(path, body) {
    const res = await fetch(`${BASE}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const json = await res.json().catch(() => ({ error: res.statusText }));
    if (!res.ok) throw new Error(json.error ?? `API error ${res.status}: ${path}`);
    return json;
  }

  static runBacktest(payload) { return this.#post("/backtest", payload); }

  static getStocks()          { return this.#get("/stocks"); }
  static getStock(ticker)     { return this.#get(`/stocks/${ticker}`); }
  static getMgmt()            { return this.#get("/mgmt"); }
  static getMgmtByTicker(t)   { return this.#get(`/mgmt/${t}`); }
  static getSins()            { return this.#get("/sins"); }
  static getReturns()         { return this.#get("/returns"); }
  static getCrypto()          { return this.#get("/crypto"); }
  static getAltAssets()       { return this.#get("/altAssets"); }
}

export default ApiClient;
