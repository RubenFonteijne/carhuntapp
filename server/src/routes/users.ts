import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { requireAuth, optionalAuth, type AuthRequest } from "../middleware/auth.js";
import { validateUsername } from "../lib/username.js";

export const usersRouter = Router();

// Check if username is available (for register when logged out, or profile edit when logged in)
usersRouter.get("/check-username", optionalAuth, async (req: AuthRequest, res) => {
  const raw = (req.query.username as string)?.trim();
  if (!raw) {
    res.status(400).json({ error: "Username required" });
    return;
  }
  const result = validateUsername(raw);
  if (!result.ok) {
    return res.json({ available: false, error: result.error });
  }
  const existing = await prisma.user.findUnique({ where: { username: result.value } });
  const currentUserId = req.userId;
  const isOwn = currentUserId && existing?.id === currentUserId;
  res.json({ available: !existing || !!isOwn, error: existing && !isOwn ? "Username is already taken" : undefined });
});

// Search users by username, name or email (min 2 chars)
usersRouter.get("/search", requireAuth, async (req: AuthRequest, res) => {
  const q = (req.query.q as string)?.trim();
  const userId = req.userId!;
  if (!q || q.length < 2) {
    res.json([]);
    return;
  }
  const term = `%${q.toLowerCase()}%`;
  const users = await prisma.user.findMany({
    where: {
      id: { not: userId },
      OR: [
        { username: { contains: term } },
        { name: { contains: term } },
        { email: { contains: term } },
      ],
    },
    select: { id: true, username: true, name: true, avatarUrl: true },
    take: 20,
  });
  res.json(users);
});

// Brand detail for a specific user (for viewing a friend's progress: /username/brands/audi)
usersRouter.get("/:username/brands/:brandSlug", requireAuth, async (req: AuthRequest, res) => {
  const username = (req.params.username as string)?.trim().toLowerCase();
  const brandSlug = (req.params.brandSlug as string)?.trim();
  const currentUserId = req.userId!;
  if (!username || !brandSlug) {
    res.status(400).json({ error: "Username and brand required" });
    return;
  }
  const user = await prisma.user.findUnique({
    where: { username },
    select: { id: true },
  });
  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }
  const userId = user.id;
  const brand = await prisma.brand.findFirst({
    where: { OR: [{ id: brandSlug }, { slug: brandSlug }] },
    include: {
      models: { orderBy: { sortOrder: "asc" }, select: { id: true, slug: true, nameNl: true, nameEn: true, bodyType: true } },
    },
  });
  if (!brand) {
    res.status(404).json({ error: "Brand not found" });
    return;
  }
  const userSpotsByModel = await prisma.spot.findMany({
    where: { userId, modelId: { in: brand.models.map((m) => m.id) } },
    select: { modelId: true, id: true, photoPath: true },
    orderBy: { createdAt: "desc" },
  });
  const spotsByModel = new Map<string, { id: string; photoPath: string }[]>();
  for (const s of userSpotsByModel) {
    const list = spotsByModel.get(s.modelId) ?? [];
    list.push({ id: s.id, photoPath: s.photoPath });
    spotsByModel.set(s.modelId, list);
  }
  const allSpotIds = [...spotsByModel.values()].flat().map((s) => s.id);
  let likeCountMap = new Map<string, number>();
  let myLikesSet = new Set<string>();
  if (allSpotIds.length > 0) {
    const likeCounts = await prisma.like.groupBy({
      by: ["spotId"],
      _count: { id: true },
      where: { spotId: { in: allSpotIds } },
    });
    likeCountMap = new Map(likeCounts.map((l) => [l.spotId, l._count.id]));
    const myLikes = await prisma.like.findMany({
      where: { spotId: { in: allSpotIds }, userId: currentUserId },
      select: { spotId: true },
    });
    myLikesSet = new Set(myLikes.map((l) => l.spotId));
  }
  const modelsWithSpotted = brand.models.map((m) => {
    const spots = (spotsByModel.get(m.id) ?? []).map((s) => ({
      ...s,
      likeCount: likeCountMap.get(s.id) ?? 0,
      likedByMe: myLikesSet.has(s.id),
    }));
    return {
      ...m,
      spotted: spots.length > 0,
      spots,
    };
  });
  res.json({
    id: brand.id,
    slug: brand.slug,
    nameNl: brand.nameNl,
    nameEn: brand.nameEn,
    models: modelsWithSpotted,
    totalModels: brand.models.length,
    spottedCount: modelsWithSpotted.filter((m) => m.spotted).length,
  });
});

const DREAM_GARAGE_LABEL_KEYS = ["dailyDriver", "sportscar", "familyCar", "trackCar", "oldtimer", "freeChoice"] as const;

