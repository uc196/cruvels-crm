import type { Lead } from "../../services/leadApi";
import type { Customer } from "../../services/customerApi";
import type { Opportunity } from "../../services/opportunityApi";
import type { ActivityInput, ActivityType } from "../../services/activityApi";

interface ActivityModalProps {
  open: boolean;
  editing: boolean;
  form: ActivityInput;
  leads?: Lead[];
  customers?: Customer[];
  opportunities?: Opportunity[];
  saving: boolean;
  error: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onClose: () => void;
}

const activityTypes: { value: ActivityType; label: string }[] = [
  { value: "CALL", label: "Call" },
  { value: "EMAIL", label: "Email" },
  { value: "MEETING", label: "Meeting" },
  { value: "FOLLOW_UP", label: "Follow Up" },
  { value: "NOTE", label: "Note" },
];

export default function ActivityModal({
  open,
  editing,
  form,
  leads = [],
  customers = [],
  opportunities = [],
  saving,
  error,
  onChange,
  onSubmit,
  onClose,
}: ActivityModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-2xl rounded-xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              {editing ? "Edit Activity" : "Create Activity"}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {editing ? "Update this activity." : "Create a new activity for your CRM."}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="rounded-md px-2 py-1 text-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            ×
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-5 p-6">
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="type" className="mb-1.5 block text-sm font-medium text-slate-700">
              Activity Type
            </label>
            <select
              id="type"
              name="type"
              value={form.type}
              onChange={onChange}
              disabled={saving}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            >
              {activityTypes.map((act) => (
                <option key={act.value} value={act.value}>{act.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="title" className="mb-1.5 block text-sm font-medium text-slate-700">
              Title
            </label>
            <input
              id="title"
              name="title"
              type="text"
              value={form.title}
              onChange={onChange}
              disabled={saving}
              placeholder="e.g. Follow up with customer"
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <div>
            <label htmlFor="description" className="mb-1.5 block text-sm font-medium text-slate-700">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={form.description ?? ""}
              onChange={onChange}
              disabled={saving}
              rows={3}
              placeholder="Add details about this activity..."
              className="w-full resize-none rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <div>
            <label htmlFor="dueDate" className="mb-1.5 block text-sm font-medium text-slate-700">
              Due Date
            </label>
            <input
              id="dueDate"
              name="dueDate"
              type="date"
              value={form.dueDate ?? ""}
              onChange={onChange}
              disabled={saving}
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          {/* Related Record Selectors */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <label htmlFor="leadId" className="mb-1.5 block text-sm font-medium text-slate-700">
                Lead
              </label>
              <select
                id="leadId"
                name="leadId"
                value={form.leadId ?? ""}
                onChange={onChange}
                disabled={saving}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              >
                <option value="">None</option>
                {leads.map((l) => (
                  <option key={l.id} value={l.id}>{l.companyName} ({l.contactName})</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="customerId" className="mb-1.5 block text-sm font-medium text-slate-700">
                Customer
              </label>
              <select
                id="customerId"
                name="customerId"
                value={form.customerId ?? ""}
                onChange={onChange}
                disabled={saving}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              >
                <option value="">None</option>
                {customers.map((c) => (
                  <option key={c.id} value={c.id}>{c.companyName} ({c.contactName})</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="opportunityId" className="mb-1.5 block text-sm font-medium text-slate-700">
                Opportunity
              </label>
              <select
                id="opportunityId"
                name="opportunityId"
                value={form.opportunityId ?? ""}
                onChange={onChange}
                disabled={saving}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              >
                <option value="">None</option>
                {opportunities.map((o) => (
                  <option key={o.id} value={o.id}>{o.title}</option>
                ))}
              </select>
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              name="completed"
              checked={form.completed ?? false}
              onChange={onChange}
              disabled={saving}
              className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
            />
            <span className="text-sm font-medium text-slate-700">Mark as completed</span>
          </label>

          <div className="flex justify-end gap-3 border-t border-slate-200 pt-5">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
            >
              {saving ? "Saving..." : editing ? "Update Activity" : "Create Activity"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}