# Task Manager – Day 3 OpenAPI Spec Contracts

## Project Overview

Task Manager is a simple web application that helps users organize and manage their daily tasks.

This project includes input validation, task completion functionality, an OpenAPI specification, Swagger UI documentation, and automated frontend tests.

## Technologies Used

- HTML
- CSS
- JavaScript
- OpenAPI 3.0.3
- Swagger UI
- Vitest
- jsdom
- Node.js and npm

## Project Structure

```text
Git_Branching_Day1/
│
├── docs/
│   ├── class-diagram.md
│   ├── er-diagram.md
│   ├── sequence-diagram.md
│   ├── openapi.yaml
│   └── swagger.html
│
├── tests/
│   └── script.test.js
│
├── index.html
├── style.css
├── script.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Features

- Add new tasks.
- Reject empty input.
- Reject spaces-only input.
- Mark tasks as completed.
- Toggle task completion.
- Clear input after adding a task.
- Display validation messages.

## OpenAPI Specification

The API contract is available at:

`docs/openapi.yaml`

It describes the following proposed REST API endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | /tasks | Get all tasks |
| POST | /tasks | Create a task |
| GET | /tasks/{taskId} | Get a task by ID |
| PUT | /tasks/{taskId} | Update a task |
| DELETE | /tasks/{taskId} | Delete a task |

The specification includes path variables, request schemas, response objects, and error responses.

**Note:** These endpoints are documented as an API contract. A working backend server has not yet been implemented.

## Swagger UI Documentation

Open `docs/swagger.html` through a local web server to view the API documentation.

For example, using VS Code Live Server, open `docs/swagger.html` and launch it with Live Server.

## Automated Testing

Vitest and jsdom are used to test the frontend functionality.

### Install dependencies

```bash
npm install
```

### Run tests

```bash
npm test
```

### Test cases

1. Reject empty task input.
2. Reject spaces-only task input.
3. Add a valid task.
4. Clear previous error messages.
5. Mark a task as completed.
6. Toggle task completion.

### Test Results

All 6 automated test cases passed successfully.

## Input Validation

The application uses JavaScript `.trim()` to remove leading and trailing spaces and reject empty task input.

## Future Improvements

- Implement a backend REST API.
- Connect a database to store tasks.
- Add user authentication.
- Implement API integration tests.
- Add task search and filtering.

## Conclusion

This project demonstrates frontend task management, API contract documentation using OpenAPI, Swagger UI documentation, and automated testing using Vitest.