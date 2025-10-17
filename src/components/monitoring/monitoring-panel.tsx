import type { MonitoringLog } from '@prisma/client';

interface CollaborationStat {
  status: string;
  _count: number;
}

interface MonitoringPanelProps {
  collaborationStats: CollaborationStat[];
  monitoringLogs: MonitoringLog[];
}

export default function MonitoringPanel({ collaborationStats, monitoringLogs }: MonitoringPanelProps) {
  const totalCollaborations = collaborationStats.reduce((total, entry) => total + entry._count, 0);

  return (
    <section className="rounded-3xl border border-slate-900/70 bg-slate-950/80 p-6">
      <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
        <div className="rounded-2xl border border-slate-900/60 bg-slate-950/70 p-5">
          <h2 className="text-lg font-semibold text-slate-100">Collaboration distribution</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-200">
            {collaborationStats.map((entry) => (
              <li key={entry.status} className="flex items-center justify-between">
                <span className="uppercase tracking-[0.3em] text-slate-500">{entry.status}</span>
                <span>{entry._count}</span>
              </li>
            ))}
            <li className="flex items-center justify-between border-t border-slate-900/60 pt-3 text-xs text-slate-400">
              <span>Total</span>
              <span>{totalCollaborations}</span>
            </li>
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-900/60 bg-slate-950/70 p-5">
          <h2 className="text-lg font-semibold text-slate-100">Recent alerts</h2>
          <div className="mt-4 space-y-3 text-xs text-slate-300">
            {monitoringLogs.map((log) => (
              <div key={log.id} className="rounded-xl border border-slate-900/60 bg-slate-950/60 p-3">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-slate-500">
                  {log.severity}
                  <span>{log.createdAt.toLocaleTimeString()}</span>
                </div>
                <div className="mt-2 text-slate-200">{log.message}</div>
                {log.payload && (
                  <pre className="mt-2 overflow-x-auto rounded-lg bg-slate-950/80 p-2 text-[10px] text-slate-400">
                    {JSON.stringify(log.payload, null, 2)}
                  </pre>
                )}
              </div>
            ))}
            {monitoringLogs.length === 0 && (
              <div className="rounded-xl border border-dashed border-slate-800 bg-slate-950/60 p-6 text-center text-xs text-slate-300">
                No alerts logged. Monitoring agents stand by.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
