import type { ChangeEvent, FormEvent } from "react";
import type {
  TaskInput,
  TaskPriority,
  TaskStatus,
} from "../../services/taskApi";

// Record type definitions for selection options
interface OptionItem {
  id: string;
  name?: string;
  title?: string;
  companyName?: string;
  contactName?: string;
}

interface TaskFormProps {
  open: boolean;
  editing: boolean;
  form: TaskInput;
  saving: boolean;
  error: string;
  users?: OptionItem[];
  leads?: OptionItem[];
  customers?: OptionItem[];
  opportunities?: OptionItem[];
  onChange: (
    e: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => Promise<void>;
  onClose: () => void;
}

const statusOptions: { value: TaskStatus; label: string }[] = [
  { value: "TODO", label: "To Do" },
  { value: "IN_PROGRESS", label: "In Progress" },
  { value: "COMPLETED", label: "Completed" },
  { value: "CANCELLED", label: "Cancelled" },
];

const priorityOptions: { value: TaskPriority; label: string }[] = [
  { value: "LOW", label: "Low" },
  { value: "MEDIUM", label: "Medium" },
  { value: "HIGH", label: "High" },
  { value: "URGENT", label: "Urgent" },
];

export default function TaskModal({
  open,
  editing,
  form,
  saving,
  error,
  users = [],
  leads = [],
  customers = [],
  opportunities = [],
  onChange,
  onSubmit,
  onClose,
}: TaskFormProps) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-2xl rounded-xl bg-white shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              {editing ? "Edit Task" : "Create Task"}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {editing
                ? "Update the task details."
                : "Create a new task for your CRM."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <form onSubmit={onSubmit} className="max-h-[80vh] overflow-y-auto">
          <div className="space-y-5 px-6 py-5">
            {/* Error */}
            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}

            {/* Title */}
            <div>
              <label
                htmlFor="task-title"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Task Title *
              </label>
              <input
                id="task-title"
                name="title"
                type="text"
                value={form.title}
                onChange={onChange}
                placeholder="e.g. Follow up call"
                disabled={saving}
                required
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:bg-slate-100"
              />
            </div>

            {/* Description */}
            <div>
              <label
                htmlFor="task-description"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Description
              </label>
              <textarea
                id="task-description"
                name="description"
                value={form.description ?? ""}
                onChange={onChange}
                placeholder="Add task details..."
                rows={4}
                disabled={saving}
                className="w-full resize-none rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:bg-slate-100"
              />
            </div>

            {/* Status + Priority */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="task-status"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Status
                </label>
                <select
                  id="task-status"
                  name="status"
                  value={form.status ?? "TODO"}
                  onChange={onChange}
                  disabled={saving}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:bg-slate-100"
                >
                  {statusOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="task-priority"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Priority
                </label>
                <select
                  id="task-priority"
                  name="priority"
                  value={form.priority ?? "MEDIUM"}
                  onChange={onChange}
                  disabled={saving}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:bg-slate-100"
                >
                  {priorityOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Due Date + Assigned To */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="task-due-date"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Due Date
                </label>
                <input
                  id="task-due-date"
                  name="dueDate"
                  type="date"
                  value={form.dueDate ?? ""}
                  onChange={onChange}
                  disabled={saving}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:bg-slate-100"
                />
              </div>

              <div>
                <label
                  htmlFor="task-assigned-to"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Assigned User
                </label>
                <select
                  id="task-assigned-to"
                  name="assignedToId"
                  value={form.assignedToId ?? ""}
                  onChange={onChange}
                  disabled={saving}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:bg-slate-100"
                >
                  <option value="">Unassigned</option>
                  {users.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.name || user.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Related Records */}
            <div className="border-t border-slate-200 pt-5">
              <h3 className="mb-4 text-sm font-semibold text-slate-900">
                Related Records (Optional)
              </h3>

              <div className="space-y-4">
                {/* Lead Dropdown */}
                <div>
                  <label
                    htmlFor="task-lead"
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Related Lead
                  </label>
                  <select
                    id="task-lead"
                    name="leadId"
                    value={form.leadId ?? ""}
                    onChange={onChange}
                    disabled={saving}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:bg-slate-100"
                  >
                    <option value="">None</option>
                    {leads.map((lead) => (
                      <option key={lead.id} value={lead.id}>
                        {lead.companyName || lead.contactName || lead.title}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Customer Dropdown */}
                <div>
                  <label
                    htmlFor="task-customer"
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Related Customer
                  </label>
                  <select
                    id="task-customer"
                    name="customerId"
                    value={form.customerId ?? ""}
                    onChange={onChange}
                    disabled={saving}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:bg-slate-100"
                  >
                    <option value="">None</option>
                    {customers.map((customer) => (
                      <option key={customer.id} value={customer.id}>
                        {customer.companyName || customer.contactName}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Opportunity Dropdown */}
                <div>
                  <label
                    htmlFor="task-opportunity"
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Related Opportunity
                  </label>
                  <select
                    id="task-opportunity"
                    name="opportunityId"
                    value={form.opportunityId ?? ""}
                    onChange={onChange}
                    disabled={saving}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:bg-slate-100"
                  >
                    <option value="">None</option>
                    {opportunities.map((opp) => (
                      <option key={opp.id} value={opp.id}>
                        {opp.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? "Saving..." : editing ? "Update Task" : "Create Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}