import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { requireAuth, requireAdmin, type AuthRequest } from "../middleware/auth.js";

export const challengesRouter = Router();

const LEADERBOARD_TOP = 25;

function getCurrentMonth(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  return `${y}-${m}`;
}

// List challenges: active + last 12 months
challengesRouter.get("/", requireAuth, async (req: AuthRequest, res) => {
  const currentMonth = getCurrentMonth();
  const challenges = await prisma.monthlyChallenge.findMany({
    where: {
      month: { gte: `${new Date().getFullYear() - 1}-01` },
    },
    orderBy: { month: "desc" },
    take: 13,
    include: {
      model: { include: { brand: { select: { id: true, slug: true, nameNl: true, nameEn: true } } } },
      _count: { select: { submissions: true } },
    },
  });
  const list = challenges.map((c) => ({
    id: c.id,
    month: c.month,
    status: c.status,
    model: {
      id: c.model.id,
      nameNl: c.model.nameNl,
      nameEn: c.model.nameEn,
      brand: c.model.brand,
    },
    submissionCount: c._count.submissions,
    isCurrent: c.month === currentMonth && c.status === "active",
  }));
  res.json({ challenges: list });
});

// Get one challenge with leaderboard (top 25), my submission, my vote
challengesRouter.get("/:id", requireAuth, async (req: AuthRequest, res) => {
  const userId = req.userId!;
  const id = req.params.id;
  const challenge = await prisma.monthlyChallenge.findUnique({
    where: { id },
    include: {
      model: { include: { brand: { select: { id: true, slug: true, nameNl: true, nameEn: true } } } },
      results: { include: { user: { select: { id: true, username: true, name: true, avatarUrl: true } } } },
    },
  });
  if (!challenge) {
    res.status(404).json({ error: "Challenge not found" });
    return;
  }

  const [submissionsWithVotes, mySubmission, myVote] = await Promise.all([
    prisma.challengeSubmission.findMany({
      where: { challengeId: id },
      include: {
        spot: { select: { id: true, photoPath: true, year: true, location: true } },
        user: { select: { id: true, username: true, name: true, avatarUrl: true } },
        _count: { select: { votes: true } },
      },
      orderBy: { createdAt: "asc" },
    }),
    prisma.challengeSubmission.findUnique({
      where: { challengeId_userId: { challengeId: id, userId } },
      include: {
        spot: { include: { model: { include: { brand: true } } } },
      },
    }),
    prisma.challengeVote.findUnique({
      where: { challengeId_userId: { challengeId: id, userId } },
      select: { submissionId: true },
    }),
  ]);

  const withVoteCount = submissionsWithVotes.map((s) => ({
    id: s.id,
    spotId: s.spotId,
    voteCount: s._count.votes,
    spot: s.spot,
    user: s.user,
    createdAt: s.createdAt,
  }));
  withVoteCount.sort((a, b) => b.voteCount - a.voteCount);
  const leaderboard = withVoteCount.slice(0, LEADERBOARD_TOP);

  const top3Results = challenge.results
    .sort((a, b) => a.rank - b.rank)
    .map((r) => ({ rank: r.rank, user: r.user }));

  res.json({
    id: challenge.id,
    month: challenge.month,
    status: challenge.status,
    closedAt: challenge.closedAt,
    model: {
      id: challenge.model.id,
      nameNl: challenge.model.nameNl,
      nameEn: challenge.model.nameEn,
      brand: challenge.model.brand,
    },
    leaderboard,
    top3Results,
    mySubmission: mySubmission
      ? {
          id: mySubmission.id,
          spotId: mySubmission.spotId,
          spot: mySubmission.spot,
        }
      : null,
    myVoteSubmissionId: myVote?.submissionId ?? null,
  });
});

