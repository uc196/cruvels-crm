import type { Customer } from "../../services/customerApi";

interface CustomerStatsProps {
  customers: Customer[];
  showingCount?: number;
}

export default function CustomerStats({
  customers,
  showingCount,
}: CustomerStatsProps) {
  const total = customers.length;
  const showing = showingCount ?? customers.length;
  const industries = new Set(
    customers.map((c) => c.industry).filter(Boolean)
  ).size;

  return (
    <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm text-slate-500">Total Customers</p>
        <p className="mt-2 text-2xl font-bold text-slate-900">{total}</p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm text-slate-500">Showing</p>
        <p className="mt-2 text-2xl font-bold text-slate-900">{showing}</p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm text-slate-500">Industries</p>
        <p className="mt-2 text-2xl font-bold text-slate-900">{industries}</p>
      </div>
    </div>
  );
}