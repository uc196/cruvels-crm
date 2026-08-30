import type {
  Activity,
  ActivityType,
} from "../../services/activityApi";

interface ActivityTableProps {
  activities: Activity[];
  loading: boolean;
  onEdit: (activity: Activity) => void;
  onDelete: (activity: Activity) => void;
  onToggleComplete: (activity: Activity) => void;
}

const typeLabels: Record<ActivityType, string> = {
  CALL: "Call",
  EMAIL: "Email",
  MEETING: "Meeting",
  FOLLOW_UP: "Follow Up",
  NOTE: "Note",
};

export default function ActivityTable({
  activities,
  loading,
  onEdit,
  onDelete,
  onToggleComplete,
}: ActivityTableProps) {
  if (loading) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-10 text-center shadow-sm">
        <p className="text-sm text-slate-500">
          Loading activities...
        </p>
      </div>
    );
  }

  if (activities.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-10 text-center shadow-sm">
        <p className="font-medium text-slate-700">
          No activities found
        </p>

        <p className="mt-1 text-sm text-slate-500">
          Create your first activity to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px]">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                Activity
              </th>

              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                Type
              </th>

              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                Related To
              </th>

              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                Due Date
              </th>

              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                Status
              </th>

              <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {activities.map((activity) => {
              const related =
                activity.customer?.companyName ||
                activity.lead?.companyName ||
                activity.opportunity?.title ||
                "—";

              return (
                <tr
                  key={activity.id}
                  className="transition hover:bg-slate-50"
                >
                  <td className="px-6 py-4">
                    <p className="font-medium text-slate-900">
                      {activity.title}
                    </p>

                    {activity.description && (
                      <p className="mt-1 max-w-xs truncate text-xs text-slate-500">
                        {activity.description}
                      </p>
                    )}
                  </td>

                  <td className="px-6 py-4">
                    <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700">
                      {typeLabels[activity.type]}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-700">
                      {related}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600">
                    {activity.dueDate
                      ? new Date(
                          activity.dueDate,
                        ).toLocaleDateString("en-NG")
                      : "—"}
                  </td>

                  <td className="px-6 py-4">
                    <button
                      type="button"
                      onClick={() =>
                        onToggleComplete(activity)
                      }
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        activity.completed
                          ? "bg-green-50 text-green-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {activity.completed
                        ? "Completed"
                        : "Pending"}
                    </button>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          onEdit(activity)
                        }
                        className="rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          onDelete(activity)
                        }
                        className="rounded-md border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}