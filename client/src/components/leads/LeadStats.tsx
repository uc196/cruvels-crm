interface LeadStatsProps {
  stats: {
    total: number;
    newLeads: number;
    contacted: number;
    qualified: number;
    converted: number;
  };
}

export function LeadStats({ stats }: LeadStatsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm text-slate-500">Total Leads</p>
        <p className="mt-2 text-3xl font-bold text-slate-900">{stats.total}</p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm text-slate-500">New</p>
        <p className="mt-2 text-3xl font-bold text-blue-600">{stats.newLeads}</p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm text-slate-500">Contacted</p>
        <p className="mt-2 text-3xl font-bold text-yellow-600">{stats.contacted}</p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm text-slate-500">Qualified</p>
        <p className="mt-2 text-3xl font-bold text-green-600">{stats.qualified}</p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm text-slate-500">Converted</p>
        <p className="mt-2 text-3xl font-bold text-indigo-600">{stats.converted}</p>
      </div>
    </div>
  );
}