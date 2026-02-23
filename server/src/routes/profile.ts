import { Router } from "express";
import path from "node:path";
import bcrypt from "bcryptjs";
import { prisma } from "../lib/prisma.js";
import { requireAuth, type AuthRequest } from "../middleware/auth.js";
import { upload } from "../config/upload.js";
import { validateUsername } from "../lib/username.js";

export const profileRouter = Router();

profileRouter.use(requireAuth);

// Get my profile + stats + featured spot(s)
profileRouter.get("/", async (req: AuthRequest, res) => {
  const userId = req.userId!;
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, email: true, username: true, name: true, avatarUrl: true, isPremium: true, createdAt: true },
  });
  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }
  const [totalSpots, followerCount, followingCount, featuredSpots, monthlyWins] = await Promise.all([
    prisma.spot.count({ where: { userId } }),
    prisma.follow.count({ where: { followingId: userId } }),
    prisma.follow.count({ where: { followerId: userId } }),
    prisma.spot.findMany({
      where: { userId, isFeatured: true },
      orderBy: { createdAt: "desc" },
      include: { model: { include: { brand: true } } },
    }),
    prisma.challengeResult.groupBy({
      by: ["rank"],
      where: { userId },
      _count: { rank: true },
    }),
  ]);
  const winsFirst = monthlyWins.find((r) => r.rank === 1)?._count?.rank ?? 0;
  const winsSecond = monthlyWins.find((r) => r.rank === 2)?._count?.rank ?? 0;
  const winsThird = monthlyWins.find((r) => r.rank === 3)?._count?.rank ?? 0;
  res.json({
    user: { ...user, monthlyWinsFirst: winsFirst, monthlyWinsSecond: winsSecond, monthlyWinsThird: winsThird },
    totalSpots,
    followerCount,
    followingCount,
    featuredSpots,
  });
});

const DREAM_GARAGE_LABEL_KEYS = ["dailyDriver", "sportscar", "familyCar", "trackCar", "oldtimer", "freeChoice"] as const;

// Get my dream garage + my spots for picker
profileRouter.get("/dream-garage", async (req: AuthRequest, res) => {
  const userId = req.userId!;
  const [slots, mySpots] = await Promise.all([
    prisma.dreamGarageSlot.findMany({
      where: { userId },
      include: {
        spot: {
          include: { model: { include: { brand: true } } },
        },
      },
      orderBy: { slot: "asc" },
    }),
    prisma.spot.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      include: { model: { include: { brand: true } } },
    }),
  ]);
  const slotMap = new Map(slots.map((s) => [s.slot, s]));
  const slotsResult = [1, 2, 3, 4, 5, 6].map((slot) => {
    const row = slotMap.get(slot);
    const spot = row?.spot
      ? {
          id: row.spot.id,
          photoPath: row.spot.photoPath,
          year: row.spot.year,
          location: row.spot.location,
          model: {
            nameNl: row.spot.model.nameNl,
            nameEn: row.spot.model.nameEn,
            brand: { nameNl: row.spot.model.brand.nameNl, nameEn: row.spot.model.brand.nameEn },
          },
        }
      : null;
    return { slot, labelKey: DREAM_GARAGE_LABEL_KEYS[slot - 1], spot };
  });
  const mySpotsDto = mySpots.map((s) => ({
    id: s.id,
    photoPath: s.photoPath,
    year: s.year,
    location: s.location,
    model: { nameNl: s.model.nameNl, nameEn: s.model.nameEn, brand: { nameNl: s.model.brand.nameNl, nameEn: s.model.brand.nameEn } },
  }));
  res.json({ slots: slotsResult, mySpots: mySpotsDto });
});

