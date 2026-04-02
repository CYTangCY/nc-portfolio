import { Router } from "express";
import { DataStore } from "../lib/db.js";
import { runBacktest } from "../lib/marketData.js";

const router = Router();

router.get("/arch",    async (_q, r) => r.json(await DataStore.arch()));
router.get("/mgmt",    async (_q, r) => r.json(await DataStore.mgmt()));
router.get("/mgmt/:ticker", async (req, res) => {
  const map = await DataStore.mgmt();
  const m = map[req.params.ticker.toUpperCase()];
  if (!m) return res.status(404).json({ error: "Not found" });
  res.json(m);
});
router.get("/sins",    async (_q, r) => r.json(await DataStore.sins()));
router.get("/stocks",  async (_q, r) => r.json(await DataStore.stocks()));
router.get("/stocks/:ticker", async (req, res) => {
  const list = await DataStore.stocks();
  const s = list.find(x => x.t === req.params.ticker.toUpperCase());
  if (!s) return res.status(404).json({ error: "Not found" });
  res.json(s);
});
router.get("/returns",   async (_q, r) => r.json(await DataStore.returns()));
router.get("/crypto",    async (_q, r) => r.json(await DataStore.crypto()));
router.get("/altAssets", async (_q, r) => r.json(await DataStore.altAssets()));

router.post("/backtest", async (req, res) => {
  try {
    const { strategies, startDate, endDate, initialValue } = req.body;
    if (!Array.isArray(strategies) || strategies.length < 1)
      return res.status(400).json({ error: "strategies[] required" });
    if (!startDate || !endDate)
      return res.status(400).json({ error: "startDate and endDate required" });
    const result = await runBacktest({ strategies, startDate, endDate, initialValue });
    if (result.error) return res.status(400).json(result);
    res.json(result);
  } catch (e) {
    console.error("[/api/backtest]", e);
    res.status(500).json({ error: e.message });
  }
});

export default router;
