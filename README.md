
# TaskFlow API

A simple backend API built with raw Node.js HTTP as part of my backend development learning journey.

The purpose of this project is to understand the fundamentals of HTTP communication, server creation, request handling, routing, and JSON responses without using Express.

## Technologies Used

- Node.js
- JavaScript (ES Modules)
- Built-in Node.js HTTP module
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

This project uses Node.js built-in functionality and does not require external backend frameworks.

## Running the Server

### Development Mode

Start the development server:

```bash
npm run dev
```

The development script uses Node.js watch mode to automatically restart the server when the source file changes.

### Normal Mode

Start the server:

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

This project also includes a script that demonstrates how to make HTTP requests using the built-in Node.js Fetch API.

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

## Project Structure

```text
taskflow-api/
│
├── src/
│   └── server.js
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

## Environment Configuration

| Tool | Version |
|---|---|
| Node.js | 22 or newer |
| npm | Version bundled with Node.js |
| JavaScript | ES Modules |
| HTTP Server | Node.js built-in HTTP module |

## Learning Objectives

This project focuses on understanding:

1. Creating HTTP servers using Node.js.
2. Handling incoming HTTP requests.
3. Understanding HTTP methods and URL paths.
4. Implementing basic routing without Express.
5. Sending JSON responses.
6. Understanding HTTP status codes.
7. Making HTTP requests using Fetch.
8. Testing API endpoints with Postman.

## Scope

The first week focuses only on establishing the Node.js server foundation.

The project intentionally does not include:

- Express.js
- MongoDB
- Authentication
- CRUD operations
- Database integration

These features will be introduced in later stages of the learning journey.

## Author

Created as part of my backend development learning journey.

## License

This project is available for educational purposes.
