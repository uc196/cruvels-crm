import type { Task } from "../../services/taskApi";

interface TaskStatsProps {
  tasks: Task[];
}

export default function TaskStats({
  tasks,
}: TaskStatsProps) {
  const total = tasks.length;

  const pending = tasks.filter(
    (task) =>
      task.status === "TODO" ||
      task.status === "IN_PROGRESS",
  ).length;

  const completed = tasks.filter(
    (task) =>
      task.status === "COMPLETED",
  ).length;

  const overdue = tasks.filter(
    (task) => {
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
    },
  ).length;

  const cards = [
    {
      label: "Total Tasks",
      value: total,
    },
    {
      label: "Pending",
      value: pending,
    },
    {
      label: "Completed",
      value: completed,
    },
    {
      label: "Overdue",
      value: overdue,
    },
  ];

  return (
    <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <p className="text-sm text-slate-500">
            {card.label}
          </p>

          <p className="mt-2 text-2xl font-bold text-slate-900">
            {card.value}
          </p>
        </div>
      ))}
    </div>
  );
}

