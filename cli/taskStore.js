import { randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

import {
    readJson,
    writeJson,
} from "../src/utils/jsonUtils.js";

const currentDirectory = dirname(fileURLToPath(import.meta.url));

const TASKS_FILE = resolve(
    currentDirectory,
    "../data/tasks.json"
);

const VALID_PRIORITIES = ["low", "medium", "high"];

// Read all tasks from the JSON file.
export async function getTasks() {
    const tasks = await readJson(TASKS_FILE, []);

    if (!Array.isArray(tasks)) {
        throw new Error("Invalid task data. Expected a list of tasks.");
    }

    return tasks;
}

// Add a new task.
export async function addTask(title, priority = "medium") {
    if (typeof title !== "string" || !title.trim()) {
        throw new Error("Task title cannot be empty.");
    }

    if (!VALID_PRIORITIES.includes(priority)) {
        throw new Error(
            "Priority must be low, medium, or high."
        );
    }

    const tasks = await getTasks();

    const newTask = {
        id: randomUUID(),
        title: title.trim(),
        status: "todo",
        priority,
        createdAt: new Date().toISOString(),
    };

    tasks.push(newTask);

    await writeJson(TASKS_FILE, tasks);

    return newTask;
}

// Mark a task as completed.
export async function completeTask(id) {
    const tasks = await getTasks();

    const task = tasks.find((item) => item.id === id);

    if (!task) {
        throw new Error(`Task with ID "${id}" was not found.`);
    }

    task.status = "done";

    await writeJson(TASKS_FILE, tasks);

    return task;
}

// Delete a task.
export async function deleteTask(id) {
    const tasks = await getTasks();

    const task = tasks.find((item) => item.id === id);

    if (!task) {
        throw new Error(`Task with ID "${id}" was not found.`);
    }

    const updatedTasks = tasks.filter((item) => item.id !== id);

    await writeJson(TASKS_FILE, updatedTasks);

    return task;
}