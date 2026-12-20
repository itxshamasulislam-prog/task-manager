import { useMemo, useState } from "react";
import { Header } from "./components/Header";
import { TaskForm } from "./components/TaskForm";
import { TaskFilters } from "./components/TaskFilters";
import { TaskList } from "./components/TaskList";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { filterTasks, getTaskStats } from "./utils/taskHelpers";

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

  function handleToggleTask(id) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function handleUpdateTask(id, updates) {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...updates } : task))
    );
  }

  function handleDeleteTask(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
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
        <TaskList
          tasks={visibleTasks}
          hasAnyTasks={tasks.length > 0}
          onToggle={handleToggleTask}
          onUpdate={handleUpdateTask}
          onDelete={handleDeleteTask}
          onClearFilters={handleClearFilters}
        />
      </main>
    </div>
  );
}