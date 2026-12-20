import { useMemo, useState } from "react";
import { Header } from "./components/Header";
import { TaskForm } from "./components/TaskForm";
import { TaskFilters } from "./components/TaskFilters";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { filterTasks, getTaskStats, formatDueDate } from "./utils/taskHelpers";

export default function App() {
  const [tasks, setTasks] = useLocalStorage("tm_tasks_v1", []);
  const [filters, setFilters] = useState({
    status: "all",
    priority: "all",
    query: "",
  });

  function handleAddTask(newTask) {
    setTasks((prev) => [newTask, ...prev]);
  }

  const stats = useMemo(() => getTaskStats(tasks), [tasks]);
  const visibleTasks = useMemo(
    () => filterTasks(tasks, filters),
    [tasks, filters]
  );

  return (
    <div className="min-h-screen bg-slate-50 py-8 text-slate-900">
      <main className="mx-auto max-w-5xl space-y-5 px-4">
        <Header stats={stats} />
        <TaskForm onAddTask={handleAddTask} />
        <TaskFilters filters={filters} onChange={setFilters} />

        {/* Temporary Phase 3 debug preview (replaced by TaskList in Phase 4) */}
        <section className="rounded-xl border border-dashed border-slate-300 bg-white p-4">
          <div className="mb-2 flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Phase 3 State Preview ({visibleTasks.length} shown)</span>
            <button
              type="button"
              onClick={() => setTasks([])}
              className="text-rose-600 hover:underline"
            >
              Clear tasks
            </button>
          </div>
          <ul className="space-y-2 text-sm">
            {visibleTasks.map((task) => (
              <li
                key={task.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-100 bg-slate-50 px-3 py-2"
              >
                <div>
                  <span className="font-medium">{task.title}</span>
                  {task.description && (
                    <span className="ml-2 text-slate-500">
                      — {task.description}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <span className="rounded bg-white px-2 py-0.5 ring-1 ring-slate-200">
                    {task.priority}
                  </span>
                  {task.dueDate && <span>{formatDueDate(task.dueDate)}</span>}
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}