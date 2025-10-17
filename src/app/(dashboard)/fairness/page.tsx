import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { authOptions } from '@/lib/auth/options';
import prisma from '@/lib/prisma';
import FairnessTrend from '@/components/analytics/fairness-trend';
import BiasReportList from '@/components/analytics/bias-report-list';

export default async function FairnessPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect('/sign-in');
  }

  const profile = await prisma.creatorProfile.findUnique({
    where: { userId: session.user.id },
    include: {
      user: true,
      fairnessSnapshots: {
        orderBy: { recordedAt: 'desc' },
        take: 30
      }
    }
  });

  if (!profile) {
    redirect('/onboarding');
  }

  const biasReports = await prisma.biasReport.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: 'desc' },
    take: 12
  });

  const serializedReports = biasReports.map((report) => ({
    ...report,
    createdAt: report.createdAt.toISOString(),
    resolvedAt: report.resolvedAt ? report.resolvedAt.toISOString() : null
  }));

  const fairnessAverage = profile.fairnessSnapshots.reduce(
    (acc, snapshot) => acc + snapshot.score,
    0
  );
  const fairnessScore = profile.fairnessSnapshots.length
    ? fairnessAverage / profile.fairnessSnapshots.length
    : profile.user?.fairnessScore ?? 0.5;

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
      <header>
        <h1 className="text-3xl font-semibold text-slate-100">Fairness operations</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          Continuous monitoring protects emerging voices, enforces diversity quotas, and increases transparency across every match.
        </p>
      </header>

      <section className="rounded-3xl border border-slate-900/70 bg-slate-950/80 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-[0.4em] text-slate-500">Current fairness score</div>
            <div className="mt-3 text-4xl font-semibold text-brand">{fairnessScore.toFixed(2)}</div>
            <p className="mt-3 max-w-md text-sm text-slate-300">
              GigFlow allocates fairness credits dynamically. Smaller partners gain visibility while larger creators access structured asymmetry agreements.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-900/60 bg-slate-950/70 p-4 text-sm text-slate-200">
            <div>Snapshots tracked: {profile.fairnessSnapshots.length}</div>
            <div>Diversity preference: {(profile.diversityPreference ?? 0.4) * 100}%</div>
            <div>Asymmetry tolerance: {(profile.asymmetryTolerance ?? 0.3) * 100}%</div>
          </div>
        </div>
        <div className="mt-8">
          <FairnessTrend snapshots={profile.fairnessSnapshots} />
        </div>
      </section>

      <section id="bias" className="rounded-3xl border border-slate-900/70 bg-slate-950/80 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-100">Bias escalations</h2>
            <p className="mt-2 text-sm text-slate-300">
              Every escalation is routed through a structured review workflow with transparent outcomes.
            </p>
          </div>
        </div>
        <div className="mt-6">
          <BiasReportList reports={serializedReports} />
        </div>
      </section>
    </div>
  );
}
