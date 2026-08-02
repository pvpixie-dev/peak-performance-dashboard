import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { business, targets, weeklyData, getSummary, healthStatus } from './data';
import { KpiCard } from './components/KpiCard';
import { StatusBadge } from './components/StatusDot';
import { FunnelStage } from './components/FunnelStage';

const pct = (n) => `${Math.round(n * 100)}%`;
const money = (n) => `$${n.toLocaleString('en-AU')}`;

export default function App() {
  const { current, totals, revenue, conversion } = useMemo(getSummary, []);

  const leadsStatus = healthStatus(totals.month.leads, targets.monthlyLeads);
  const callsStatus = healthStatus(totals.month.callsBooked, targets.monthlyCallsBooked);
  const showUpStatus = healthStatus(conversion.bookedToShowed, targets.showUpRate);
  const closeStatus = healthStatus(conversion.showedToSale, targets.closeRate, { amberFloor: 0.6 });

  const statuses = [leadsStatus, callsStatus, showUpStatus, closeStatus];
  const overall = statuses.includes('red') ? 'red' : statuses.includes('amber') ? 'amber' : 'green';

  const overallCopy = {
    green: "You're on pace — leads and bookings are hitting target this month.",
    amber: 'A couple of metrics are trailing target. Nothing urgent, but worth a look.',
    red: 'One or more metrics are well below target. This needs attention this week.',
  }[overall];

  const chartData = weeklyData.map((w) => ({ name: w.week, Leads: w.leads, 'Calls Booked': w.callsBooked }));

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-600">{business.businessName}</p>
              <h1 className="text-2xl font-semibold text-slate-900">Weekly Performance Dashboard</h1>
              <p className="text-sm text-slate-500">Hi {business.clientName.split(' ')[0]}, here's how your lead funnel is tracking.</p>
            </div>
            <div className="text-right text-sm text-slate-500">
              <p>Week of {current.weekOf}</p>
              <p className="text-xs">Dummy data · demo build</p>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        {/* Health check banner — the 10-second read */}
        <div
          className={`mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-5 shadow-sm ${
            overall === 'green'
              ? 'border-emerald-200 bg-emerald-50'
              : overall === 'amber'
                ? 'border-amber-200 bg-amber-50'
                : 'border-red-200 bg-red-50'
          }`}
        >
          <div className="flex items-center gap-3">
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-full text-lg text-white ${
                overall === 'green' ? 'bg-emerald-500' : overall === 'amber' ? 'bg-amber-500' : 'bg-red-500'
              }`}
            >
              {overall === 'green' ? '✓' : overall === 'amber' ? '!' : '✕'}
            </span>
            <div>
              <p className="font-semibold text-slate-900">
                {overall === 'green' ? 'All systems green' : overall === 'amber' ? 'Mostly on track' : 'Needs attention'}
              </p>
              <p className="text-sm text-slate-600">{overallCopy}</p>
            </div>
          </div>
          <StatusBadge status={overall} label={overall === 'green' ? 'Healthy' : overall === 'amber' ? 'Monitor' : 'Action needed'} />
        </div>

        {/* KPI cards */}
        <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KpiCard
            label="Leads — This Week"
            value={current.leads}
            sublabel={`Target ${targets.weeklyLeads}/wk`}
            status={healthStatus(current.leads, targets.weeklyLeads)}
            target={current.leads / targets.weeklyLeads}
          />
          <KpiCard
            label="Leads — This Month"
            value={totals.month.leads}
            sublabel={`Target ${targets.monthlyLeads}/mo`}
            status={leadsStatus}
            target={totals.month.leads / targets.monthlyLeads}
          />
          <KpiCard label="Leads — All Time" value={totals.allTime.leads} sublabel="Since funnel launch (13 weeks)" />
          <KpiCard
            label="Discovery Calls Booked"
            value={`${totals.month.callsBooked} / ${targets.monthlyCallsBooked}`}
            sublabel="This month vs. target"
            status={callsStatus}
            target={totals.month.callsBooked / targets.monthlyCallsBooked}
          />
        </section>

        <section className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* Conversion funnel */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold text-slate-900">Pipeline Conversion (All Time)</h2>
              <span className="text-xs text-slate-500">Lead → Sale: {pct(conversion.leadToSale)}</span>
            </div>
            <div className="space-y-4">
              <FunnelStage label="Leads (Kickstart Guide opt-ins)" count={totals.allTime.leads} width={100} colorClass="bg-emerald-500" />
              <FunnelStage
                label="Discovery Calls Booked"
                count={totals.allTime.callsBooked}
                pct={pct(conversion.leadToBooked)}
                width={Math.max(6, conversion.leadToBooked * 100)}
                colorClass="bg-emerald-400"
              />
              <FunnelStage
                label="Discovery Calls Showed"
                count={totals.allTime.callsShowed}
                pct={pct(conversion.bookedToShowed)}
                width={Math.max(6, (totals.allTime.callsShowed / totals.allTime.leads) * 100)}
                colorClass="bg-amber-400"
              />
              <FunnelStage
                label="Program Sales ($3,000 · 12-wk Transformation)"
                count={totals.allTime.sales}
                pct={pct(conversion.showedToSale)}
                width={Math.max(6, (totals.allTime.sales / totals.allTime.leads) * 100)}
                colorClass="bg-indigo-500"
              />
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3 border-t border-slate-100 pt-4 text-center">
              <div>
                <p className="text-xs text-slate-500">Booked Rate</p>
                <p className="text-lg font-semibold text-slate-900">{pct(conversion.leadToBooked)}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Show-up Rate</p>
                <p className="text-lg font-semibold text-slate-900">{pct(conversion.bookedToShowed)}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Close Rate</p>
                <p className="text-lg font-semibold text-slate-900">{pct(conversion.showedToSale)}</p>
              </div>
            </div>
          </div>

          {/* Revenue + health legend */}
          <div className="flex flex-col gap-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-medium text-slate-500">Revenue Closed — This Month</p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">{money(revenue.month)}</p>
              <p className="mt-1 text-sm text-slate-500">{totals.month.sales} new transformation clients</p>
              <div className="mt-4 border-t border-slate-100 pt-3">
                <p className="text-sm font-medium text-slate-500">All-Time Revenue</p>
                <p className="mt-1 text-xl font-semibold text-slate-900">{money(revenue.allTime)}</p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="mb-3 text-sm font-medium text-slate-500">Health Check Key</p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <StatusBadge status="green" label="Green" />
                  <span className="text-slate-500">Hitting or beating target</span>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status="amber" label="Amber" />
                  <span className="text-slate-500">70–99% of target — keep an eye on it</span>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status="red" label="Red" />
                  <span className="text-slate-500">Below 70% — act this week</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trend chart */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 font-semibold text-slate-900">Leads &amp; Discovery Calls — Last 13 Weeks</h2>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={{ stroke: '#e2e8f0' }} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 13 }}
                  cursor={{ fill: '#f1f5f9' }}
                />
                <Bar dataKey="Leads" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Calls Booked" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <footer className="mt-8 text-center text-xs text-slate-400">
          Built for {business.clientName} · {business.businessName} · {business.location} — populated with sample data for demo purposes.
        </footer>
      </main>
    </div>
  );
}
