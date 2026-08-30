import type {
  Task,
  TaskPriority,
  TaskStatus,
} from "../../services/taskApi";

interface TaskTableProps {
  tasks: Task[];
  loading: boolean;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onStatusChange: (
    task: Task,
    status: TaskStatus,
  ) => void;
}

const statusLabels: Record<
  TaskStatus,
  string
> = {
  TODO: "To Do",
  IN_PROGRESS: "In Progress",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
};

const priorityLabels: Record<
  TaskPriority,
  string
> = {
  LOW: "Low",
  MEDIUM: "Medium",
  HIGH: "High",
  URGENT: "Urgent",
};

const priorityClasses: Record<
  TaskPriority,
  string
> = {
  LOW: "bg-slate-100 text-slate-700",
  MEDIUM:
    "bg-blue-100 text-blue-700",
  HIGH:
    "bg-orange-100 text-orange-700",
  URGENT:
    "bg-red-100 text-red-700",
};

const statusClasses: Record<
  TaskStatus,
  string
> = {
  TODO:
    "bg-slate-100 text-slate-700",
  IN_PROGRESS:
    "bg-blue-100 text-blue-700",
  COMPLETED:
    "bg-green-100 text-green-700",
  CANCELLED:
    "bg-red-100 text-red-700",
};

export default function TaskTable({
  tasks,
  loading,
  onEdit,
  onDelete,
  onStatusChange,
}: TaskTableProps) {
  if (loading) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500 shadow-sm">
        Loading tasks...
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-10 text-center shadow-sm">
        <p className="font-medium text-slate-700">
          No tasks found
        </p>

        <p className="mt-1 text-sm text-slate-500">
          Create your first task to get started.
        </p>
      </div>
    );
  }

  const formatDate = (
    date?: string | null,
  ) => {
    if (!date) {
      return "No due date";
    }

    return new Intl.DateTimeFormat(
      "en-NG",
      {
        dateStyle: "medium",
      },
    ).format(new Date(date));
  };

  const isOverdue = (
    task: Task,
  ) => {
    if (
      !task.dueDate ||
      task.status === "COMPLETED" ||
      task.status === "CANCELLED"
    ) {
      return false;
    }

    return (
      new Date(task.dueDate) <
      new Date()
    );
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1100px]">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                Task
              </th>

              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                Related To
              </th>

              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                Priority
              </th>

              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                Status
              </th>

              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                Due Date
              </th>

              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                Assigned To
              </th>

              <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {tasks.map((task) => (
              <tr
                key={task.id}
                className="transition hover:bg-slate-50"
              >
                {/* Task */}
                <td className="px-6 py-4">
                  <p className="font-medium text-slate-900">
                    {task.title}
                  </p>

                  {task.description && (
                    <p className="mt-1 max-w-xs truncate text-xs text-slate-500">
                      {task.description}
                    </p>
                  )}
                </td>

                {/* Related record */}
                <td className="px-6 py-4">
                  {task.lead && (
                    <>
                      <p className="text-sm font-medium text-slate-700">
                        {task.lead.companyName}
                      </p>

                      <p className="text-xs text-slate-500">
                        Lead
                      </p>
                    </>
                  )}

                  {!task.lead &&
                    task.customer && (
                      <>
                        <p className="text-sm font-medium text-slate-700">
                          {
                            task.customer
                              .companyName
                          }
                        </p>

                        <p className="text-xs text-slate-500">
                          Customer
                        </p>
                      </>
                    )}

                  {!task.lead &&
                    !task.customer &&
                    task.opportunity && (
                      <>
                        <p className="text-sm font-medium text-slate-700">
                          {
                            task
                              .opportunity
                              .title
                          }
                        </p>

                        <p className="text-xs text-slate-500">
                          Opportunity
                        </p>
                      </>
                    )}

                  {!task.lead &&
                    !task.customer &&
                    !task.opportunity && (
                      <span className="text-xs text-slate-400">
                        General task
                      </span>
                    )}
                </td>

                {/* Priority */}
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${priorityClasses[task.priority]}`}
                  >
                    {
                      priorityLabels[
                        task.priority
                      ]
                    }
                  </span>
                </td>

                {/* Status */}
                <td className="px-6 py-4">
                  <select
                    value={task.status}
                    onChange={(e) =>
                      onStatusChange(
                        task,
                        e.target
                          .value as TaskStatus,
                      )
                    }
                    className={`rounded-lg border-0 px-3 py-1.5 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-200 ${statusClasses[task.status]}`}
                  >
                    {(
                      Object.keys(
                        statusLabels,
                      ) as TaskStatus[]
                    ).map(
                      (status) => (
                        <option
                          key={status}
                          value={status}
                        >
                          {
                            statusLabels[
                              status
                            ]
                          }
                        </option>
                      ),
                    )}
                  </select>
                </td>

                {/* Due date */}
                <td className="px-6 py-4">
                  <span
                    className={
                      isOverdue(task)
                        ? "text-sm font-semibold text-red-600"
                        : "text-sm text-slate-600"
                    }
                  >
                    {formatDate(
                      task.dueDate,
                    )}
                  </span>

                  {isOverdue(task) && (
                    <p className="mt-1 text-xs text-red-500">
                      Overdue
                    </p>
                  )}
                </td>

                {/* Assigned user */}
                <td className="px-6 py-4">
                  {task.assignedTo ? (
                    <>
                      <p className="text-sm font-medium text-slate-700">
                        {
                          task
                            .assignedTo
                            .name
                        }
                      </p>

                      <p className="text-xs text-slate-500">
                        {
                          task
                            .assignedTo
                            .email
                        }
                      </p>
                    </>
                  ) : (
                    <span className="text-xs text-slate-400">
                      Unassigned
                    </span>
                  )}
                </td>

                {/* Actions */}
                <td className="px-6 py-4">
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onEdit(task)
                      }
                      className="rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        onDelete(task)
                      }
                      className="rounded-md border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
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
    </div>
  );
}
