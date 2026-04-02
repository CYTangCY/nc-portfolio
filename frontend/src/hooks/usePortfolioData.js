import { useState, useEffect, useCallback } from "react";
import ApiClient from "../api/ApiClient.js";
import { Stock }    from "../models/Stock.js";
import { Manager }  from "../models/Manager.js";
import { Sin }      from "../models/Sin.js";
import { Crypto }   from "../models/Crypto.js";
import { AltAsset } from "../models/AltAsset.js";

export function usePortfolioData() {
  const [stocks,    setStocks]    = useState([]);
  const [mgmtMap,   setMgmtMap]   = useState({});
  const [sins,      setSins]      = useState([]);
  const [returns,   setReturns]   = useState([]);
  const [crypto,    setCrypto]    = useState([]);
  const [altAssets, setAltAssets] = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [error,     setError]     = useState(null);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const [rawStocks, rawMgmt, rawSins, rawReturns, rawCrypto, rawAlt] = await Promise.all([
        ApiClient.getStocks(),
        ApiClient.getMgmt(),
        ApiClient.getSins(),
        ApiClient.getReturns(),
        ApiClient.getCrypto(),
        ApiClient.getAltAssets(),
      ]);

      const sins    = rawSins.map(s => new Sin(s));
      const mgmtMap = Object.fromEntries(
        Object.entries(rawMgmt).map(([k, v]) => [k, new Manager(v)])
      );
      const stocks  = rawStocks.map(s => new Stock(s, mgmtMap, sins));
      const crypto    = rawCrypto.map(c => new Crypto(c));
      const altAssets = rawAlt.map(a => new AltAsset(a));

      setMgmtMap(mgmtMap);
      setSins(sins);
      setStocks(stocks);
      setReturns(rawReturns);
      setCrypto(crypto);
      setAltAssets(altAssets);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  return { stocks, mgmtMap, sins, returns, crypto, altAssets, loading, error, reload: load };
}
