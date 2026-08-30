import type { Opportunity, OpportunityStage } from "../../services/opportunityApi";

interface OpportunityTableProps {
  opportunities: Opportunity[];
  loading: boolean;
  onEdit: (opportunity: Opportunity) => void;
  onDelete: (opportunity: Opportunity) => void;
  onStageChange: (opportunity: Opportunity, stage: OpportunityStage) => void;
}

const stages: OpportunityStage[] = [
  "QUALIFICATION",
  "PROPOSAL",
  "NEGOTIATION",
  "WON",
  "LOST",
];

function stageClass(stage: OpportunityStage) {
  switch (stage) {
    case "QUALIFICATION": return "bg-blue-50 text-blue-700 border-blue-200";
    case "PROPOSAL": return "bg-purple-50 text-purple-700 border-purple-200";
    case "NEGOTIATION": return "bg-amber-50 text-amber-700 border-amber-200";
    case "WON": return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "LOST": return "bg-slate-100 text-slate-600 border-slate-200";
    default: return "bg-slate-100 text-slate-600 border-slate-200";
  }
}

export default function OpportunityTable({
  opportunities,
  loading,
  onEdit,
  onDelete,
  onStageChange,
}: OpportunityTableProps) {
  if (loading) {
    return <div className="p-8 text-center text-sm text-slate-500">Loading opportunities...</div>;
  }

  if (opportunities.length === 0) {
    return <div className="p-8 text-center text-sm text-slate-500">No opportunities found.</div>;
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
          <tr>
            <th className="px-6 py-3 font-semibold">Title</th>
            <th className="px-6 py-3 font-semibold">Customer</th>
            <th className="px-6 py-3 font-semibold">Value</th>
            <th className="px-6 py-3 font-semibold">Stage</th>
            <th className="px-6 py-3 font-semibold">Probability</th>
            <th className="px-6 py-3 font-semibold">Close Date</th>
            <th className="px-6 py-3 text-right font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {opportunities.map((opp) => (
            <tr key={opp.id} className="hover:bg-slate-50">
              <td className="px-6 py-4 font-semibold text-slate-900">{opp.title}</td>
              <td className="px-6 py-4 text-slate-600">
                {opp.customer?.companyName || "N/A"}
              </td>
              <td className="px-6 py-4 font-medium text-slate-900">
                ${Number(opp.value).toLocaleString()}
              </td>
              <td className="px-6 py-4">
                <select
                  value={opp.stage}
                  onChange={(e) => onStageChange(opp, e.target.value as OpportunityStage)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${stageClass(opp.stage)}`}
                >
                  {stages.map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </td>
              <td className="px-6 py-4 text-slate-600">{opp.probability}%</td>
              <td className="px-6 py-4 text-slate-600">
                {opp.expectedCloseDate ? opp.expectedCloseDate.slice(0, 10) : "N/A"}
              </td>
              <td className="px-6 py-4 text-right">
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => onEdit(opp)}
                    className="rounded-md border border-slate-300 px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(opp)}
                    className="rounded-md border border-red-200 px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}