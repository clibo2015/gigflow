import type { FairnessMetric } from '@prisma/client';

interface FairnessTrendProps {
  snapshots: FairnessMetric[];
}

export default function FairnessTrend({ snapshots }: FairnessTrendProps) {
  if (snapshots.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-800 bg-slate-950/60 p-8 text-center text-sm text-slate-300">
        Fairness telemetry will appear once the matching engine has collected enough signals.
      </div>
    );
  }

  const chartPoints = snapshots.slice(0, 10).reverse();
  const maxScore = Math.max(...chartPoints.map((snapshot) => snapshot.score), 1);

  return (
    <div className="grid gap-4 md:grid-cols-[2fr,1fr]">
      <div className="relative h-56 rounded-2xl border border-slate-900/60 bg-slate-950/70 p-6">
        <svg viewBox="0 0 400 160" className="h-full w-full">
          <defs>
            <linearGradient id="fairnessGradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#6E60F9" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#2FBF71" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <polyline
            fill="none"
            stroke="url(#fairnessGradient)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={chartPoints
              .map((snapshot, index) => {
                const x = (index / Math.max(chartPoints.length - 1, 1)) * 380 + 10;
                const y = 140 - (snapshot.score / maxScore) * 120;
                return `${x},${y}`;
              })
              .join(' ')}
          />
        </svg>
        <div className="absolute inset-x-6 bottom-4 flex justify-between text-[11px] uppercase tracking-[0.25em] text-slate-500">
          {chartPoints.map((snapshot) => (
            <span key={snapshot.id}>{snapshot.recordedAt.toLocaleDateString()}</span>
          ))}
        </div>
      </div>
      <div className="space-y-3 text-sm text-slate-300">
        {chartPoints.map((snapshot) => (
          <div key={snapshot.id} className="rounded-2xl border border-slate-900/60 bg-slate-950/70 p-4">
            <div className="text-xs uppercase tracking-[0.3em] text-slate-500">
              {snapshot.recordedAt.toLocaleDateString()}
            </div>
            <div className="mt-2 flex items-center justify-between text-slate-200">
              <span>Fairness</span>
              <span>{(snapshot.score * 100).toFixed(0)}%</span>
            </div>
            <div className="mt-1 flex items-center justify-between text-slate-400">
              <span>Diversity uplift</span>
              <span>{(snapshot.diversityScore * 100).toFixed(0)}%</span>
            </div>
            <div className="mt-1 flex items-center justify-between text-slate-400">
              <span>Bias risk</span>
              <span>{(snapshot.biasRisk * 100).toFixed(0)}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
