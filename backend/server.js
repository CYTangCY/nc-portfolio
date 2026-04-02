import "dotenv/config";
import express from "express";
import cors from "cors";
import { createRequire } from "module";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { existsSync } from "fs";
import { initFirebase } from "./lib/firebase.js";
import routes from "./routes/index.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);

const app = express();
const PORT = process.env.PORT || 3001;

// In desktop mode all requests are same-origin; in dev allow Vite port
app.use(cors({ origin: ["http://localhost:5173", `http://localhost:${PORT}`] }));
app.use(express.json());
app.use("/api", routes);
app.get("/health", (_req, res) => res.json({ status: "ok", ts: Date.now() }));

// Desktop mode: serve the built React app as static files
const staticPath = process.env.STATIC_FRONTEND_PATH
  || join(__dirname, "../frontend/dist");
if (existsSync(join(staticPath, "index.html"))) {
  app.use(express.static(staticPath));
  app.get("*", (_req, res) => res.sendFile(join(staticPath, "index.html")));
}

initFirebase().then(() => {
  app.listen(PORT, () => {
    console.log(`Night City Portfolio API → http://localhost:${PORT}`);
  });
});
