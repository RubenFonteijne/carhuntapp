import { prisma } from "../lib/prisma.js";

const MAX_FEATURED_FREE = 1;

export async function checkAndGrantAchievements(userId: string): Promise<string[]> {
  const granted: string[] = [];
  const spots = await prisma.spot.findMany({
    where: { userId },
    include: { model: { include: { brand: true } } },
    orderBy: { createdAt: "asc" },
  });
  const totalSpots = spots.length;
  const distinctBrandIds = new Set(spots.map((s) => s.model.brandId));
  const brandIds = Array.from(distinctBrandIds);

  // Per-brand completion: count how many models per brand the user has spotted
  const modelIdsSpotted = new Set(spots.map((s) => s.modelId));
  const brands = await prisma.brand.findMany({ include: { models: { select: { id: true } } } });
  const brandsAt100 = brands.filter(
    (b) => b.models.length > 0 && b.models.every((m) => modelIdsSpotted.has(m.id))
  ).length;

  const hasFeatured = spots.some((s) => s.isFeatured);

  // Night spotter: any spot added between 22:00 and 06:00 (next day)
  const hasNightSpot = spots.some((s) => {
    const h = new Date(s.createdAt).getHours();
    return h >= 22 || h < 6;
  });
  const hasEarlyBird = spots.some((s) => {
    const h = new Date(s.createdAt).getHours();
    return h >= 5 && h < 8;
  });

  // Streak: 7 consecutive days with at least one spot
  const dateStrings = [...new Set(spots.map((s) => new Date(s.createdAt).toDateString()))].sort();
  let hasStreak7 = false;
  if (dateStrings.length >= 7) {
    const dateSet = new Set(dateStrings);
    for (let i = 0; i <= dateStrings.length - 7; i++) {
      const start = new Date(dateStrings[i]);
      let consecutive = 0;
      for (let d = 0; d < 7; d++) {
        const d2 = new Date(start);
        d2.setDate(start.getDate() + d);
        if (dateSet.has(d2.toDateString())) consecutive++;
      }
      if (consecutive === 7) {
        hasStreak7 = true;
        break;
      }
    }
  }

  const checks: Array<{ key: string; condition: boolean }> = [
    { key: "first_spot", condition: totalSpots >= 1 },
    { key: "spots_10", condition: totalSpots >= 10 },
    { key: "spots_50", condition: totalSpots >= 50 },
    { key: "spots_100", condition: totalSpots >= 100 },
    { key: "brands_5", condition: brandIds.length >= 5 },
    { key: "brand_100", condition: brandsAt100 >= 1 },
    { key: "brands_3_100", condition: brandsAt100 >= 3 },
    { key: "streak_7", condition: hasStreak7 },
    { key: "featured_spot", condition: hasFeatured },
    { key: "night_spotter", condition: hasNightSpot },
    { key: "early_bird", condition: hasEarlyBird },
  ];

  for (const { key, condition } of checks) {
    if (!condition) continue;
    const achievement = await prisma.achievement.findUnique({ where: { key } });
    if (!achievement) continue;
    const existing = await prisma.userAchievement.findUnique({
      where: { userId_achievementId: { userId, achievementId: achievement.id } },
    });
    if (existing) continue;
    await prisma.userAchievement.create({
      data: { userId, achievementId: achievement.id },
    });
    granted.push(key);
  }

  return granted;
}

export function getMaxFeatured(isPremium: boolean): number {
  return isPremium ? 5 : MAX_FEATURED_FREE;
}
