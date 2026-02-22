import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { requireAuth, type AuthRequest } from "../middleware/auth.js";

export const brandsRouter = Router();

// List all brands with model count (public)
brandsRouter.get("/", async (_req, res) => {
  const brands = await prisma.brand.findMany({
    orderBy: { nameNl: "asc" },
    include: {
      models: { orderBy: { sortOrder: "asc" }, select: { id: true, slug: true, nameNl: true, nameEn: true, bodyType: true } },
    },
  });
  res.json(brands);
});

// List brands with progress % for current user
brandsRouter.get("/progress", requireAuth, async (req: AuthRequest, res) => {
  const userId = req.userId!;
  const brands = await prisma.brand.findMany({
    orderBy: { nameNl: "asc" },
    include: {
      models: { orderBy: { sortOrder: "asc" }, select: { id: true, slug: true, nameNl: true, nameEn: true, bodyType: true } },
    },
  });
  const spotModelIds = await prisma.spot.findMany({
    where: { userId },
    select: { modelId: true },
    distinct: ["modelId"],
  });
  const spottedSet = new Set(spotModelIds.map((s) => s.modelId));

  const progress = brands.map((brand) => {
    const total = brand.models.length;
    const spotted = brand.models.filter((m) => spottedSet.has(m.id)).length;
    const percentage = total > 0 ? Math.round((spotted / total) * 100) : 0;
    return {
      ...brand,
      totalModels: total,
      spottedCount: spotted,
      percentage,
      isComplete: total > 0 && spotted === total,
    };
  });

  res.json(progress);
});

// Get one brand by id or slug, with models and spotted status for current user
brandsRouter.get("/:idOrSlug", requireAuth, async (req: AuthRequest, res) => {
  const userId = req.userId!;
  const idOrSlug = req.params.idOrSlug;
  const brand = await prisma.brand.findFirst({
    where: { OR: [{ id: idOrSlug }, { slug: idOrSlug }] },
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
      where: { spotId: { in: allSpotIds }, userId },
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
