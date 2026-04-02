#!/usr/bin/env node
// 將本地資料一次性寫入 Firestore
// 使用方式：
//   1. 把 firebase-service-account.json 放在 backend/ 目錄
//   2. cd backend && node scripts/seed.js

import { initFirebase } from "../lib/firebase.js";
import { STOCKS }  from "../data/stocks.js";
import { MGMT }    from "../data/mgmt.js";
import { SINS }    from "../data/sins.js";
import { ARCH }    from "../data/arch.js";
import { RETURNS } from "../data/returns.js";
import { CRYPTO }  from "../data/crypto.js";

async function seed() {
  const db = await initFirebase();
  if (!db) {
    console.error("❌ 無法連線 Firebase，請確認 firebase-service-account.json 存在");
    process.exit(1);
  }

  const batch500 = async (col, items, keyFn) => {
    let batch = db.batch();
    let count = 0;
    for (const item of items) {
      const ref = db.collection(col).doc(keyFn(item));
      batch.set(ref, item);
      count++;
      if (count % 499 === 0) { await batch.commit(); batch = db.batch(); }
    }
    await batch.commit();
    console.log(`  ✓ ${col}: ${count} 筆`);
  };

  const batchMap = async (col, map) => {
    let batch = db.batch();
    let count = 0;
    for (const [key, val] of Object.entries(map)) {
      batch.set(db.collection(col).doc(key), val);
      count++;
      if (count % 499 === 0) { await batch.commit(); batch = db.batch(); }
    }
    await batch.commit();
    console.log(`  ✓ ${col}: ${count} 筆`);
  };

  console.log("🚀 開始 seed...");
  await batch500("stocks",  STOCKS,  s => s.t);
  await batch500("sins",    SINS,    s => s.sin);
  await batch500("returns", RETURNS, r => r.t);
  await batch500("crypto",  CRYPTO,  c => c.t);
  await batchMap("mgmt",    MGMT);
  await batchMap("arch",    ARCH);
  console.log("✅ Seed 完成！Firestore 現在是主要資料來源。");
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
