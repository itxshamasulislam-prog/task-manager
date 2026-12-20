export function filterTasks(tasks, { status, priority, query }) {
    const normalizedQuery = query.trim().toLowerCase();

    return tasks.filter((task) => {
        const matchesStatus =
            status === "all" ||
            (status === "active" && !task.completed) ||
            (status === "completed" && task.completed);

        const matchesPriority =
            priority === "all" || task.priority === priority;

        const matchesQuery =
            !normalizedQuery ||
            task.title.toLowerCase().includes(normalizedQuery) ||
            (task.description || "").toLowerCase().includes(normalizedQuery);

        return matchesStatus && matchesPriority && matchesQuery;
    });
}

export function getTaskStats(tasks) {
    const total = tasks.length;
    const completed = tasks.filter((task) => task.completed).length;
    const active = total - completed;
    return { total, active, completed };
}

export function formatDueDate(dateString) {
    if (!dateString) return "";
    const [year, month, day] = dateString.split("-").map(Number);
    if (!year || !month || !day) return dateString;

    const date = new Date(year, month - 1, day);
    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
}

export function isTaskOverdue(task) {
    if (!task.dueDate || task.completed) return false;

    const [year, month, day] = task.dueDate.split("-").map(Number);
    if (!year || !month || !day) return false;

    const due = new Date(year, month - 1, day);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    return due < today;
}