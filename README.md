# Bank CRUD API · DDD + MVC · Node 22 + TypeScript

A clean, well-structured CRUD API for a simple bank system, showcasing Domain-Driven Design (DDD), MVC, and clean architecture with Fastify and Zod.

<p align="center">
  <a href="https://nodejs.org/" target="_blank"><img alt="Node" src="https://img.shields.io/badge/Node-22.x-339933?logo=node.js&logoColor=white"></a>
  <a href="https://www.typescriptlang.org/" target="_blank"><img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white"></a>
  <a href="https://fastify.dev/" target="_blank"><img alt="Fastify" src="https://img.shields.io/badge/Fastify-5.x-000000?logo=fastify&logoColor=white"></a>
  <a href="#api-documentation-swaggeropenapi"><img alt="Swagger" src="https://img.shields.io/badge/OpenAPI-Swagger-85EA2D?logo=swagger&logoColor=black"></a>
  <a><img alt="License" src="https://img.shields.io/badge/License-MIT-blue.svg"></a>
</p>

---

## Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Quickstart](#quickstart)
- [Configuration](#configuration)
- [API Documentation (Swagger/OpenAPI)](#api-documentation-swaggeropenapi)
- [Endpoints Overview](#endpoints-overview)
- [Examples (cURL)](#examples-curl)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Error Handling](#error-handling)
- [Development](#development)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

---

## Features
- Customers: create, list, get, update, delete
- Accounts: create, list, get, update, delete
- Zod validation at the HTTP boundary + domain invariants
- Functional Result type for explicit success/error flows
- Centralized error handling mapped to proper HTTP status codes
- OpenAPI/Swagger UI at `/docs`

## Tech Stack
- Node.js 22 (ESM, NodeNext)
- Fastify 5
- TypeScript 5
- Zod (validation)
- @fastify/swagger + @fastify/swagger-ui (docs)
- ESLint (Standard with TypeScript)
- Vitest (scripts ready; add tests as needed)

## Quickstart
```bash
# Install dependencies
npm install

# Dev (watch) — runs the app via tsx
yarn dev # or: npm run dev

# Build TypeScript to dist/
npm run build

# Start compiled app
npm start
```
By default the server listens on: `http://0.0.0.0:3000`.

## Configuration
- `PORT` (default: `3000`)
- `HOST` (default: `0.0.0.0`)

Example:
```bash
HOST=127.0.0.1 PORT=4000 npm start
```

## API Documentation (Swagger/OpenAPI)
- Swagger UI: `http://localhost:3000/docs`
- Raw OpenAPI JSON: `http://localhost:3000/docs/json`
- API base path: all endpoints are under `/api`

## Endpoints Overview
Customers
- POST `/api/customers`
- GET `/api/customers`
- GET `/api/customers/:id`
- PUT `/api/customers/:id`
- DELETE `/api/customers/:id`

Accounts
- POST `/api/accounts`
- GET `/api/accounts`
- GET `/api/accounts/:id`
- PUT `/api/accounts/:id`
- DELETE `/api/accounts/:id`

Responses (summary)
- Create (201): `{ "id": string }`
- Get (200): entity DTO (see Swagger)
- List (200): array of DTOs
- Update/Delete (204): no content
- Errors (400/404/422): `{ "error": string, "message": string }`

## Examples (cURL)
Create customer
```bash
curl -s -X POST http://localhost:3000/api/customers \
  -H "content-type: application/json" \
  -d '{"name":"Alice","email":"alice@example.com"}' | jq
```

Create account
```bash
curl -s -X POST http://localhost:3000/api/accounts \
  -H "content-type: application/json" \
  -d '{"customerId":"<CUSTOMER_ID>","initialBalance":1000}' | jq
```

List accounts
```bash
curl -s http://localhost:3000/api/accounts | jq
```

## Architecture
- Controllers validate input with Zod and delegate to Use Cases
- Use Cases orchestrate domain logic and repositories and return `Result<Success, DomainError>`
- Domain encapsulates invariants (Entities), and repository interfaces (ports)
- Infrastructure provides adapters (HTTP, in-memory persistence)
- Central error handler maps domain/validation errors to HTTP responses

## Project Structure
```
src/
  app.ts                         # Fastify app builder (plugins, schemas, routes)
  server.ts                      # Process bootstrap (listen)
  config/env.ts                  # Host/Port config
  container/container.ts         # Composition root / DI wiring
  domain/                        # Core business model (Entities, Repos)
    accounts/
    customers/
  application/                   # Use cases, DTOs, mappers
    accounts/
    customers/
  infrastructure/                # Adapters (HTTP, persistence, etc.)
    persistence/inmemory/
    web/http/controllers/
    web/http/routes/
    web/http/errors/
  shared/                        # Cross-cutting (Result, Errors)
```

## Error Handling
Centralized handler: `src/infrastructure/web/http/errors/errorHandler.ts`
- ZodError -> 400 (validation failure)
- ValidationError -> 400
- NotFoundError -> 404
- DomainError (generic) -> 422
- Unhandled -> statusCode (if present) or 500

## Development
Scripts
```json
{
  "dev": "tsx watch src/server.ts",
  "build": "tsc -p tsconfig.json",
  "start": "node dist/server.js",
  "lint": "eslint .",
  "test": "vitest run",
  "test:watch": "vitest"
}
```

- Lint: `npm run lint`
- Tests: `npm test` or `npm run test:watch`

## Troubleshooting
- "Cannot find module dist/server.js": run `npm run build` before `npm start`.
- `tsc: not found`: `npm i -D typescript`.
- `TS5058: tsconfig.json does not exist`: ensure `tsconfig.json` is present.
- Node types missing (`process`, `node:crypto`): `npm i -D @types/node`.
- npm ERESOLVE conflicts: ensure compatible versions or `npm i --legacy-peer-deps`.
- PowerShell: use new lines instead of `&&` to chain commands.

## Contributing
- Keep layers separated (domain/application/infrastructure)
- Prefer small, focused PRs
- Add or update Swagger schemas when changing endpoints

## License
MIT