import type {
  Collaboration,
  CollaborationAnalytics,
  Match,
  Message,
  User
} from '@prisma/client';
import { Clock3, GaugeCircle } from 'lucide-react';
import Link from 'next/link';

interface CollaborationWithRelations extends Collaboration {
  match: Match & { creatorA: User; creatorB: User };
  messages: Message[];
  analyticsSnapshots: CollaborationAnalytics[];
}

interface CollaborationTimelineProps {
  collaborations: CollaborationWithRelations[];
}

export default function CollaborationTimeline({ collaborations }: CollaborationTimelineProps) {
  if (collaborations.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-800 bg-slate-950/70 p-10 text-center text-sm text-slate-300">
        Activate a recommended match to open a negotiation room. Fairness guardrails follow every step automatically.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {collaborations.map((collaboration) => (
        <article key={collaboration.id} className="rounded-3xl border border-slate-900/70 bg-slate-950/80 p-6">
          <header className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs uppercase tracking-[0.45em] text-slate-500">{collaboration.status}</div>
              <h2 className="mt-2 text-2xl font-semibold text-slate-100">{collaboration.title}</h2>
              <p className="mt-2 text-sm text-slate-300">{collaboration.summary ?? 'No summary provided yet.'}</p>
            </div>
            <div className="flex flex-col items-end text-xs text-slate-400">
              <span>Started {collaboration.startedAt?.toLocaleDateString() ?? 'TBD'}</span>
              <span>Partner {collaboration.match.creatorB.name ?? collaboration.match.creatorB.email}</span>
            </div>
          </header>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <section className="rounded-2xl border border-slate-900/60 bg-slate-950/60 p-4">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.35em] text-slate-500">
                Negotiation thread
                <Clock3 className="h-4 w-4 text-brand" />
              </div>
              <ul className="mt-4 space-y-3 text-sm text-slate-200">
                {collaboration.messages.length === 0 && <li>No messages yet. Spark the conversation with a fairness charter.</li>}
                {collaboration.messages.map((message) => (
                  <li key={message.id} className="rounded-xl bg-slate-950/70 px-3 py-2 text-xs text-slate-300">
                    <div className="font-semibold text-slate-100">
                      {message.senderId === collaboration.ownerId ? 'You' : collaboration.match.creatorB.name ?? 'Partner'}
                    </div>
                    <p className="mt-1 text-slate-300">{message.body}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-900/60 bg-slate-950/60 p-4">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.35em] text-slate-500">
                Success analytics
                <GaugeCircle className="h-4 w-4 text-brand" />
              </div>
              <ul className="mt-4 space-y-3 text-sm text-slate-200">
                {collaboration.analyticsSnapshots.length === 0 && (
                  <li>No analytics yet. Collaborations update automatically as metrics roll in.</li>
                )}
                {collaboration.analyticsSnapshots.map((snapshot) => (
                  <li key={snapshot.id} className="rounded-xl bg-slate-950/70 px-3 py-2 text-xs text-slate-300">
                    <div className="font-semibold text-slate-100">
                      {snapshot.recordedAt.toLocaleDateString()} • Fairness Δ {(snapshot.fairnessDelta * 100).toFixed(0)}%
                    </div>
                    <p className="mt-1">
                      {snapshot.impressions.toLocaleString()} impressions · {snapshot.conversions.toLocaleString()} conversions
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <footer className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
            <div>
              Linked match{' '}
              <Link href={`/matches?focus=${collaboration.match.id}`} className="text-brand">
                {collaboration.match.id.slice(0, 8)}
              </Link>
            </div>
            <div className="flex gap-3">
              <span>Audience asymmetry {(collaboration.match.asymmetryBenefit * 100).toFixed(0)}%</span>
              <span>Fairness guardrail {(collaboration.match.fairnessScore * 100).toFixed(0)}%</span>
            </div>
          </footer>
        </article>
      ))}
    </div>
  );
}
