'use client';

import type { BiasReport } from '@prisma/client';
import { useState } from 'react';

interface SerializedBiasReport extends Omit<BiasReport, 'createdAt' | 'resolvedAt'> {
  createdAt: string;
  resolvedAt: string | null;
}

interface BiasReportListProps {
  reports: SerializedBiasReport[];
}

export default function BiasReportList({ reports }: BiasReportListProps) {
  const [filter, setFilter] = useState<'all' | string>('bias-matching');
  const [formCategory, setFormCategory] = useState('bias-matching');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const filteredReports = reports.filter((report) => (filter === 'all' ? true : report.category === filter));

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setMessage(null);

    const response = await fetch('/api/reports/bias', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ category: formCategory, description })
    });

    if (response.ok) {
      setDescription('');
      setMessage('Bias report submitted for review.');
    } else {
      const payload = await response.json();
      setMessage(payload.error ?? 'Unable to submit report');
    }

    setSubmitting(false);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            className="rounded-full border border-slate-800 bg-slate-950/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-300"
          >
            <option value="all">All categories</option>
            <option value="bias-matching">Matching fairness</option>
            <option value="communication">Communication</option>
            <option value="compensation">Compensation</option>
          </select>
          <span className="rounded-full border border-slate-800 px-3 py-1 text-[11px] uppercase tracking-[0.25em] text-slate-400">
            Total {filteredReports.length}
          </span>
        </div>

        <div className="space-y-4">
          {filteredReports.map((report) => (
            <article key={report.id} className="rounded-2xl border border-slate-900/60 bg-slate-950/60 p-4 text-sm text-slate-200">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-500">
                {report.category}
                <span className="rounded-full border border-slate-800 px-3 py-1 text-[10px] text-slate-300">
                  {report.status}
                </span>
              </div>
              <p className="mt-3 text-slate-300">{report.description}</p>
              <div className="mt-2 text-[11px] text-slate-500">
                Submitted {new Date(report.createdAt).toLocaleDateString()}
              </div>
            </article>
          ))}
          {filteredReports.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-800 bg-slate-950/60 p-8 text-center text-sm text-slate-300">
              No bias reports in this category.
            </div>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-900/70 bg-slate-950/70 p-5 text-sm text-slate-200">
        <h3 className="text-lg font-semibold text-slate-100">Submit bias report</h3>
        <p className="mt-2 text-xs text-slate-400">
          Reports trigger fairness interventions and human review.
        </p>
        <div className="mt-4 space-y-3">
          <div>
            <label className="text-[11px] uppercase tracking-[0.3em] text-slate-500">Category</label>
            <select
              value={formCategory}
              onChange={(event) => setFormCategory(event.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2 text-sm text-slate-200"
            >
              <option value="bias-matching">Matching fairness</option>
              <option value="communication">Communication</option>
              <option value="compensation">Compensation</option>
            </select>
          </div>
          <div>
            <label className="text-[11px] uppercase tracking-[0.3em] text-slate-500">Details</label>
            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              required
              rows={4}
              placeholder="Describe how the experience felt unfair..."
              className="mt-1 w-full rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2 text-sm text-slate-200"
            />
          </div>
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="mt-4 w-full rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-foreground disabled:cursor-not-allowed disabled:bg-slate-800"
        >
          {submitting ? 'Submitting...' : 'Send report'}
        </button>
        {message && <p className="mt-3 text-center text-xs text-slate-300">{message}</p>}
      </form>
    </div>
  );
}
