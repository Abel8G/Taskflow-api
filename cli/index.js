import {
    addTask,
    getTasks,
    completeTask,
    deleteTask,
} from "./taskStore.js";

import {
    sortByDate,
    countByStatus,
    filterByStatus,
    paginate,
} from "../src/utils/taskHelpers.js";

function showHelp() {
    console.log(`
TaskFlow CLI

Usage:
  npm run cli -- add "<title>"
  npm run cli -- list
  npm run cli -- list --status <status>
  npm run cli -- done <id>
  npm run cli -- delete <id>

Examples:
  npm run cli -- add "Write report"
  npm run cli -- list
  npm run cli -- list --status todo
  npm run cli -- done 12345
  npm run cli -- delete 12345

Available statuses:
  todo, in-progress, done
`);
}

function displayTask(task) {
    console.log(`
ID:       ${task.id}
Title:    ${task.title}
Status:   ${task.status}
Priority: ${task.priority}
Created:  ${new Date(task.createdAt).toLocaleString()}
`);
}

async function handleAdd(args) {
    const title = args.join(" ");

    const task = await addTask(title);

    console.log("Task added successfully!");
    displayTask(task);
}

async function handleList(args) {
    const statusIndex = args.indexOf("--status");

    let tasks = await getTasks();

    if (statusIndex !== -1) {
        const status = args[statusIndex + 1];

        if (!status) {
            throw new Error("Please provide a status after --status.");
        }

        tasks = filterByStatus(tasks, status);
    }

    tasks = sortByDate(tasks, "desc");

    const counts = countByStatus(await getTasks());

    console.log("\nTask Summary");
    console.log("------------");
    console.log(`To do:        ${counts.todo}`);
    console.log(`In progress:  ${counts["in-progress"]}`);
    console.log(`Done:         ${counts.done}`);

    if (tasks.length === 0) {
        console.log("\nNo tasks found.");
        return;
    }

    const result = paginate(tasks, 1, 10);

    console.log("\nTasks");
    console.log("-----");

    for (const task of result.data) {
        console.log(
            `[${task.status.toUpperCase()}] ${task.title}`
        );
        console.log(`ID: ${task.id}`);
        console.log(`Priority: ${task.priority}`);
        console.log("");
    }

    if (result.pagination.totalPages > 1) {
        console.log(
            `Showing page 1 of ${result.pagination.totalPages}.`
        );
        console.log("Only the first 10 tasks are displayed.");
    }
}

async function handleDone(args) {
    const id = args[0];

    if (!id) {
        throw new Error("Please provide the task ID.");
    }

    const task = await completeTask(id);

    console.log("Task marked as completed!");
    displayTask(task);
}

async function handleDelete(args) {
    const id = args[0];

    if (!id) {
        throw new Error("Please provide the task ID.");
    }

    const task = await deleteTask(id);

    console.log(`Task "${task.title}" deleted successfully.`);
}

async function main() {
    const [command, ...args] = process.argv.slice(2);

    try {
        switch (command) {
            case "add":
                await handleAdd(args);
                break;

            case "list":
                await handleList(args);
                break;

            case "done":
                await handleDone(args);
                break;

            case "delete":
                await handleDelete(args);
                break;

            case "help":
            case "--help":
            case "-h":
            case undefined:
                showHelp();
                break;

            default:
                throw new Error(
                    `Unknown command: "${command}". Use "npm run cli -- help".`
                );
        }
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exitCode = 1;
    }
}

main();