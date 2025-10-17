import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { authOptions } from '@/lib/auth/options';
import { computeMatchesForUser } from '@/lib/matching/engine';
import MatchCard from '@/components/match/match-card';

export default async function MatchesPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect('/sign-in');
  }

  const matches = await computeMatchesForUser(session.user.id);

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
      <header>
        <h1 className="text-3xl font-semibold text-slate-100">AI-Powered Recommendations</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          Matches blend compatibility, fairness telemetry, diversity amplification, and asymmetry benefits to surface partnerships that accelerate shared growth.
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        {matches.map((match) => (
          <MatchCard key={match.candidateId} match={match} />
        ))}
        {matches.length === 0 && (
          <div className="rounded-3xl border border-dashed border-slate-800 bg-slate-950/70 p-10 text-center text-sm text-slate-300">
            We&apos;re gathering more signals about your profile. Complete onboarding preferences to unlock your first set of recommendations.
          </div>
        )}
      </div>
    </div>
  );
}
