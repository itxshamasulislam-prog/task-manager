import { useEffect, useMemo, useState } from "react";
import { Header } from "./components/Header";
import { TaskForm } from "./components/TaskForm";
import { TaskFilters } from "./components/TaskFilters";
import { TaskList } from "./components/TaskList";
import {
  fetchTasks,
  createTask,
  updateTask,
  deleteTask,
} from "./services/tasksApi";
import { filterTasks, getTaskStats } from "./utils/taskHelpers";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({
    status: "all",
    priority: "all",
    query: "",
  });

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        setLoading(true);
        setError("");
        const rows = await fetchTasks();
        if (active) setTasks(rows);
      } catch (err) {
        if (active) {
          setError(err?.message || "Failed to load tasks from Supabase.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  async function handleAddTask(newTask) {
    try {
      setError("");
      const created = await createTask(newTask);
      setTasks((prev) => [created, ...prev]);
    } catch (err) {
      setError(err?.message || "Failed to create task.");
    }
  }

  async function handleToggleTask(id) {
    const current = tasks.find((t) => t.id === id);
    if (!current) return;

    const nextCompleted = !current.completed;
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: nextCompleted } : task
      )
    );

    try {
      setError("");
      const updated = await updateTask(id, { completed: nextCompleted });
      setTasks((prev) =>
        prev.map((task) => (task.id === id ? updated : task))
      );
    } catch (err) {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === id ? { ...task, completed: current.completed } : task
        )
      );
      setError(err?.message || "Failed to update task.");
    }
  }

  async function handleUpdateTask(id, updates) {
    const previous = tasks;
    try {
      setError("");
      const updated = await updateTask(id, updates);
      setTasks((prev) =>
        prev.map((task) => (task.id === id ? updated : task))
      );
    } catch (err) {
      setTasks(previous);
      setError(err?.message || "Failed to save changes.");
    }
  }

  async function handleDeleteTask(id) {
    const previous = tasks;
    setTasks((prev) => prev.filter((task) => task.id !== id));

    try {
      setError("");
      await deleteTask(id);
    } catch (err) {
      setTasks(previous);
      setError(err?.message || "Failed to delete task.");
    }
  }

  function handleClearFilters() {
    setFilters({ status: "all", priority: "all", query: "" });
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

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
          >
            {error}
          </div>
        )}

        {loading ? (
          <div className="rounded-xl border border-slate-200 bg-white px-6 py-10 text-center text-sm text-slate-500">
            Loading tasks from Supabase...
          </div>
        ) : (
          <TaskList
            tasks={visibleTasks}
            hasAnyTasks={tasks.length > 0}
            onToggle={handleToggleTask}
            onUpdate={handleUpdateTask}
            onDelete={handleDeleteTask}
            onClearFilters={handleClearFilters}
          />
        )}
      </main>
    </div>
  );
}