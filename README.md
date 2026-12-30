# TaskFlow API

A simple backend API and command-line task manager built with raw Node.js as part of my backend development learning journey.

The project is developed in stages, beginning with HTTP fundamentals and gradually introducing Node.js modules, asynchronous file operations, and practical application development.

## Technologies Used

- Node.js
- JavaScript (ES Modules)
- Built-in Node.js HTTP module
- Node.js File System (`fs/promises`)
- Git and GitHub
- Postman

## Requirements

Make sure you have the following installed:

- Node.js 22 or newer
- npm
- Git

Check your installed versions:

```bash
node --version
npm --version
git --version
```

## Project Setup

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/taskflow-api.git
```

Navigate into the project directory:

```bash
cd taskflow-api
```

Install dependencies:

```bash
npm install
```

This project primarily uses built-in Node.js functionality and does not require external backend frameworks.

# Week 1: Node.js HTTP Fundamentals

The first stage focuses on understanding HTTP communication and creating a server without using Express.

## Running the Server

### Development Mode

```bash
npm run dev
```

The development script uses Node.js watch mode to automatically restart the server when the source file changes.

### Normal Mode

```bash
npm start
```

The server runs at:

```text
http://localhost:3000
```

## API Endpoints

### 1. Welcome Route

**Endpoint:**

```http
GET /
```

**Description:**

Returns a welcome message from the TaskFlow API.

**Successful Response:**

Status: `200 OK`

```json
{
    "status": 200,
    "result": "Welcome to Task-Flow"
}
```

### 2. Health Route

**Endpoint:**

```http
GET /health
```

**Description:**

Returns a simple health-related response from the server.

**Successful Response:**

Status: `200 OK`

```json
{
    "status": 200,
    "result": "Health section"
}
```

### 3. Unsupported Routes

Any unsupported route or HTTP method returns a JSON error response.

**Example:**

```http
GET /unknown
```

**Response:**

Status: `404 Not Found`

```json
{
    "status": 404,
    "message": "Route doesn't exist"
}
```

## Fetching External API Data

This project also includes a script demonstrating how to make HTTP requests using the built-in Node.js Fetch API.

The script fetches TODO data from JSONPlaceholder.

Run the script:

```bash
node week1/labs/fetch-todos.js
```

Public API used:

https://jsonplaceholder.typicode.com/todos

The script demonstrates:

- Making HTTP GET requests.
- Receiving HTTP responses.
- Checking response status.
- Parsing JSON using `response.json()`.
- Printing returned data.

# Week 2: TaskFlow CLI

The second stage introduces a command-line task manager that stores tasks locally in a JSON file.

It demonstrates how to build a practical Node.js application using ES modules, asynchronous file operations, and reusable utility functions.

## Running the CLI

All CLI commands use the following format:

```bash
npm run cli -- <command>
```

The `--` separates npm arguments from arguments passed to the CLI application.

## Available Commands

### 1. Add a Task

Create a new task:

```bash
npm run cli -- add "Write project documentation"
```

New tasks are created with:

- Status: `todo`
- Priority: `medium`
- Automatically generated unique ID.
- Automatically generated creation date.

### 2. List Tasks

Display all saved tasks:

```bash
npm run cli -- list
```

Filter tasks by status:

```bash
npm run cli -- list --status todo
```

Available statuses:

- `todo`
- `in-progress`
- `done`

The list command also displays a summary of tasks grouped by status.

### 3. Complete a Task

Mark a task as completed using its ID:

```bash
npm run cli -- done <task-id>
```

Example:

```bash
npm run cli -- done 12345
```

### 4. Delete a Task

Delete a task using its ID:

```bash
npm run cli -- delete <task-id>
```

### 5. Display Help

Display available commands and usage instructions:

```bash
npm run cli -- help
```

## Task Structure

Each task follows this structure:

```json
{
    "id": "generated-unique-id",
    "title": "Write project documentation",
    "status": "todo",
    "priority": "medium",
    "createdAt": "2026-12-30T10:00:00.000Z"
}
```

### Task Statuses

| Status | Description |
|---|---|
| `todo` | Task has not been started. |
| `in-progress` | Task is currently being worked on. |
| `done` | Task has been completed. |

### Task Priorities

| Priority | Description |
|---|---|
| `low` | Low-priority task. |
| `medium` | Normal-priority task. |
| `high` | High-priority task. |

New tasks currently receive the default `medium` priority.

## Data Storage

Tasks are stored locally in:

```text
data/tasks.json
```

The application uses Node.js `fs/promises` to perform asynchronous file operations.

The JSON utility module provides:

- `readJson(path, fallback)` – reads and parses JSON data, returning a fallback when the file does not exist.
- `writeJson(path, data)` – writes JSON data using a temporary file followed by a rename operation.

The temporary-file approach helps prevent partially written task files from replacing the existing data.

Task data is local to the development environment and is intentionally excluded from Git.

## Error Handling

The CLI provides readable error messages for invalid operations.

Examples of invalid commands:

```bash
npm run cli -- add ""
npm run cli -- done invalid-id
npm run cli -- delete invalid-id
npm run cli -- list --status invalid
npm run cli -- unknown
```

Invalid operations return an error message and a non-zero process exit code.

## Reusable Utility Functions

The project also includes reusable task helper functions:

| Function | Purpose |
|---|---|
| `filterByStatus()` | Filters tasks by status. |
| `sortByDate()` | Sorts tasks by creation date. |
| `countByStatus()` | Counts tasks grouped by status. |
| `paginate()` | Divides task lists into pages. |

These functions are kept separate from the CLI application to encourage modular and reusable code.

# Project Structure

```text
taskflow-api/
│
├── cli/
│   ├── index.js
│   └── taskStore.js
│
├── data/
│   └── tasks.json          # Generated locally, ignored by Git
│
├── src/
│   ├── server.js
│   └── utils/
│       ├── jsonUtils.js
│       └── taskHelpers.js
│
├── week1/
│   └── labs/
│       ├── fetch-todos.js
│       └── week1-network.md
│
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

# Environment Configuration

| Tool | Version |
|---|---|
| Node.js | 22 or newer |
| npm | Version bundled with Node.js |
| JavaScript | ES Modules |
| HTTP Server | Node.js built-in HTTP module |
| File Storage | Local JSON file |

# Learning Objectives

This project focuses on understanding:

1. Creating HTTP servers using Node.js.
2. Handling incoming HTTP requests.
3. Understanding HTTP methods and URL paths.
4. Implementing basic routing without Express.
5. Sending JSON responses.
6. Understanding HTTP status codes.
7. Making HTTP requests using Fetch.
8. Working with ES modules and imports/exports.
9. Using asynchronous file operations with `fs/promises`.
10. Reading and writing JSON data.
11. Building command-line applications.
12. Organizing code into reusable modules.
13. Handling errors in asynchronous applications.
14. Practicing Git branching and project version control.

# Scope

The project is developed incrementally as part of a backend development learning journey.

Week 1 focuses on establishing the Node.js server foundation.

Week 2 introduces a local command-line task manager and asynchronous JSON file storage.

The CLI is a separate application component and does not expose task-management commands as HTTP endpoints.

Future stages may introduce additional backend concepts and functionality.

## Author

Created as part of my backend development learning journey.

## License

This project is available for educational purposes.