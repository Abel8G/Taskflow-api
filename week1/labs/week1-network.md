
# Week 01 — Network Investigation

## 1. Introduction

This investigation explores how HTTP communication works between a client and a server using Node.js.

For this project, I created a simple HTTP server using Node.js's built-in HTTP module without using Express or any other backend framework.

The purpose is to understand how a server receives HTTP requests, processes them, and sends HTTP responses back to clients.

## 2. What is HTTP?

HTTP stands for Hypertext Transfer Protocol.

It is an application-layer protocol that allows clients and servers to communicate over a network.

In this project:
- The client can be a web browser or Postman.
- The server is my Node.js application.
- The server listens on port 3000.
- The client sends HTTP requests.
- The server processes requests and returns HTTP responses.

## 3. Understanding the HTTP Server

I used the built-in Node.js HTTP module to create my server.

```javascript
import http from 'node:http';

const server = http.createServer((req, res) => {
    // Request handling logic
});

server.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
```

### Important Concepts

**http.createServer()**

Creates an HTTP server and accepts a callback function that executes whenever the server receives a request.

**req (Request)**

The request object contains information about the incoming HTTP request.

Important properties:
- `req.url`: The requested URL path.
- `req.method`: The HTTP method, such as GET or POST.
- `req.headers`: The request headers.

**res (Response)**

The response object is used to send an HTTP response back to the client.

Important methods:
- `res.writeHead()`: Sets the HTTP status code and response headers.
- `res.end()`: Sends the response body and finishes the response.

## 4. HTTP Routes Implemented

My TaskFlow server currently implements two GET routes and a fallback route.

| HTTP Method | Endpoint | Status Code | Description |
|---|---|---|---|
| GET | `/` | 200 | Returns a welcome message |
| GET | `/health` | 200 | Returns the health section response |
| Any unsupported request | Other paths or methods | 404 | Returns a JSON error message |

### Route 1: Welcome Route

Request:

```http
GET / HTTP/1.1
Host: localhost:3000
```

Response:

Status: `200 OK`

Content-Type: `application/json`

```json
{
    "status": 200,
    "result": "Welcome to Task-Flow"
}
```

This route confirms that the TaskFlow server is running and responding to HTTP requests.

### Route 2: Health Route

Request:

```http
GET /health HTTP/1.1
Host: localhost:3000
```

Response:

Status: `200 OK`

Content-Type: `application/json`

```json
{
    "status": 200,
    "result": "Health section"
}
```

This route provides a simple health-related response from the server.

### Route 3: Unsupported Routes

When a client requests an unsupported path or uses an unsupported HTTP method, the server returns a 404 response.

Request:

```http
GET /unknown HTTP/1.1
Host: localhost:3000
```

Response:

Status: `404 Not Found`

Content-Type: `application/json`

```json
{
    "status": 404,
    "message": "Route doesn't exist"
}
```

## 5. Understanding HTTP Status Codes

The server uses two HTTP status codes.

| Status Code | Meaning | Usage |
|---|---|---|
| 200 | OK | Request successfully handled |
| 404 | Not Found | Requested route does not exist |

HTTP status codes help clients understand the result of their requests.

## 6. Understanding JSON Responses

The server sends responses in JSON format.

Example:

```javascript
res.writeHead(200, {
    "Content-Type": "application/json"
});

res.end(JSON.stringify({
    status: 200,
    result: "Welcome to Task-Flow"
}));
```

Two important things happen:

1. `Content-Type: application/json` tells the client that the response contains JSON data.
2. `JSON.stringify()` converts a JavaScript object into a JSON string that can be sent through the HTTP response.

## 7. Client-Server Communication

The HTTP communication process in my TaskFlow project follows these steps:

1. The client sends an HTTP request to `localhost:3000`.
2. Node.js receives the request.
3. The server checks the request URL and HTTP method.
4. The server determines which route should handle the request.
5. The server sets the appropriate HTTP status code and response headers.
6. The server sends a JSON response using `res.end()`.
7. The client receives and displays the response.

## 8. Network Testing

I used Postman to test the HTTP endpoints.

| Test | Method | URL | Expected Result |
|---|---|---|---|
| Welcome | GET | `http://localhost:3000/` | 200 |
| Health | GET | `http://localhost:3000/health` | 200 |
| Unknown route | GET | `http://localhost:3000/unknown` | 404 |
| Unsupported method | POST | `http://localhost:3000/` | 404 |

Postman was used to inspect HTTP status codes, response headers, and JSON response bodies.

## 9. What I Learned

Through this investigation, I learned:

- How to create a raw HTTP server using Node.js.
- How to use the built-in `http` module.
- The difference between HTTP requests and HTTP responses.
- How to access request URLs and HTTP methods.
- How to implement basic routing using conditional statements.
- How to set response headers and HTTP status codes.
- How to send JavaScript objects as JSON responses.
- Why `JSON.stringify()` is necessary when sending JSON.
- How clients and servers communicate through HTTP.
- How to test HTTP endpoints using Postman.

## 10. Conclusion

This investigation helped me understand the fundamentals of HTTP communication and how Node.js handles incoming requests and outgoing responses.

By building TaskFlow without Express, I gained a better understanding of the underlying HTTP functionality that backend frameworks use internally.

This foundation will help me understand routing, middleware, and request handling when I start working with Express in later weeks.