// Update my dream garage
profileRouter.put("/dream-garage", async (req: AuthRequest, res) => {
  const userId = req.userId!;
  const body = req.body as { slots?: Record<number, string | null> };
  const slotsInput = body.slots;
  if (!slotsInput || typeof slotsInput !== "object") {
    res.status(400).json({ error: "slots object required (1-6: spotId or null)" });
    return;
  }
  const mySpotIds = new Set(
    (await prisma.spot.findMany({ where: { userId }, select: { id: true } })).map((s) => s.id)
  );
  const assignedSpotIds: string[] = [];
  for (let slot = 1; slot <= 6; slot++) {
    const value = slotsInput[slot];
    if (value !== undefined && value !== null) {
      if (!mySpotIds.has(value)) {
        res.status(403).json({ error: "You can only assign your own spots" });
        return;
      }
      assignedSpotIds.push(String(value));
    }
  }
  const uniqueSpotIds = new Set(assignedSpotIds);
  if (uniqueSpotIds.size !== assignedSpotIds.length) {
    res.status(400).json({ error: "Each spot can only be used once in your dream garage" });
    return;
  }
  for (let slot = 1; slot <= 6; slot++) {
    const spotId = slotsInput[slot] === null || slotsInput[slot] === undefined ? null : String(slotsInput[slot]);
    await prisma.dreamGarageSlot.upsert({
      where: { userId_slot: { userId, slot } },
      create: { userId, slot, spotId },
      update: { spotId },
    });
  }
  const slots = await prisma.dreamGarageSlot.findMany({
    where: { userId },
    include: {
      spot: {
        include: { model: { include: { brand: true } } },
      },
    },
    orderBy: { slot: "asc" },
  });
  const slotMap = new Map(slots.map((s) => [s.slot, s]));
  const slotsResult = [1, 2, 3, 4, 5, 6].map((slot) => {
    const row = slotMap.get(slot);
    const spot = row?.spot
      ? {
          id: row.spot.id,
          photoPath: row.spot.photoPath,
          year: row.spot.year,
          location: row.spot.location,
          model: {
            nameNl: row.spot.model.nameNl,
            nameEn: row.spot.model.nameEn,
            brand: { nameNl: row.spot.model.brand.nameNl, nameEn: row.spot.model.brand.nameEn },
          },
        }
      : null;
    return { slot, labelKey: DREAM_GARAGE_LABEL_KEYS[slot - 1], spot };
  });
  res.json({ slots: slotsResult });
});

// Upload avatar image
profileRouter.post("/avatar", upload.single("avatar"), async (req: AuthRequest, res) => {
  const userId = req.userId!;
  const file = req.file;
  if (!file) {
    res.status(400).json({ error: "Image is required" });
    return;
  }
  const avatarUrl = "/uploads/" + (file.filename || path.basename(file.path));
  const user = await prisma.user.update({
    where: { id: userId },
    data: { avatarUrl },
    select: { id: true, email: true, username: true, name: true, avatarUrl: true, isPremium: true },
  });
  res.json(user);
});

// Update profile (username, name, email, avatar, password)
profileRouter.patch("/", async (req: AuthRequest, res) => {
  const userId = req.userId!;
  const body = req.body as { username?: string; name?: string; email?: string; avatarUrl?: string; currentPassword?: string; newPassword?: string };

  const existing = await prisma.user.findUnique({ where: { id: userId } });
  if (!existing) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  const updates: { username?: string; name?: string; email?: string; avatarUrl?: string; passwordHash?: string } = {};

  if (typeof body.username === "string") {
    const usernameResult = validateUsername(body.username);
    if (!usernameResult.ok) {
      res.status(400).json({ error: usernameResult.error });
      return;
    }
    const taken = await prisma.user.findUnique({ where: { username: usernameResult.value } });
    if (taken && taken.id !== userId) {
      res.status(409).json({ error: "Username is already taken" });
      return;
    }
    updates.username = usernameResult.value;
  }
  if (typeof body.name === "string") {
    updates.name = body.name.trim() || undefined;
  }
  if (typeof body.avatarUrl === "string") {
    updates.avatarUrl = body.avatarUrl || undefined;
  }

  if (typeof body.email === "string") {
    const email = body.email.trim().toLowerCase();
    if (!email) {
      res.status(400).json({ error: "Email is required" });
      return;
    }
    const taken = await prisma.user.findUnique({ where: { email } });
    if (taken && taken.id !== userId) {
      res.status(409).json({ error: "Email already in use" });
      return;
    }
    updates.email = email;
  }

  if (typeof body.newPassword === "string" && body.newPassword.length > 0) {
    if (!existing.passwordHash) {
      res.status(400).json({ error: "Set a password first or use your login provider to sign in" });
      return;
    }
    const currentPassword = body.currentPassword;
    if (!currentPassword) {
      res.status(400).json({ error: "Current password required to set a new password" });
      return;
    }
    const valid = await bcrypt.compare(currentPassword, existing.passwordHash);
    if (!valid) {
      res.status(401).json({ error: "Current password is incorrect" });
      return;
    }
    if (body.newPassword.length < 6) {
      res.status(400).json({ error: "New password must be at least 6 characters" });
      return;
    }
    updates.passwordHash = await bcrypt.hash(body.newPassword, 10);
  }

  const user = await prisma.user.update({
    where: { id: userId },
    data: updates,
    select: { id: true, email: true, username: true, name: true, avatarUrl: true, isPremium: true },
  });
  res.json(user);
});
