import { useEffect, useState } from "react";
import { formatDueDate } from "../utils/taskHelpers";

const PRIORITY_STYLES = {
  high: "border-rose-200 bg-rose-50 text-rose-700",
  medium: "border-amber-200 bg-amber-50 text-amber-700",
  low: "border-emerald-200 bg-emerald-50 text-emerald-700",
};

const STATUS_STYLES = {
  completed: "border-emerald-200 bg-emerald-50 text-emerald-700",
  active: "border-sky-200 bg-sky-50 text-sky-700",
};

function getDraftFromTask(task) {
  return {
    title: task.title,
    description: task.description || "",
    priority: task.priority || "medium",
    status: task.completed ? "completed" : "active",
    dueDate: task.dueDate || "",
  };
}

export function TaskItem({ task, onToggle, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(() => getDraftFromTask(task));

  useEffect(() => {
    if (!isEditing) {
      setDraft(getDraftFromTask(task));
    }
  }, [task, isEditing]);

  function startEditing() {
    setDraft(getDraftFromTask(task));
    setIsEditing(true);
  }

  function handleSave(e) {
    if (e) e.preventDefault();
    const trimmedTitle = draft.title.trim();
    if (!trimmedTitle) return;

    const completed = draft.status === "completed";

    onUpdate(task.id, {
      title: trimmedTitle,
      description: draft.description.trim(),
      priority: draft.priority,
      status: draft.status,
      completed,
      dueDate: draft.dueDate,
    });
    setIsEditing(false);
  }

  function handleCancel() {
    setDraft(getDraftFromTask(task));
    setIsEditing(false);
  }

  function handleKeyDown(e) {
    if (e.key === "Escape") {
      handleCancel();
    }
  }

  const badgeStyle =
    PRIORITY_STYLES[task.priority] ||
    "border-slate-200 bg-slate-100 text-slate-700";

  const currentStatus = task.completed ? "completed" : "active";
  const statusStyle = STATUS_STYLES[currentStatus];

  return (
    <li
      className={`rounded-xl border bg-white p-4 shadow-2xs transition ${
        task.completed
          ? "border-slate-200/80 bg-slate-50/70"
          : "border-slate-200 hover:border-slate-300"
      }`}
    >
      {isEditing ? (
        <form onSubmit={handleSave} onKeyDown={handleKeyDown} className="space-y-3">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-12">
            <div className="sm:col-span-4">
              <label
                htmlFor={`edit-title-${task.id}`}
                className="mb-1 block text-xs font-medium text-slate-600"
              >
                Title
              </label>
              <input
                id={`edit-title-${task.id}`}
                type="text"
                value={draft.title}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, title: e.target.value }))
                }
                required
                autoFocus
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <div className="sm:col-span-3">
              <label
                htmlFor={`edit-desc-${task.id}`}
                className="mb-1 block text-xs font-medium text-slate-600"
              >
                Notes
              </label>
              <input
                id={`edit-desc-${task.id}`}
                type="text"
                value={draft.description}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, description: e.target.value }))
                }
                placeholder="Optional notes"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor={`edit-priority-${task.id}`}
                className="mb-1 block text-xs font-medium text-slate-600"
              >
                Priority
              </label>
              <select
                id={`edit-priority-${task.id}`}
                value={draft.priority}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, priority: e.target.value }))
                }
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div className="sm:col-span-1">
              <label
                htmlFor={`edit-status-${task.id}`}
                className="mb-1 block text-xs font-medium text-slate-600"
              >
                Status
              </label>
              <select
                id={`edit-status-${task.id}`}
                value={draft.status}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, status: e.target.value }))
                }
                className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                <option value="active">Active</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor={`edit-date-${task.id}`}
                className="mb-1 block text-xs font-medium text-slate-600"
              >
                Due date
              </label>
              <input
                id={`edit-date-${task.id}`}
                type="date"
                value={draft.dueDate}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, dueDate: e.target.value }))
                }
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={handleCancel}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-indigo-700"
            >
              Save
            </button>
          </div>
        </form>
      ) : (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => onToggle(task.id)}
              aria-label={`Mark "${task.title}" as ${
                task.completed ? "active" : "completed"
              }`}
              className="mt-1 h-4 w-4 shrink-0 cursor-pointer rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
            />

            <div className="min-w-0">
              <p
                className={`text-sm font-semibold leading-snug ${
                  task.completed
                    ? "text-slate-400 line-through"
                    : "text-slate-900"
                }`}
              >
                {task.title}
              </p>
              {task.description && (
                <p
                  className={`mt-0.5 text-xs ${
                    task.completed ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  {task.description}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pl-7 sm:pl-0">
            <span
              className={`rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${statusStyle}`}
            >
              {currentStatus}
            </span>

            <span
              className={`rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${badgeStyle}`}
            >
              {task.priority}
            </span>

            {task.dueDate && (
              <span className="text-xs text-slate-500">
                Due: {formatDueDate(task.dueDate)}
              </span>
            )}

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={startEditing}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => onDelete(task.id)}
                className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-white px-2.5 py-1 text-xs font-medium text-rose-600 transition hover:bg-rose-50"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </li>
  );
}