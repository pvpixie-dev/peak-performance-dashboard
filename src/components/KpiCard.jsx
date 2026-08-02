import { StatusDot } from './StatusDot';

export function KpiCard({ label, value, sublabel, status, target }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        {status && <StatusDot status={status} />}
      </div>
      <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">{value}</p>
      {sublabel && <p className="mt-1 text-sm text-slate-500">{sublabel}</p>}
      {target != null && (
        <div className="mt-3">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className={`h-full rounded-full ${
                status === 'green' ? 'bg-emerald-500' : status === 'amber' ? 'bg-amber-500' : 'bg-red-500'
              }`}
              style={{ width: `${Math.min(100, target * 100)}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
