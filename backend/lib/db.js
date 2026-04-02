// 資料存取層：Firestore 優先，無憑證時 fallback 到本地 JS 檔
import { getDb } from "./firebase.js";
import { STOCKS }     from "../data/stocks.js";
import { MGMT }       from "../data/mgmt.js";
import { SINS }       from "../data/sins.js";
import { ARCH }       from "../data/arch.js";
import { RETURNS }    from "../data/returns.js";
import { CRYPTO }     from "../data/crypto.js";
import { ALT_ASSETS } from "../data/altAssets.js";

async function getCollection(collection, localData) {
  const db = getDb();
  if (!db) return localData;
  const snap = await db.collection(collection).get();
  if (snap.empty) return localData;
  return snap.docs.map(d => d.data());
}

async function getDocument(collection, localData) {
  const db = getDb();
  if (!db) return localData;
  const snap = await db.collection(collection).get();
  if (snap.empty) return localData;
  const result = {};
  snap.docs.forEach(d => { result[d.id] = d.data(); });
  return result;
}

export const DataStore = {
  stocks:    () => getCollection("stocks",    STOCKS),
  mgmt:      () => getDocument  ("mgmt",      MGMT),
  sins:      () => getCollection("sins",      SINS),
  arch:      () => getDocument  ("arch",      ARCH),
  returns:   () => getCollection("returns",   RETURNS),
  crypto:    () => getCollection("crypto",    CRYPTO),
  altAssets: () => getCollection("altAssets", ALT_ASSETS),
};
