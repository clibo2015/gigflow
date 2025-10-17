import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  const [activeUsers, pendingBiasReports, fairnessAverages, recentAlerts] = await Promise.all([
    prisma.user.count({
      where: {
        sessions: {
          some: {
            expires: {
              gte: new Date()
            }
          }
        }
      }
    }),
    prisma.biasReport.count({
      where: { status: 'open' }
    }),
    prisma.fairnessMetric.aggregate({
      _avg: {
        score: true,
        biasRisk: true
      }
    }),
    prisma.monitoringLog.findMany({
      orderBy: { createdAt: 'desc' },
      take: 5
    })
  ]);

  return NextResponse.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    metrics: {
      activeSessions: activeUsers,
      openBiasReports: pendingBiasReports,
      averageFairness: fairnessAverages._avg.score ?? 0,
      averageBiasRisk: fairnessAverages._avg.biasRisk ?? 0,
      recentAlerts
    }
  });
}
