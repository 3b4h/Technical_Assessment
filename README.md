# Full-Stack Calculator

A full-stack calculator application built with **React, TypeScript, and Go**. The application provides a responsive interface for performing basic arithmetic operations through a REST API, with input validation, error handling, automated tests, and Docker support.

## Features

- Basic arithmetic operations:
  - Addition
  - Subtraction
  - Multiplication
  - Division
- React frontend built with TypeScript.
- RESTful API developed with Go.
- Input validation on both frontend and backend.
- Error handling for invalid inputs and division by zero.
- Responsive user interface.
- Automated frontend and backend tests.
- Test coverage reports.
- Dockerized deployment using Docker Compose.

## Tech Stack

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- Lucide React
- Vitest
- React Testing Library

### Backend
- Go
- Standard Library (`net/http`, `encoding/json`)
- Go testing package

### Infrastructure
- Docker
- Docker Compose
- Nginx

## Project Structure

```text
fullstack_calculator/
├── backend/
│   ├── cmd/
│   │   └── api/
│   │       └── main.go
│   ├── internal/
│   │   ├── calculator/
│   │   │   ├── service.go
│   │   │   └── service_test.go
│   │   └── handler/
│   │       ├── handler.go
│   │       └── handler_test.go
│   └── Dockerfile
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Calculator.tsx
│   │   │   ├── Calculator.test.tsx
│   │   │   ├── Display.tsx
│   │   │   ├── NumberInput.tsx
│   │   │   └── OperationSelector.tsx
│   │   ├── constants/
│   │   │   └── operations.ts
│   │   ├── services/
│   │   │   ├── calculatorService.ts
│   │   │   └── calculatorService.test.ts
│   │   ├── types/
│   │   │   └── calculator.ts
│   │   ├── test/
│   │   │   └── setup.ts
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   ├── Dockerfile
│   ├── nginx.conf
│   └── pnpm-workspace.yaml
│
├── compose.yaml
└── README.md
```

## Getting Started

### Prerequisites

To run the application locally, make sure you have installed:

- [Go](https://go.dev/dl/)
- [Node.js](https://nodejs.org/)
- [pnpm](https://pnpm.io/)
- [Docker](https://www.docker.com/) and Docker Compose (optional, for containerized deployment).

### 1. Clone the repository

```bash
git clone https://github.com/3b4h/Technical_Assessment.git
cd Technical_Assessment
```

### 2. Run the Backend

Navigate to the backend directory:

```bash
cd backend
```

Start the API server:

```bash
go run ./cmd/api
```

The backend will be available at:

```text
http://localhost:8080
```

### 3. Run the Frontend

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
pnpm install
```

Start the development server:

```bash
pnpm dev
```

The frontend will be available at:

```text
http://localhost:5173
```

The Vite development server proxies API requests to the Go backend.

## API Documentation

### Base URL

```text
http://localhost:8080
```

### Health Check

**GET** `/health`

Checks whether the backend service is running.

Example:

```bash
curl http://localhost:8080/health
```

### Perform a Calculation

**POST** `/api/v1/calculations`

Accepts two numeric operands and an arithmetic operation.

#### Request Body

```json
{
  "operation": "add",
  "a": 10,
  "b": 5
}
```

#### Successful Response

HTTP Status: `200 OK`

```json
{
  "operation": "add",
  "result": 15
}
```

### Supported Operations

| Operation | Description | Example |
|---|---|---|
| `add` | Addition | 10 + 5 = 15 |
| `subtract` | Subtraction | 10 - 5 = 5 |
| `multiply` | Multiplication | 10 × 5 = 50 |
| `divide` | Division | 10 ÷ 5 = 2 |

### Error Handling

The API validates incoming requests and returns appropriate HTTP error responses when invalid data is provided.

Examples of handled cases:

- Missing operands.
- Invalid JSON payloads.
- Unknown JSON fields.
- Unsupported arithmetic operations.
- Division by zero.

Example error response:

```json
{
  "error": "division by zero"
}
```

The frontend also validates user input and displays API errors to the user.

## Testing

The project includes automated tests for both frontend and backend components.

### Backend Tests

Navigate to the backend directory:

```bash
cd backend
```

Run all tests:

```bash
go test ./...
```

Run static analysis:

```bash
go vet ./...
```

Generate a coverage report:

```bash
go test -coverprofile=coverage.out ./...
go tool cover -func=coverage.out
```

To generate an HTML coverage report:

```bash
go tool cover -html=coverage.out
```

### Frontend Tests

Navigate to the frontend directory:

```bash
cd frontend
```

Run all tests:

```bash
pnpm test:run
```

Generate a coverage report:

```bash
pnpm test:coverage
```

### Frontend Test Coverage

Latest test execution:

| Metric | Result |
|---|---:|
| Test files passed | 2 |
| Tests passed | 11 |
| Statements | 93.51% |
| Branches | 91.54% |
| Functions | 88.23% |
| Lines | 93.51% |

Coverage is measured using Vitest with the V8 provider.

## Docker Deployment

The application can also be executed using Docker Compose. This starts both the Go API and the React frontend in separate containers.

From the project root, run:

```bash
docker compose up --build
```

Once the containers are running, access the application at:

```text
http://localhost:5173
```

The frontend is served through Nginx, which also proxies API requests to the backend container.

To stop the containers:

```bash
docker compose down
```

## Architecture and Design Decisions

### Backend

The backend follows a simple layered structure to separate business logic from HTTP handling.

- **Calculator service:** Contains the arithmetic operations and business rules.
- **HTTP handler:** Manages incoming requests, JSON decoding, validation, and HTTP responses.
- **API entry point:** Configures and starts the HTTP server.

This separation improves maintainability, testability, and readability.

The Go standard library was preferred over additional frameworks because the application has a small and well-defined API surface.

### Frontend

The frontend separates UI components, API communication, types, and constants.

- **Components:** Handle the calculator interface and user interactions.
- **Services:** Encapsulate communication with the backend API.
- **Types:** Define request and response structures using TypeScript.
- **Constants:** Centralize supported arithmetic operations.

This structure keeps components focused and makes the application easier to maintain and extend.

### API Communication

The frontend communicates with the backend through HTTP requests using JSON.

A relative API path is used so that requests can be routed through Vite during development and Nginx during Docker deployment.

### No Database

A database was intentionally omitted because calculations are stateless and do not require persistent storage.

## AI Assistance

AI tools were used as development support throughout the implementation process.

Examples of prompts used during development:

- "Help me design a clean project structure for a React and Go full-stack application."
- "Explain how to implement a REST API in Go using the standard library."
- "Help me implement request validation and error handling for a JSON API."
- "Explain how to structure API communication in a React application using TypeScript."
- "Help me write unit tests for React components and API services using Vitest."
- "Explain how to configure Docker Compose to run a React frontend and Go backend together."

AI assistance was used to support implementation, understand technical concepts, review solutions, and troubleshoot development issues. The application was tested locally, including frontend-to-backend integration and containerized execution.

## Author

Developed as a full-stack technical assessment.

**GitHub:** [3b4h](https://github.com/3b4h)
