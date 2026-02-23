import { Router } from "express";
import { closeMonthlyChallenge } from "../services/closeMonthlyChallenge.js";

export const cronRouter = Router();

const CRON_SECRET = process.env.CRON_SECRET;

cronRouter.post("/close-monthly-challenge", (req, res) => {
  const secret = req.headers["x-cron-secret"] ?? req.query.secret;
  if (!CRON_SECRET || secret !== CRON_SECRET) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  closeMonthlyChallenge()
    .then((result) => {
      res.json(result);
    })
    .catch((err) => {
      console.error("closeMonthlyChallenge error:", err);
      res.status(500).json({ error: "Failed to close challenge" });
    });
});
