import { prisma } from "../lib/prisma.js";

/**
 * Returns the previous month in YYYY-MM format.
 * E.g. on 2025-03-01 returns "2025-02", on 2025-01-15 returns "2024-12".
 */
function getPreviousMonth(): string {
  const d = new Date();
  d.setDate(0); // go to last day of previous month
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  return `${y}-${m}`;
}

/**
 * Close the active challenge for the previous month: set status to closed,
 * compute top 3 by votes, write ChallengeResult, grant Monthly Spot Winner to #1.
 */
export async function closeMonthlyChallenge(): Promise<{ closed: boolean; challengeId?: string; month?: string }> {
  const month = getPreviousMonth();
  const challenge = await prisma.monthlyChallenge.findFirst({
    where: { month, status: "active" },
  });
  if (!challenge) {
    return { closed: false };
  }

  const submissions = await prisma.challengeSubmission.findMany({
    where: { challengeId: challenge.id },
    include: { _count: { select: { votes: true } }, user: { select: { id: true } } },
  });
  const sorted = submissions
    .map((s) => ({ submissionId: s.id, userId: s.userId, voteCount: s._count.votes }))
    .sort((a, b) => b.voteCount - a.voteCount);
  const top3 = sorted.slice(0, 3);

  await prisma.$transaction(async (tx) => {
    await tx.monthlyChallenge.update({
      where: { id: challenge.id },
      data: { status: "closed", closedAt: new Date() },
    });
    for (let i = 0; i < top3.length; i++) {
      await tx.challengeResult.upsert({
        where: { challengeId_rank: { challengeId: challenge.id, rank: i + 1 } },
        create: { challengeId: challenge.id, userId: top3[i].userId, rank: i + 1 },
        update: { userId: top3[i].userId },
      });
    }
    if (top3.length >= 1) {
      const achievement = await tx.achievement.findUnique({ where: { key: "monthly_spot_winner" } });
      if (achievement) {
        await tx.userAchievement.upsert({
          where: {
            userId_achievementId: { userId: top3[0].userId, achievementId: achievement.id },
          },
          create: { userId: top3[0].userId, achievementId: achievement.id },
          update: {},
        });
      }
    }
  });

  return { closed: true, challengeId: challenge.id, month };
}
