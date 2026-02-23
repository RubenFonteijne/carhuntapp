import "dotenv/config";
import express from "express";
import rateLimit from "express-rate-limit";
import cors from "cors";
import fs from "node:fs";
import passport from "passport";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { authRouter } from "./routes/auth.js";
import { googleAuthRouter } from "./routes/google-auth.js";
import { brandsRouter } from "./routes/brands.js";
import { spotsRouter } from "./routes/spots.js";
import { profileRouter } from "./routes/profile.js";
import { achievementsRouter } from "./routes/achievements.js";
import { friendsRouter } from "./routes/friends.js";
import { usersRouter } from "./routes/users.js";
import { feedRouter } from "./routes/feed.js";
import { challengesRouter } from "./routes/challenges.js";
import { cronRouter } from "./routes/cron.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadDir = path.resolve(process.env.UPLOAD_DIR ?? path.join(__dirname, "..", "uploads"));
const adsDir = path.resolve(path.join(__dirname, "..", "ads"));
const AD_EXT = /\.(jpg|jpeg|png|gif|webp)$/i;

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL ?? "http://localhost:5173", credentials: true }));
app.use(passport.initialize());
app.use(express.json());

// Serve uploaded photos
app.use("/uploads", express.static(uploadDir));
// Serve ad images
app.use("/ads", express.static(adsDir));

app.get("/api/ads", (_req, res) => {
  try {
    const names = fs.existsSync(adsDir) ? fs.readdirSync(adsDir) : [];
    const urls = names
      .filter((name) => AD_EXT.test(name))
      .sort()
      .map((name) => `/ads/${encodeURIComponent(name)}`);
    res.json({ urls });
  } catch {
    res.json({ urls: [] });
  }
});

// Rate limit: auth (login/register) – beperkt brute-force
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 25,
  message: { error: "Te veel pogingen. Probeer over 15 minuten opnieuw." },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use("/api/auth", authLimiter);

// Rate limit: overige API – beperkt misbruik
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  message: { error: "Te veel requests. Probeer later opnieuw." },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use("/api", apiLimiter);

app.use("/api/auth", authRouter);
app.use("/api/auth/google", googleAuthRouter);
app.use("/api/brands", brandsRouter);
app.use("/api/spots", spotsRouter);
app.use("/api/profile", profileRouter);
app.use("/api/achievements", achievementsRouter);
app.use("/api/friends", friendsRouter);
app.use("/api/users", usersRouter);
app.use("/api/feed", feedRouter);
app.use("/api/challenges", challengesRouter);
app.use("/api/cron", cronRouter);

app.get("/api/health", (_req, res) => res.json({ ok: true }));

// In production (Docker): serve built client for SPA
const clientDist = path.resolve(process.env.CLIENT_DIST ?? path.join(__dirname, "..", "client-dist"));
if (process.env.NODE_ENV === "production" && fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get("*", (req, res) => {
    if (!req.path.startsWith("/api") && !req.path.startsWith("/uploads") && !req.path.startsWith("/ads")) {
      res.sendFile(path.join(clientDist, "index.html"));
    } else {
      res.status(404).end();
    }
  });
}

const PORT = Number(process.env.PORT) || 3001;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
