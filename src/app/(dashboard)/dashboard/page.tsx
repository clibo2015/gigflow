import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { authOptions } from '@/lib/auth/options';
import { getDashboardData } from '@/lib/data/dashboard';
import Link from 'next/link';
import { ArrowRight, Gavel, Handshake, Users } from 'lucide-react';

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect('/sign-in');
  }

  const data = await getDashboardData(session.user.id);

  if (!data.profile) {
    redirect('/onboarding');
  }

  const topMatch = data.matches[0];
  const fairnessTrend = data.fairness
    .slice(0, 6)
    .reverse()
    .map((snapshot) => snapshot.score.toFixed(2));

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
      <section className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-3xl border border-slate-900/70 bg-slate-950/70 p-6 shadow-lg shadow-brand/10">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">
                Fairness pulse
              </h2>
              <p className="mt-4 text-3xl font-semibold text-brand">
                {(data.profile.user.fairnessScore ?? 0.5).toFixed(2)}
              </p>
            </div>
            <Gavel className="h-10 w-10 text-brand" />
          </div>
          <p className="mt-4 text-sm text-slate-300">
            Ethical matching safeguards ensure equitable exposure for peers with smaller audiences.
          </p>
          <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-slate-400">
            {fairnessTrend.map((value, index) => (
              <span
                key={`${value}-${index}`}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900/70"
              >
                {value}
              </span>
            ))}
          </div>
          <Link
            href="/fairness"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand"
          >
            View fairness analytics
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="rounded-3xl border border-slate-900/70 bg-slate-950/70 p-6 shadow-lg shadow-brand/10">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">
                Collaboration health
              </h2>
              <p className="mt-4 text-3xl font-semibold text-brand">
                {data.collaborations.filter((collab) => collab.status === 'active').length}
              </p>
            </div>
            <Handshake className="h-10 w-10 text-brand" />
          </div>

            Monitor every collaboration lifecycle with built-in negotiation threads and success metrics.
          </p>
          <Link
            href="/collaborations"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand"
          >
            Review workflows
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="rounded-3xl border border-slate-900/70 bg-slate-950/70 p-6 shadow-lg shadow-brand/10">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">Bias desk</h2>
              <p className="mt-4 text-3xl font-semibold text-brand">
                {data.biasReports.filter((report) => report.status === 'open').length}
              </p>
            </div>
            <Users className="h-10 w-10 text-brand" />
          </div>
          <p className="mt-4 text-sm text-slate-300">
            Transparency-first workflows let collaborators escalate fairness concerns in minutes.
          </p>
          <Link
            href="/fairness#bias"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand"
          >
            Audit bias reports
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3 rounded-3xl border border-slate-900/70 bg-slate-950/80 p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-100">Recommended matches</h2>
            <Link href="/matches" className="text-sm text-brand">
              View all
            </Link>
          </div>
          <div className="mt-6 space-y-4">
            {data.matches.slice(0, 3).map((match) => (
              <div key={match.candidateId} className="rounded-2xl border border-slate-900/70 bg-slate-950/60 p-4">
                <div className="flex items-center justify-between text-sm">
                  <div>
                    <div className="font-semibold text-slate-100">
                      {match.candidateName ?? match.candidateHandle ?? match.candidateId.slice(0, 8)}
                    </div>
                    <div className="text-xs text-slate-400">
                      {match.primaryNiche} • Audience {match.audienceSize.toLocaleString()} • Fairness {(match.fairnessScore * 100).toFixed(0)}%
                    </div>
                  </div>
                  <div className="flex gap-3 text-xs text-slate-400">
                    <span>Compatibility {(match.compositeScore * 100).toFixed(0)}%</span>
                    <span>Asymmetry {(match.asymmetryBenefit * 100).toFixed(0)}%</span>
                  </div>
                </div>
                <div className="mt-4 grid gap-2 text-xs text-slate-300 sm:grid-cols-3">
                  <span>Audience {Math.round(match.breakdown.audienceCompatibility * 100)}%</span>
                  <span>Niche {Math.round(match.breakdown.nicheAlignment * 100)}%</span>
                  <span>Format {Math.round(match.breakdown.collaborationPreferenceFit * 100)}%</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {match.recommendedActions.slice(0, 3).map((action) => (
                    <span
                      key={action}
                      className="inline-flex items-center rounded-full bg-brand/10 px-3 py-1 text-[11px] font-semibold text-brand"
                    >
                      {action}
                    </span>
                  ))}
                </div>
              </div>
            ))}
            {data.matches.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-800 bg-slate-950/60 p-8 text-center text-sm text-slate-300">
                Complete onboarding to unlock AI-powered recommendations.
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-2 rounded-3xl border border-slate-900/70 bg-slate-950/80 p-6">
          <h2 className="text-lg font-semibold text-slate-100">Active collaborations</h2>
          <div className="mt-6 space-y-4">
            {data.collaborations.slice(0, 4).map((collaboration) => (
              <div key={collaboration.id} className="rounded-2xl border border-slate-900/70 bg-slate-950/60 p-4">
                <div className="text-sm font-semibold text-slate-100">{collaboration.title}</div>
                <div className="mt-2 text-xs text-slate-400">Status: {collaboration.status}</div>
                <div className="mt-3 grid gap-2 text-xs text-slate-300">
                  {collaboration.analyticsSnapshots.map((snapshot) => (
                    <span key={snapshot.id}>
                      {snapshot.recordedAt.toLocaleDateString()} • Fairness Δ {(snapshot.fairnessDelta * 100).toFixed(0)}%
                    </span>
                  ))}
                </div>
              </div>
            ))}
            {data.collaborations.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-800 bg-slate-950/60 p-6 text-center text-sm text-slate-300">
                Activate a recommended match to kickstart a collaboration room.
              </div>
            )}
          </div>
        </div>
      </section>

      {topMatch && (
        <section className="grid gap-6 rounded-3xl border border-brand/40 bg-brand/5 p-6 text-slate-100 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="text-lg font-semibold">Fairness insights spotlight</h2>
            <p className="mt-3 text-sm text-slate-200">
              Your top recommendation balances growth acceleration with fairness guardrails. GigFlow highlights action items to keep negotiations equitable.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-slate-100">
              {topMatch.recommendedActions.map((action) => (
                <li key={action} className="rounded-xl bg-slate-950/60 px-4 py-2">{action}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-brand/30 bg-slate-950/70 p-5">
            <div className="text-xs uppercase tracking-[0.35em] text-brand">Scores</div>
            <div className="mt-4 space-y-2 text-sm text-slate-200">
              <div className="flex items-center justify-between">
                <span>Composite</span>
                <span>{(topMatch.compositeScore * 100).toFixed(1)}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Fairness</span>
                <span>{(topMatch.fairnessScore * 100).toFixed(1)}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Diversity uplift</span>
                <span>{(topMatch.diversityAmplifier * 100).toFixed(1)}%</span>
              </div>
            </div>
            <Link href="/matches" className="mt-6 inline-flex items-center gap-2 text-sm text-brand">
              Deep dive into match
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
