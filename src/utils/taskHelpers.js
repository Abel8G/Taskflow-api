
const VALID_STATUSES = ["todo", "in-progress", "done"];

/**
 * Returns tasks matching the requested status.
 */
export function filterByStatus(tasks, status) {
    if (!VALID_STATUSES.includes(status)) {
        throw new Error(`Invalid task status: ${status}`);
    }

    return tasks.filter((task) => task.status === status);
}

/**
 * Returns tasks sorted by creation date.
 *
 * order can be:
 * "asc"  - oldest first
 * "desc" - newest first
 */
export function sortByDate(tasks, order = "desc") {
    if (order !== "asc" && order !== "desc") {
        throw new Error("Sort order must be 'asc' or 'desc'.");
    }

    return [...tasks].sort((a, b) => {
        const dateA = new Date(a.createdAt).getTime();
        const dateB = new Date(b.createdAt).getTime();

        return order === "asc"
            ? dateA - dateB
            : dateB - dateA;
    });
}

/**
 * Counts tasks grouped by status.
 */
export function countByStatus(tasks) {
    return tasks.reduce(
        (counts, task) => {
            counts[task.status]++;
            return counts;
        },
        {
            todo: 0,
            "in-progress": 0,
            done: 0,
        }
    );
}

/**
 * Returns a specific page of tasks.
 */
export function paginate(tasks, page = 1, limit = 10) {
    if (!Number.isInteger(page) || page < 1) {
        throw new Error("Page must be a positive integer.");
    }

    if (!Number.isInteger(limit) || limit < 1) {
        throw new Error("Limit must be a positive integer.");
    }

    const startIndex = (page - 1) * limit;

    const paginatedTasks = tasks.slice(
        startIndex,
        startIndex + limit
    );

    return {
        data: paginatedTasks,
        pagination: {
            page,
            limit,
            totalItems: tasks.length,
            totalPages: Math.ceil(tasks.length / limit),
        },
    };
}
