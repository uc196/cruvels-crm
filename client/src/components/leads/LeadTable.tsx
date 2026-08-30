import type { Lead, LeadStatus, LeadSource } from "../../services/leadApi";

interface LeadTableProps {
  leads: Lead[];
  loading: boolean;
  statuses: LeadStatus[];
  onEdit: (lead: Lead) => void;
  onDelete: (lead: Lead) => void;
  onStatusChange: (lead: Lead, status: LeadStatus) => void;
  onConvert: (lead: Lead) => void;
  formatStatus: (status: LeadStatus) => string;
  formatSource: (source: LeadSource) => string;
  statusClass: (status: LeadStatus) => string;
}

export function LeadTable({
  leads,
  loading,
  statuses,
  onEdit,
  onDelete,
  onStatusChange,
  onConvert,
  formatStatus,
  formatSource,
  statusClass,
}: LeadTableProps) {
  if (loading) {
    return (
      <div className="p-8 text-center text-sm text-slate-500">
        Loading leads...
      </div>
    );
  }

  if (leads.length === 0) {
    return (
      <div className="p-8 text-center text-sm text-slate-500">
        No leads found matching your filters.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
          <tr>
            <th className="px-6 py-3 font-semibold">Company</th>
            <th className="px-6 py-3 font-semibold">Contact</th>
            <th className="px-6 py-3 font-semibold">Source</th>
            <th className="px-6 py-3 font-semibold">Status</th>
            <th className="px-6 py-3 font-semibold">Assigned To</th>
            <th className="px-6 py-3 text-right font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {leads.map((lead) => (
            <tr key={lead.id} className="hover:bg-slate-50">
              <td className="px-6 py-4">
                <div className="font-semibold text-slate-900">{lead.companyName}</div>
                {lead.email && (
                  <div className="text-xs text-slate-500">{lead.email}</div>
                )}
              </td>
              <td className="px-6 py-4">
                <div className="text-slate-900">{lead.contactName}</div>
                {lead.phone && (
                  <div className="text-xs text-slate-500">{lead.phone}</div>
                )}
              </td>
              <td className="px-6 py-4 text-slate-600">
                {formatSource(lead.source)}
              </td>
              <td className="px-6 py-4">
                <select
                  value={lead.status}
                  onChange={(e) =>
                    onStatusChange(lead, e.target.value as LeadStatus)
                  }
                  className={`rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold ${statusClass(
                    lead.status
                  )}`}
                >
                  {statuses.map((st) => (
                    <option key={st} value={st}>
                      {formatStatus(st)}
                    </option>
                  ))}
                </select>
              </td>
              <td className="px-6 py-4 text-slate-600">
                {lead.assignedTo?.name || "Unassigned"}
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center justify-end gap-2">
                  {lead.status !== "CONVERTED" && (
                    <button
                      type="button"
                      onClick={() => onConvert(lead)}
                      className="rounded-md border border-emerald-300 bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
                    >
                      Convert
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onEdit(lead)}
                    className="rounded-md border border-slate-300 px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(lead)}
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