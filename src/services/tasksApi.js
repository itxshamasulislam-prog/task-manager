import { supabase } from "../lib/supabaseClient";

function toTask(row) {
    return {
        id: row.id,
        title: row.title,
        description: row.description ?? "",
        priority: row.priority ?? "medium",
        dueDate: row.due_date ?? "",
        completed: Boolean(row.completed),
        createdAt: row.created_at,
    };
}

export async function fetchTasks() {
    const { data, error } = await supabase
        .from("tasks")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) throw error;
    return (data ?? []).map(toTask);
}

export async function createTask(task) {
    const payload = {
        title: task.title.trim(),
        description: (task.description ?? "").trim(),
        priority: task.priority ?? "medium",
        due_date: task.dueDate || null,
        completed: Boolean(task.completed),
    };

    const { data, error } = await supabase
        .from("tasks")
        .insert(payload)
        .select()
        .single();

    if (error) throw error;
    return toTask(data);
}

export async function updateTask(id, updates) {
    const payload = {};
    if (updates.title !== undefined) payload.title = updates.title.trim();
    if (updates.description !== undefined)
        payload.description = updates.description.trim();
    if (updates.priority !== undefined) payload.priority = updates.priority;
    if (updates.dueDate !== undefined) payload.due_date = updates.dueDate || null;
    if (updates.completed !== undefined) payload.completed = updates.completed;

    const { data, error } = await supabase
        .from("tasks")
        .update(payload)
        .eq("id", id)
        .select()
        .single();

    if (error) throw error;
    return toTask(data);
}

export async function deleteTask(id) {
    const { error } = await supabase.from("tasks").delete().eq("id", id);
    if (error) throw error;
}