// Create challenge (admin only)
challengesRouter.post("/", requireAuth, requireAdmin, async (req: AuthRequest, res) => {
  const body = req.body as { modelId?: string; month?: string };
  const modelId = body.modelId;
  if (!modelId || typeof modelId !== "string") {
    res.status(400).json({ error: "modelId is required" });
    return;
  }
  const model = await prisma.model.findUnique({ where: { id: modelId } });
  if (!model) {
    res.status(400).json({ error: "Invalid modelId" });
    return;
  }
  const month = typeof body.month === "string" && /^\d{4}-\d{2}$/.test(body.month) ? body.month : getCurrentMonth();
  const existing = await prisma.monthlyChallenge.findUnique({ where: { month } });
  if (existing) {
    res.status(409).json({ error: "A challenge already exists for this month" });
    return;
  }
  const challenge = await prisma.monthlyChallenge.create({
    data: { modelId, month, status: "active" },
    include: { model: { include: { brand: { select: { nameNl: true, nameEn: true } } } } },
  });
  res.status(201).json({
    id: challenge.id,
    month: challenge.month,
    status: challenge.status,
    model: { id: challenge.model.id, nameNl: challenge.model.nameNl, nameEn: challenge.model.nameEn, brand: challenge.model.brand },
  });
});

// Submit spot to challenge
challengesRouter.post("/:id/submit", requireAuth, async (req: AuthRequest, res) => {
  const userId = req.userId!;
  const challengeId = req.params.id;
  const body = req.body as { spotId?: string };
  const spotId = body.spotId;
  if (!spotId || typeof spotId !== "string") {
    res.status(400).json({ error: "spotId is required" });
    return;
  }
  const challenge = await prisma.monthlyChallenge.findUnique({ where: { id: challengeId } });
  if (!challenge) {
    res.status(404).json({ error: "Challenge not found" });
    return;
  }
  if (challenge.status !== "active") {
    res.status(400).json({ error: "Challenge is not active" });
    return;
  }
  const spot = await prisma.spot.findFirst({ where: { id: spotId, userId } });
  if (!spot) {
    res.status(403).json({ error: "Spot not found or not yours" });
    return;
  }
  if (spot.modelId !== challenge.modelId) {
    res.status(400).json({ error: "Spot must be of the challenge model" });
    return;
  }
  const existing = await prisma.challengeSubmission.findUnique({
    where: { challengeId_userId: { challengeId, userId } },
  });
  if (existing) {
    res.status(409).json({ error: "You already submitted a spot for this challenge" });
    return;
  }
  const submission = await prisma.challengeSubmission.create({
    data: { challengeId, spotId, userId },
    include: { spot: { include: { model: { include: { brand: true } } } } },
  });
  res.status(201).json({ submission: { id: submission.id, spotId: submission.spotId, spot: submission.spot } });
});

// Remove my submission
challengesRouter.delete("/:id/submit", requireAuth, async (req: AuthRequest, res) => {
  const userId = req.userId!;
  const challengeId = req.params.id;
  const challenge = await prisma.monthlyChallenge.findUnique({ where: { id: challengeId } });
  if (!challenge) {
    res.status(404).json({ error: "Challenge not found" });
    return;
  }
  if (challenge.status !== "active") {
    res.status(400).json({ error: "Challenge is not active" });
    return;
  }
  const deleted = await prisma.challengeSubmission.deleteMany({
    where: { challengeId, userId },
  });
  if (deleted.count === 0) {
    res.status(404).json({ error: "No submission found" });
    return;
  }
  res.status(204).send();
});

// Vote for a submission (one vote per user per challenge; can change vote)
challengesRouter.post("/:id/vote", requireAuth, async (req: AuthRequest, res) => {
  const userId = req.userId!;
  const challengeId = req.params.id;
  const body = req.body as { submissionId?: string };
  const submissionId = body.submissionId;
  if (!submissionId || typeof submissionId !== "string") {
    res.status(400).json({ error: "submissionId is required" });
    return;
  }
  const challenge = await prisma.monthlyChallenge.findUnique({ where: { id: challengeId } });
  if (!challenge) {
    res.status(404).json({ error: "Challenge not found" });
    return;
  }
  if (challenge.status !== "active") {
    res.status(400).json({ error: "Challenge is not active" });
    return;
  }
  const submission = await prisma.challengeSubmission.findFirst({
    where: { id: submissionId, challengeId },
  });
  if (!submission) {
    res.status(400).json({ error: "Submission not found or not in this challenge" });
    return;
  }
  await prisma.challengeVote.upsert({
    where: { challengeId_userId: { challengeId, userId } },
    create: { challengeId, userId, submissionId },
    update: { submissionId },
  });
  res.status(200).json({ submissionId });
});
