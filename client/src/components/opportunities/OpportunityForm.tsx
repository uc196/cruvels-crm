import type { ChangeEvent, FormEvent } from "react";
import type {
  OpportunityInput,
  OpportunityStage,
} from "../../services/opportunityApi";
import type { Customer } from "../../services/customerApi";

interface OpportunityFormProps {
  form: OpportunityInput;
  customers: Customer[];
  saving: boolean;
  editing: boolean;
  error: string;
  onChange: (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
}

const stages: {
  value: OpportunityStage;
  label: string;
}[] = [
  {
    value: "QUALIFICATION",
    label: "Qualification",
  },
  {
    value: "PROPOSAL",
    label: "Proposal",
  },
  {
    value: "NEGOTIATION",
    label: "Negotiation",
  },
  {
    value: "WON",
    label: "Won",
  },
  {
    value: "LOST",
    label: "Lost",
  },
];

export default function OpportunityForm({
  form,
  customers,
  saving,
  editing,
  error,
  onChange,
  onSubmit,
  onCancel,
}: OpportunityFormProps) {
  return (
    <form onSubmit={onSubmit} className="p-6">
      {error && (
        <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="md:col-span-2">
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Opportunity Title
          </label>

          <input
            name="title"
            value={form.title}
            onChange={onChange}
            required
            minLength={2}
            placeholder="e.g. CRM Implementation"
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Customer
          </label>

          <select
            name="customerId"
            value={form.customerId}
            onChange={onChange}
            required
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          >
            <option value="">
              Select customer
            </option>

            {customers.map((customer) => (
              <option
                key={customer.id}
                value={customer.id}
              >
                {customer.companyName}
              </option>
            ))}
          </select>

          {customers.length === 0 && (
            <p className="mt-1 text-xs text-amber-600">
              Create a customer before creating an opportunity.
            </p>
          )}
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Value (₦)
          </label>

      <input
  type="number"
  name="value"
  value={form.value === 0 ? "" : form.value}
  onChange={onChange}
  placeholder="0"
  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none"
/>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Stage
          </label>

          <select
            name="stage"
            value={form.stage || "QUALIFICATION"}
            onChange={onChange}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          >
            {stages.map((stage) => (
              <option
                key={stage.value}
                value={stage.value}
              >
                {stage.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Probability (%)
          </label>

          <input
            name="probability"
            type="number"
            min="0"
            max="100"
            value={form.probability ?? 20}
            onChange={onChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Expected Close Date
          </label>

          <input
            name="expectedCloseDate"
            type="date"
            value={form.expectedCloseDate || ""}
            onChange={onChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        <div className="md:col-span-2">
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Notes
          </label>

          <textarea
            name="notes"
            value={form.notes || ""}
            onChange={onChange}
            rows={4}
            placeholder="Add notes about this opportunity..."
            className="w-full resize-none rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>
      </div>

      <div className="mt-6 flex justify-end gap-3 border-t border-slate-200 pt-5">
        <button
          type="button"
          onClick={onCancel}
          disabled={saving}
          className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={saving || customers.length === 0}
          className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {saving
            ? "Saving..."
            : editing
              ? "Update Opportunity"
              : "Create Opportunity"}
        </button>
      </div>
    </form>
  );
}