const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 10000;
const JWT_SECRET = process.env.JWT_SECRET;
const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

if (!JWT_SECRET || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
  console.warn("Environment variables missing: JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD");
}

const allowedOrigin = process.env.ALLOWED_ORIGIN;
app.use(cors(allowedOrigin ? { origin: allowedOrigin } : undefined));
app.use(express.json({ limit: "2mb" }));

const dataDirectory = process.env.DATA_DIRECTORY || __dirname;
const dataFile = path.join(dataDirectory, "content-data.json");
fs.mkdirSync(dataDirectory, { recursive: true });

function readData() {
  try {
    return JSON.parse(fs.readFileSync(dataFile, "utf8"));
  } catch (_) {
    return {};
  }
}

function writeData(data) {
  const temporaryFile = `${dataFile}.tmp`;
  fs.writeFileSync(temporaryFile, JSON.stringify(data, null, 2), "utf8");
  fs.renameSync(temporaryFile, dataFile);
}

function requireAdmin(req, res, next) {
  const authorization = req.headers.authorization || "";
  const token = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
  if (!token || !JWT_SECRET) return res.status(401).json({ error: "Unauthorized" });

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    if (payload.email !== ADMIN_EMAIL) throw new Error("Invalid admin");
    req.admin = payload;
    next();
  } catch (_) {
    res.status(401).json({ error: "Unauthorized" });
  }
}

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.post("/api/login", (req, res) => {
  const email = String(req.body.email || "").trim().toLowerCase();
  const password = String(req.body.password || "");
  if (!JWT_SECRET || email !== String(ADMIN_EMAIL).trim().toLowerCase() || password !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: "อีเมลหรือรหัสผ่านไม่ถูกต้อง" });
  }

  const token = jwt.sign({ email, role: "admin" }, JWT_SECRET, { expiresIn: "8h" });
  res.json({ token, user: { email } });
});

app.get("/api/session", requireAdmin, (req, res) => {
  res.json({ user: { email: req.admin.email } });
});

app.post("/api/logout", (_req, res) => res.json({ ok: true }));

app.get("/api/content", (_req, res) => {
  res.json(readData());
});

app.put("/api/content/:key", requireAdmin, (req, res) => {
  const key = decodeURIComponent(req.params.key);
  if (!key.startsWith("krasang_")) return res.status(400).json({ error: "Invalid storage key" });

  const data = readData();
  data[key] = req.body;
  writeData(data);
  res.json({ ok: true, key });
});

app.use(express.static(__dirname, { extensions: ["html"] }));

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Krasang Police server listening on port ${PORT}`);
});