// Dream garage by username (view any user's garage)
usersRouter.get("/:username/dream-garage", requireAuth, async (req: AuthRequest, res) => {
  const username = (req.params.username as string)?.trim().toLowerCase();
  if (!username) {
    res.status(400).json({ error: "Username required" });
    return;
  }
  const user = await prisma.user.findUnique({
    where: { username },
    select: { id: true, username: true, name: true, avatarUrl: true },
  });
  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }
  const slots = await prisma.dreamGarageSlot.findMany({
    where: { userId: user.id },
    include: {
      spot: {
        include: { model: { include: { brand: true } } },
      },
    },
    orderBy: { slot: "asc" },
  });
  const slotMap = new Map(slots.map((s) => [s.slot, s]));
  const result = [1, 2, 3, 4, 5, 6].map((slot) => {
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
  res.json({ user: { id: user.id, username: user.username, name: user.name, avatarUrl: user.avatarUrl }, slots: result });
});

// Public profile of a user by username or id (URL: /user/:username or legacy /user/:id)
usersRouter.get("/:usernameOrId/profile", requireAuth, async (req: AuthRequest, res) => {
  const param = (req.params.usernameOrId as string)?.trim();
  if (!param) {
    res.status(400).json({ error: "Username required" });
    return;
  }
  const user = await prisma.user.findFirst({
    where: param.length <= 30 && !param.includes(" ")
      ? { OR: [{ username: param.toLowerCase() }, { id: param }] }
      : { id: param },
    select: { id: true, username: true, name: true, avatarUrl: true },
  });
  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }
  const id = user.id;
  const [totalSpots, followerCount, followingCount, featuredSpots, monthlyWins] = await Promise.all([
    prisma.spot.count({ where: { userId: id } }),
    prisma.follow.count({ where: { followingId: id } }),
    prisma.follow.count({ where: { followerId: id } }),
    prisma.spot.findMany({
      where: { userId: id, isFeatured: true },
      orderBy: { createdAt: "desc" },
      include: { model: { include: { brand: true } } },
    }),
    prisma.challengeResult.groupBy({
      by: ["rank"],
      where: { userId: id },
      _count: { rank: true },
    }),
  ]);
  const winsFirst = monthlyWins.find((r) => r.rank === 1)?._count?.rank ?? 0;
  const winsSecond = monthlyWins.find((r) => r.rank === 2)?._count?.rank ?? 0;
  const winsThird = monthlyWins.find((r) => r.rank === 3)?._count?.rank ?? 0;
  const recentSpots = await prisma.spot.findMany({
    where: { userId: id },
    orderBy: { createdAt: "desc" },
    take: 30,
    include: { model: { include: { brand: true } } },
  });
  const brands = await prisma.brand.findMany({
    orderBy: { nameNl: "asc" },
    include: {
      models: { orderBy: { sortOrder: "asc" }, select: { id: true } },
    },
  });
  const spotModelIds = await prisma.spot.findMany({
    where: { userId: id },
    select: { modelId: true },
    distinct: ["modelId"],
  });
  const spottedSet = new Set(spotModelIds.map((s) => s.modelId));
  const brandProgress = brands.map((brand) => {
    const total = brand.models.length;
    const spotted = brand.models.filter((m) => spottedSet.has(m.id)).length;
    const percentage = total > 0 ? Math.round((spotted / total) * 100) : 0;
    return {
      id: brand.id,
      slug: brand.slug,
      nameNl: brand.nameNl,
      nameEn: brand.nameEn,
      totalModels: total,
      spottedCount: spotted,
      percentage,
      isComplete: total > 0 && spotted === total,
    };
  });
  res.json({
    user: {
      id: user.id,
      username: user.username,
      name: user.name,
      avatarUrl: user.avatarUrl,
      monthlyWinsFirst: winsFirst,
      monthlyWinsSecond: winsSecond,
      monthlyWinsThird: winsThird,
    },
    totalSpots,
    followerCount,
    followingCount,
    featuredSpots: featuredSpots.map((s) => ({
      id: s.id,
      photoPath: s.photoPath,
      year: s.year,
      location: s.location,
      model: { nameNl: s.model.nameNl, nameEn: s.model.nameEn, brand: { nameNl: s.model.brand.nameNl, nameEn: s.model.brand.nameEn, slug: s.model.brand.slug } },
    })),
    recentSpots: recentSpots.map((s) => ({
      id: s.id,
      photoPath: s.photoPath,
      year: s.year,
      location: s.location,
      model: { id: s.model.id, nameNl: s.model.nameNl, nameEn: s.model.nameEn, brand: { nameNl: s.model.brand.nameNl, nameEn: s.model.brand.nameEn, slug: s.model.brand.slug } },
    })),
    brandProgress,
  });
});
