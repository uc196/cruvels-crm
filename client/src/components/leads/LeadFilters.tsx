import type { LeadSource, LeadStatus } from "../../services/leadApi";

interface LeadFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  statusFilter: LeadStatus | "";
  onStatusFilterChange: (value: LeadStatus | "") => void;
  sourceFilter: LeadSource | "";
  onSourceFilterChange: (value: LeadSource | "") => void;
  statuses: LeadStatus[];
  sources: LeadSource[];
  formatStatus: (status: LeadStatus) => string;
  formatSource: (source: LeadSource) => string;
}

export function LeadFilters({
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  sourceFilter,
  onSourceFilterChange,
  statuses,
  sources,
  formatStatus,
  formatSource,
}: LeadFiltersProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="grid gap-3 md:grid-cols-[1fr_180px_180px]">
        <input
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search leads..."
          className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        />

        <select
          value={statusFilter}
          onChange={(e) => onStatusFilterChange(e.target.value as LeadStatus | "")}
          className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500"
        >
          <option value="">All statuses</option>
          {statuses.map((status) => (
            <option key={status} value={status}>
              {formatStatus(status)}
            </option>
          ))}
        </select>

        <select
          value={sourceFilter}
          onChange={(e) => onSourceFilterChange(e.target.value as LeadSource | "")}
          className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500"
        >
          <option value="">All sources</option>
          {sources.map((source) => (
            <option key={source} value={source}>
              {formatSource(source)}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}