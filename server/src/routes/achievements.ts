import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { requireAuth, type AuthRequest } from "../middleware/auth.js";

export const achievementsRouter = Router();

// List all achievements with unlock status for current user
achievementsRouter.get("/", requireAuth, async (req: AuthRequest, res) => {
  const userId = req.userId!;
  const achievements = await prisma.achievement.findMany({
    orderBy: { sortOrder: "asc" },
  });
  const unlocked = await prisma.userAchievement.findMany({
    where: { userId },
    select: { achievementId: true, unlockedAt: true },
  });
  const unlockedMap = new Map(unlocked.map((u) => [u.achievementId, u.unlockedAt]));
  const list = achievements.map((a) => ({
    ...a,
    unlocked: unlockedMap.has(a.id),
    unlockedAt: unlockedMap.get(a.id) ?? null,
  }));
  res.json(list);
});

// Reset all achievements for current user (dev only)
achievementsRouter.post("/reset", requireAuth, async (req: AuthRequest, res) => {
  const userId = req.userId!;
  await prisma.userAchievement.deleteMany({ where: { userId } });
  res.json({ ok: true });
});
