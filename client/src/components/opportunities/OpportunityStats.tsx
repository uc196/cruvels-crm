import { useMemo } from "react";
import type { Opportunity } from "../../services/opportunityApi";

interface OpportunityStatsProps {
  opportunities: Opportunity[];
}

export default function OpportunityStats({ opportunities }: OpportunityStatsProps) {
  const stats = useMemo(() => {
    const activeDeals = opportunities.filter((o) => o.stage !== "LOST");

    const totalPipelineValue = activeDeals.reduce(
      (acc, o) => acc + (Number(o.value) || 0),
      0
    );

    const weightedPipelineValue = activeDeals.reduce(
      (acc, o) => acc + (Number(o.value) || 0) * ((o.probability || 0) / 100),
      0
    );

    const wonValue = opportunities
      .filter((o) => o.stage === "WON")
      .reduce((acc, o) => acc + (Number(o.value) || 0), 0);

    return {
      total: opportunities.length,
      pipelineValue: totalPipelineValue,
      weightedValue: weightedPipelineValue,
      wonValue,
    };
  }, [opportunities]);

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
      amount
    );

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
          Total Deals
        </p>
        <p className="mt-2 text-2xl font-bold text-slate-900">{stats.total}</p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
          Pipeline Value
        </p>
        <p className="mt-2 text-2xl font-bold text-indigo-600">
          {formatCurrency(stats.pipelineValue)}
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
          Weighted Value
        </p>
        <p className="mt-2 text-2xl font-bold text-blue-600">
          {formatCurrency(stats.weightedValue)}
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
          Won Revenue
        </p>
        <p className="mt-2 text-2xl font-bold text-emerald-600">
          {formatCurrency(stats.wonValue)}
        </p>
      </div>
    </div>
  );
}