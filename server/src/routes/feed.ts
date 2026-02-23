import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { requireAuth, type AuthRequest } from "../middleware/auth.js";

export const feedRouter = Router();

feedRouter.use(requireAuth);

const feedLimit = 20;

function buildFeedInclude(currentUserId: string) {
  return {
    user: { select: { id: true, username: true, name: true, avatarUrl: true } },
    model: { include: { brand: true } },
    _count: { select: { likes: true } },
    likes: { where: { userId: currentUserId }, select: { id: true } },
  };
}

function toFeedItem(
  spot: {
    _count: { likes: number };
    likes: { id: string }[];
    [k: string]: unknown;
  }
) {
  const { _count, likes, ...rest } = spot;
  return {
    ...rest,
    likeCount: _count.likes,
    likedByMe: likes.length > 0,
  };
}

// GET /api/feed – single chronological timeline (own + following + popular mixed, newest first)
feedRouter.get("/", async (req: AuthRequest, res) => {
  const userId = req.userId!;

  const follows = await prisma.follow.findMany({
    where: { followerId: userId },
    select: { followingId: true },
  });
  const followingIds = follows.map((f) => f.followingId);
  const includeWithMe = buildFeedInclude(userId);
  const excludeIds = [userId, ...followingIds];

  const [ownSpots, followingSpots, otherSpots] = await Promise.all([
    prisma.spot.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: feedLimit * 2,
      include: includeWithMe,
    }),
    followingIds.length === 0
      ? []
      : prisma.spot.findMany({
          where: { userId: { in: followingIds } },
          orderBy: { createdAt: "desc" },
          take: feedLimit * 2,
          include: includeWithMe,
        }),
    prisma.spot.findMany({
      where: { userId: { notIn: excludeIds } },
      orderBy: { createdAt: "desc" },
      take: feedLimit * 2,
      include: includeWithMe,
    }),
  ]);

  type WithSource = ReturnType<typeof toFeedItem> & { source: "own" | "following" | "popular" | "other" };
  const withSource = (list: ReturnType<typeof toFeedItem>[], source: "own" | "following" | "popular"): WithSource[] =>
    list.map((item) => ({ ...item, source }));
  const otherItems = otherSpots.map(toFeedItem).map((item) => ({
    ...item,
    source: (item.likeCount >= 100 ? "popular" : "other") as "popular" | "other",
  }));

  const merged: WithSource[] = [
    ...withSource(ownSpots.map(toFeedItem), "own"),
    ...withSource(followingSpots.map(toFeedItem), "following"),
    ...otherItems,
  ]
    .sort((a, b) => new Date((b as unknown as { createdAt: Date }).createdAt).getTime() - new Date((a as unknown as { createdAt: Date }).createdAt).getTime())
    .slice(0, feedLimit * 3);

  res.json({ feed: merged });
});
