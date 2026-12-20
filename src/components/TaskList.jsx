import { TaskItem } from "./TaskItem";

export function TaskList({
  tasks,
  hasAnyTasks,
  onToggle,
  onUpdate,
  onDelete,
  onClearFilters,
}) {
  if (tasks.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
        <p className="text-sm font-medium text-slate-700">
          {hasAnyTasks
            ? "No tasks match your current filters."
            : "No tasks yet."}
        </p>
        <p className="mt-1 text-xs text-slate-500">
          {hasAnyTasks
            ? "Try clearing your search query or switching status/priority filters."
            : "Add your first task above to start tracking your day."}
        </p>
        {hasAnyTasks && onClearFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="mt-4 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Reset filters
          </button>
        )}
      </div>
    );
  }

  return (
    <ul className="space-y-2.5" aria-label="Tasks">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}