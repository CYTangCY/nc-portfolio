import { createRequire } from "module";
import { existsSync, readFileSync } from "fs";
import { resolve } from "path";

const require = createRequire(import.meta.url);

let db = null;
let admin = null;

export async function initFirebase() {
  // 讀取 service account：優先用 env var，其次找本地 JSON 檔
  let serviceAccount = null;

  if (process.env.FIREBASE_SERVICE_ACCOUNT) {
    try {
      serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
    } catch {
      console.warn("⚠️  FIREBASE_SERVICE_ACCOUNT 格式錯誤，改用本地資料");
      return null;
    }
  } else {
    const localPath = resolve("firebase-service-account.json");
    if (existsSync(localPath)) {
      serviceAccount = JSON.parse(readFileSync(localPath, "utf8"));
    }
  }

  if (!serviceAccount) {
    console.log("ℹ️  未設定 Firebase 憑證 → 使用本地資料檔");
    return null;
  }

  try {
    const { default: _admin } = await import("firebase-admin");
    admin = _admin;

    if (!admin.apps.length) {
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
        projectId: serviceAccount.project_id,
      });
    }

    db = admin.firestore();
    console.log(`✅ Firebase Firestore 已連線 → project: ${serviceAccount.project_id}`);
    return db;
  } catch (err) {
    console.warn("⚠️  Firebase 初始化失敗，使用本地資料：", err.message);
    return null;
  }
}

export function getDb() { return db; }
