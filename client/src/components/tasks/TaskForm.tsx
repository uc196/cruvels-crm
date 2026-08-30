import type { ChangeEvent, FormEvent } from "react";
import type {
  TaskInput,
  TaskPriority,
  TaskStatus,
} from "../../services/taskApi";

interface TaskFormProps {
  form: TaskInput;
  saving: boolean;
  editing: boolean;
  error: string;

  onChange: (
    e: ChangeEvent<
      HTMLInputElement |
        HTMLSelectElement |
        HTMLTextAreaElement
    >,
  ) => void;

  onSubmit: (
    e: FormEvent<HTMLFormElement>,
  ) => void;

  onCancel: () => void;
}

const statuses: {
  value: TaskStatus;
  label: string;
}[] = [
  {
    value: "TODO",
    label: "To Do",
  },
  {
    value: "IN_PROGRESS",
    label: "In Progress",
  },
  {
    value: "COMPLETED",
    label: "Completed",
  },
  {
    value: "CANCELLED",
    label: "Cancelled",
  },
];

const priorities: {
  value: TaskPriority;
  label: string;
}[] = [
  {
    value: "LOW",
    label: "Low",
  },
  {
    value: "MEDIUM",
    label: "Medium",
  },
  {
    value: "HIGH",
    label: "High",
  },
  {
    value: "URGENT",
    label: "Urgent",
  },
];

export default function TaskForm({
  form,
  saving,
  editing,
  error,
  onChange,
  onSubmit,
  onCancel,
}: TaskFormProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="p-6"
    >
      {error && (
        <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* Title */}
        <div className="md:col-span-2">
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Task Title
          </label>

          <input
            name="title"
            value={form.title}
            onChange={onChange}
            required
            minLength={2}
            placeholder="e.g. Follow up with ABC Company"
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        {/* Status */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Status
          </label>

          <select
            name="status"
            value={form.status ?? "TODO"}
            onChange={onChange}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          >
            {statuses.map((status) => (
              <option
                key={status.value}
                value={status.value}
              >
                {status.label}
              </option>
            ))}
          </select>
        </div>

        {/* Priority */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Priority
          </label>

          <select
            name="priority"
            value={form.priority ?? "MEDIUM"}
            onChange={onChange}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          >
            {priorities.map((priority) => (
              <option
                key={priority.value}
                value={priority.value}
              >
                {priority.label}
              </option>
            ))}
          </select>
        </div>

        {/* Due Date */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Due Date
          </label>

          <input
            name="dueDate"
            type="date"
            value={form.dueDate ?? ""}
            onChange={onChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        {/* Description */}
        <div className="md:col-span-2">
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Description
          </label>

          <textarea
            name="description"
            value={form.description ?? ""}
            onChange={onChange}
            rows={4}
            placeholder="Add details about this task..."
            className="w-full resize-none rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        {/* Assigned To */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Assigned To ID
          </label>

          <input
            name="assignedToId"
            value={form.assignedToId ?? ""}
            onChange={onChange}
            placeholder="User ID (optional)"
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        {/* Lead */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Lead ID
          </label>

          <input
            name="leadId"
            value={form.leadId ?? ""}
            onChange={onChange}
            placeholder="Lead ID (optional)"
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        {/* Customer */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Customer ID
          </label>

          <input
            name="customerId"
            value={form.customerId ?? ""}
            onChange={onChange}
            placeholder="Customer ID (optional)"
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        {/* Opportunity */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Opportunity ID
          </label>

          <input
            name="opportunityId"
            value={form.opportunityId ?? ""}
            onChange={onChange}
            placeholder="Opportunity ID (optional)"
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>
      </div>

      {/* Buttons */}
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
          disabled={saving}
          className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {saving
            ? "Saving..."
            : editing
              ? "Update Task"
              : "Create Task"}
        </button>
      </div>
    </form>
  );
}