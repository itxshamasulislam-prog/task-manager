export function isTaskOverdue(task) {
    if (!task.dueDate || task.completed) return false;

    const [year, month, day] = task.dueDate.split("-").map(Number);
    if (!year || !month || !day) return false;

    const due = new Date(year, month - 1, day);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    return due < today;
}