import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth/options';
import prisma from '@/lib/prisma';

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const profile = await prisma.creatorProfile.findUnique({
    where: { userId: session.user.id }
  });

  if (!profile) {
    return NextResponse.json({ metrics: null });
  }

  const [recentFairness, fairnessHistory, biasReports, collaborations] = await Promise.all([
    prisma.fairnessMetric.findFirst({
      where: { profileId: profile.id },
      orderBy: { recordedAt: 'desc' }
    }),
    prisma.fairnessMetric.findMany({
      where: { profileId: profile.id },
      orderBy: { recordedAt: 'desc' },
      take: 24
    }),
    prisma.biasReport.groupBy({
      by: ['status'],
      where: { userId: session.user.id },
      _count: true
    }),
    prisma.collaboration.findMany({
      where: {
        OR: [{ ownerId: session.user.id }, { partnerId: session.user.id }]
      },
      select: {
        status: true,
        successIndicators: true
      }
    })
  ]);

  const fairnessTrend = fairnessHistory
    .slice(0, 12)
    .reverse()
    .map((snapshot) => ({
      recordedAt: snapshot.recordedAt,
      score: snapshot.score,
      biasRisk: snapshot.biasRisk,
      diversityScore: snapshot.diversityScore
    }));

  const biasStatusMap = biasReports.reduce<Record<string, number>>((acc, entry) => {
    acc[entry.status] = entry._count;
    return acc;
  }, {});

  return NextResponse.json({
    metrics: {
      latest: recentFairness,
      trend: fairnessTrend,
      biasReports: biasStatusMap,
      collaborations
    }
  });
}
