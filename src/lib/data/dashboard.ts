import prisma from '@/lib/prisma';
import { computeMatchesForUser } from '@/lib/matching/engine';

export async function getDashboardData(userId: string) {
  const [profile, collaborations, fairnessMetrics, biasReports] = await Promise.all([
    prisma.creatorProfile.findUnique({
      where: { userId },
      include: { user: true }
    }),
    prisma.collaboration.findMany({
      where: {
        OR: [{ ownerId: userId }, { partnerId: userId }]
      },
      include: {
        match: {
          include: {
            creatorA: true,
            creatorB: true
          }
        },
        analyticsSnapshots: {
          orderBy: { recordedAt: 'desc' },
          take: 3
        }
      },
      orderBy: { updatedAt: 'desc' },
      take: 6
    }),
    prisma.fairnessMetric.findMany({
      where: { profile: { userId } },
      orderBy: { recordedAt: 'desc' },
      take: 12
    }),
    prisma.biasReport.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 5
    })
  ]);

  const matches = await computeMatchesForUser(userId);

  return {
    profile,
    matches,
    collaborations,
    fairness: fairnessMetrics,
    biasReports
  };
}
