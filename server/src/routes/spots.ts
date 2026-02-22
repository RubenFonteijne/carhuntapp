import { Router } from "express";
import path from "node:path";
import { prisma } from "../lib/prisma.js";
import { requireAuth, type AuthRequest } from "../middleware/auth.js";
import { upload } from "../config/upload.js";
import { checkAndGrantAchievements, getMaxFeatured } from "../services/achievements.js";

export const spotsRouter = Router();

spotsRouter.use(requireAuth);

// Create spot (multipart: photo + fields)
spotsRouter.post(
  "/",
  upload.single("photo"),
  async (req: AuthRequest, res) => {
    const userId = req.userId!;
    const file = req.file;
    if (!file) {
      res.status(400).json({ error: "Photo is required" });
      return;
    }
    const body = req.body as {
      modelId?: string;
      year?: number;
      location?: string;
      latitude?: number;
      longitude?: number;
      hasWrapStickers?: string;
      color?: string;
      bodyType?: string;
      dateSpotted?: string;
      notes?: string;
    };
    const modelId = body.modelId;
    if (!modelId) {
      res.status(400).json({ error: "modelId is required" });
      return;
    }
    const model = await prisma.model.findUnique({ where: { id: modelId } });
    if (!model) {
      res.status(400).json({ error: "Invalid modelId" });
      return;
    }
    const photoPath = "/uploads/" + (file.filename || path.basename(file.path));
    const spot = await prisma.spot.create({
      data: {
        userId,
        modelId,
        photoPath,
        year: (() => {
          if (body.year == null || body.year === "") return null;
          const n = Number(body.year);
          if (Number.isNaN(n) || n <= 0) return null;
          return n;
        })(),
        location: body.location ?? null,
        latitude: body.latitude != null ? Number(body.latitude) : null,
        longitude: body.longitude != null ? Number(body.longitude) : null,
        hasWrapStickers: body.hasWrapStickers === "true" || body.hasWrapStickers === "1",
        color: body.color ?? null,
        bodyType: body.bodyType ?? null,
        dateSpotted: body.dateSpotted ? new Date(body.dateSpotted) : new Date(),
        notes: body.notes ?? null,
      },
      include: { model: { include: { brand: true } } },
    });
    const granted = await checkAndGrantAchievements(userId);
    res.status(201).json({ spot, newAchievements: granted });
  }
);

// List my spots (paginated)
spotsRouter.get("/", async (req: AuthRequest, res) => {
  const userId = req.userId!;
  const limit = Math.min(Number(req.query.limit) || 20, 100);
  const cursor = req.query.cursor as string | undefined;
  const spots = await prisma.spot.findMany({
    where: { userId },
    take: limit + 1,
    ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
    orderBy: { createdAt: "desc" },
    include: {
      model: { include: { brand: true } },
      _count: { select: { likes: true } },
      likes: { where: { userId }, select: { id: true } },
    },
  });
  const nextCursor = spots.length > limit ? spots[limit - 1]?.id : null;
  const serialized = spots.slice(0, limit).map((s) => {
    const { _count, likes, ...spot } = s;
    return { ...spot, likeCount: _count.likes, likedByMe: likes.length > 0 };
  });
  res.json({ spots: serialized, nextCursor });
});

// Reset all spots for current user (dev only)
spotsRouter.post("/reset", async (req: AuthRequest, res) => {
  const userId = req.userId!;
  await prisma.spot.deleteMany({ where: { userId } });
  res.json({ ok: true });
});

// Toggle like on a spot (any user's spot)
spotsRouter.post("/:id/like", async (req: AuthRequest, res) => {
  const userId = req.userId!;
  const spotId = req.params.id;
  const spot = await prisma.spot.findUnique({ where: { id: spotId } });
  if (!spot) {
    res.status(404).json({ error: "Spot not found" });
    return;
  }
  const existing = await prisma.like.findUnique({
    where: { spotId_userId: { spotId, userId } },
  });
  if (existing) {
    await prisma.like.delete({ where: { id: existing.id } });
    const likeCount = await prisma.like.count({ where: { spotId } });
    return res.json({ liked: false, likeCount });
  }
  await prisma.like.create({ data: { spotId, userId } });
  const likeCount = await prisma.like.count({ where: { spotId } });
  return res.json({ liked: true, likeCount });
});

// Get one spot (my spots only)
spotsRouter.get("/:id", async (req: AuthRequest, res) => {
  const userId = req.userId!;
  const spot = await prisma.spot.findFirst({
    where: { id: req.params.id, userId },
    include: {
      model: { include: { brand: true } },
      _count: { select: { likes: true } },
      likes: { where: { userId }, select: { id: true } },
    },
  });
  if (!spot) {
    res.status(404).json({ error: "Spot not found" });
    return;
  }
  const { _count, likes, ...rest } = spot;
  res.json({ ...rest, likeCount: _count.likes, likedByMe: likes.length > 0 });
});

// Set featured (toggle or set one)
spotsRouter.patch("/:id/featured", async (req: AuthRequest, res) => {
  const userId = req.userId!;
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { isPremium: true } });
  const maxFeatured = getMaxFeatured(user?.isPremium ?? false);
  const spot = await prisma.spot.findFirst({ where: { id: req.params.id, userId } });
  if (!spot) {
    res.status(404).json({ error: "Spot not found" });
    return;
  }
  const featured = req.body.featured === true || req.body.featured === "true";
  if (featured) {
    const currentFeatured = await prisma.spot.count({ where: { userId, isFeatured: true } });
    if (currentFeatured >= maxFeatured && !spot.isFeatured) {
      res.status(400).json({ error: `Maximum ${maxFeatured} featured spot(s). Upgrade for more.` });
      return;
    }
    // Unset other featured spots so we stay within limit (free = 1)
    await prisma.spot.updateMany({
      where: { userId, isFeatured: true, id: { not: spot.id } },
      data: { isFeatured: false },
    });
    await prisma.spot.update({ where: { id: spot.id }, data: { isFeatured: true } });
  } else {
    await prisma.spot.update({ where: { id: spot.id }, data: { isFeatured: false } });
  }
  const updated = await prisma.spot.findUnique({
    where: { id: spot.id },
    include: { model: { include: { brand: true } } },
  });
  const granted = await checkAndGrantAchievements(userId);
  res.json({ spot: updated, newAchievements: granted });
});

// Delete spot
spotsRouter.delete("/:id", async (req: AuthRequest, res) => {
  const userId = req.userId!;
  const spot = await prisma.spot.findFirst({ where: { id: req.params.id, userId } });
  if (!spot) {
    res.status(404).json({ error: "Spot not found" });
    return;
  }
  await prisma.spot.delete({ where: { id: spot.id } });
  res.status(204).send();
});
