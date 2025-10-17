'use client';

import { useState, useTransition } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Users2 } from 'lucide-react';
import type { MatchComputationResult } from '@/lib/matching/types';

interface MatchCardProps {
  match: MatchComputationResult;
}

export default function MatchCard({ match }: MatchCardProps) {
  const [saved, setSaved] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const handleSave = () => {
    setError(null);
    startTransition(async () => {
      const response = await fetch('/api/matches', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          candidateId: match.candidateId,
          status: 'pending',
          compositeScore: match.compositeScore,
          fairnessScore: match.fairnessScore,
          asymmetryBenefit: match.asymmetryBenefit,
          diversityAmplifier: match.diversityAmplifier,
          breakdown: match.breakdown,
          actions: match.recommendedActions
        })
      });

      if (response.ok) {
        setSaved(true);
      } else {
        const payload = await response.json();
        setError(payload.error ?? 'Unable to save match');
      }
    });
  };

  const fairnessPercent = (match.fairnessScore * 100).toFixed(0);
  const compatibilityPercent = (match.compositeScore * 100).toFixed(0);

  return (
    <motion.article
      className="rounded-3xl border border-slate-900/70 bg-slate-950/80 p-6 shadow-xl shadow-brand/10"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs uppercase tracking-[0.45em] text-slate-500">Candidate</div>
          <h3 className="mt-2 text-xl font-semibold text-slate-100">
            {match.candidateName ?? match.candidateHandle ?? `Creator ${match.candidateId.slice(0, 8)}`}
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            {match.primaryNiche} • Audience {match.audienceSize.toLocaleString()}
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
          <ShieldCheck className="h-4 w-4" /> Fairness {fairnessPercent}%
        </div>
      </div>

      <div className="mt-6 grid gap-3 text-sm text-slate-200">
        <div className="flex justify-between text-xs uppercase text-slate-500">
          <span>Compatibility</span>
          <span>{compatibilityPercent}%</span>
        </div>
        <div className="h-2 w-full rounded-full bg-slate-900/60">
          <div
            className="h-full rounded-full bg-brand"
            style={{ width: `${compatibilityPercent}%` }}
          />
        </div>
        <dl className="mt-4 grid grid-cols-2 gap-3 text-xs text-slate-300">
          <div className="rounded-xl border border-slate-900/60 bg-slate-950/60 p-3">
            <dt>Audience compatibility</dt>
            <dd className="mt-1 text-base font-semibold text-slate-100">
              {(match.breakdown.audienceCompatibility * 100).toFixed(0)}%
            </dd>
          </div>
          <div className="rounded-xl border border-slate-900/60 bg-slate-950/60 p-3">
            <dt>Niche alignment</dt>
            <dd className="mt-1 text-base font-semibold text-slate-100">
              {(match.breakdown.nicheAlignment * 100).toFixed(0)}%
            </dd>
          </div>
          <div className="rounded-xl border border-slate-900/60 bg-slate-950/60 p-3">
            <dt>Format fit</dt>
            <dd className="mt-1 text-base font-semibold text-slate-100">
              {(match.breakdown.collaborationPreferenceFit * 100).toFixed(0)}%
            </dd>
          </div>
          <div className="rounded-xl border border-slate-900/60 bg-slate-950/60 p-3">
            <dt>Diversity amplifier</dt>
            <dd className="mt-1 text-base font-semibold text-slate-100">
              {(match.diversityAmplifier * 100).toFixed(0)}%
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-6 space-y-2 text-xs text-slate-300">
        {match.recommendedActions.map((action) => (
          <div key={action} className="rounded-xl border border-slate-900/60 bg-slate-950/60 px-3 py-2">
            {action}
          </div>
        ))}
      </div>

      <button
        type="button"
        disabled={saved || isPending}
        onClick={handleSave}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-foreground disabled:cursor-not-allowed disabled:bg-slate-800"
      >
        <Users2 className="h-4 w-4" />
        {saved ? 'Match stored' : isPending ? 'Saving...' : 'Open collaboration room'}
      </button>
      {error && <p className="mt-3 text-center text-xs text-red-400">{error}</p>}
    </motion.article>
  );
}
