import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { authOptions } from '@/lib/auth/options';
import prisma from '@/lib/prisma';
import MonitoringPanel from '@/components/monitoring/monitoring-panel';

export default async function AnalyticsPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect('/sign-in');
  }

  const [collaborationStats, monitoringLogs] = await Promise.all([
    prisma.collaboration.groupBy({
      by: ['status'],
      where: {
        OR: [{ ownerId: session.user.id }, { partnerId: session.user.id }]
      },
      _count: true
    }),
    prisma.monitoringLog.findMany({
      orderBy: { createdAt: 'desc' },
      take: 12
    })
  ]);

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
      <header>
        <h1 className="text-3xl font-semibold text-slate-100">Operational analytics</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          Observe platform health, fairness telemetry, and proactive alerts to keep collaborations equitable and performant.
        </p>
      </header>

      <MonitoringPanel collaborationStats={collaborationStats} monitoringLogs={monitoringLogs} />
    </div>
  );
}
