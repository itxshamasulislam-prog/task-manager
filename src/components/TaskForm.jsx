import { useState } from "react";

const INITIAL_FORM = {
  title: "",
  description: "",
  priority: "medium",
  dueDate: "",
};

function createTaskId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `task-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function TaskForm({ onAddTask }) {
  const [form, setForm] = useState(INITIAL_FORM);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const trimmedTitle = form.title.trim();
    if (!trimmedTitle) return;

    onAddTask({
      id: createTaskId(),
      title: trimmedTitle,
      description: form.description.trim(),
      priority: form.priority,
      dueDate: form.dueDate,
      completed: false,
      createdAt: new Date().toISOString(),
    });

    setForm(INITIAL_FORM);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-sm"
    >
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end">
        <div className="md:col-span-4">
          <label
            htmlFor="task-title"
            className="mb-1 block text-xs font-medium text-slate-600"
          >
            Task title...
          </label>
          <input
            id="task-title"
            type="text"
            name="title"
            placeholder="Prepare Q1 project presentation"
            value={form.title}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div className="md:col-span-3">
          <label
            htmlFor="task-description"
            className="mb-1 block text-xs font-medium text-slate-600"
          >
            Short notes (optional)
          </label>
          <input
            id="task-description"
            type="text"
            name="description"
            placeholder="Review slide deck and update timeline"
            value={form.description}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor="task-priority"
            className="mb-1 block text-xs font-medium text-slate-600"
          >
            Priority
          </label>
          <select
            id="task-priority"
            name="priority"
            value={form.priority}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor="task-due-date"
            className="mb-1 block text-xs font-medium text-slate-600"
          >
            Date
          </label>
          <input
            id="task-due-date"
            type="date"
            name="dueDate"
            value={form.dueDate}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div className="md:col-span-2">
  <button
    type="submit"
    className="group inline-flex h-[38px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm ring-1 ring-inset ring-indigo-500/30 transition duration-150 hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow active:translate-y-0 active:bg-indigo-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
  >
    <svg
      className="h-4 w-4 transition-transform duration-150 group-hover:scale-110"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
    </svg>
    <span>Add Task</span>
  </button>
</div>
      </div>
    </form>
  );
}