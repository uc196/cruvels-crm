interface OpportunitySearchProps {
  search: string;
  onSearchChange: (value: string) => void;
}

export default function OpportunitySearch({
  search,
  onSearchChange,
}: OpportunitySearchProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <input
        type="search"
        value={search}
        onChange={(e) =>
          onSearchChange(e.target.value)
        }
        placeholder="Search opportunities or customers..."
        className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
      />
    </div>
  );
}