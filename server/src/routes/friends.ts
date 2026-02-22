import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { requireAuth, type AuthRequest } from "../middleware/auth.js";

export const friendsRouter = Router();

friendsRouter.use(requireAuth);

// List users I follow
friendsRouter.get("/", async (req: AuthRequest, res) => {
  const userId = req.userId!;
  const follows = await prisma.follow.findMany({
    where: { followerId: userId },
    include: {
      following: {
        select: { id: true, username: true, name: true, avatarUrl: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });
  const users = follows.map((f) => f.following);
  res.json(users);
});

// Follow a user
friendsRouter.post("/:userId", async (req: AuthRequest, res) => {
  const followerId = req.userId!;
  const followingId = req.params.userId;
  if (followerId === followingId) {
    res.status(400).json({ error: "Cannot follow yourself" });
    return;
  }
  const target = await prisma.user.findUnique({ where: { id: followingId } });
  if (!target) {
    res.status(404).json({ error: "User not found" });
    return;
  }
  await prisma.follow.upsert({
    where: {
      followerId_followingId: { followerId, followingId },
    },
    create: { followerId, followingId },
    update: {},
  });
  res.status(201).json({ id: target.id, username: target.username, name: target.name, avatarUrl: target.avatarUrl });
});

// Unfollow a user
friendsRouter.delete("/:userId", async (req: AuthRequest, res) => {
  const followerId = req.userId!;
  const followingId = req.params.userId;
  await prisma.follow.deleteMany({
    where: { followerId, followingId },
  });
  res.status(204).send();
});
