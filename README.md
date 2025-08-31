# Nooro Todo Backend

A simple Express.js + Prisma + MySQL REST API for a Todo app.

## Requirements

- Node.js 20+
- PNPM 9+
- MySQL database

## Setup

1. Create a `.env` file and set `DATABASE_URL`:

```env
DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/todoapp"
```

1. Install dependencies:

```bash
pnpm install
```

1. Run Prisma migrations and generate client:

```bash
pnpm db:migrate
# optional if needed
pnpm db:generate
```

1. Start the development server:

```bash
pnpm dev
```

- API base URL: `http://localhost:3001`

## Endpoints

- GET `/tasks` — List tasks
- POST `/tasks` — Create task
- GET `/tasks/:id` — Get task by id
- PUT `/tasks/:id` — Update task
- DELETE `/tasks/:id` — Delete task

## Health check

- GET `/health`

## API testing with api-tests.http

This repository includes a ready-to-use HTTP collection for manual testing using the VS Code "REST Client" extension.

- File: `nooro-todo-backend/api-tests.http`
- Requires:
  - Backend running at `http://localhost:3001` (`pnpm dev`)
  - VS Code extension: "REST Client" (humao.rest-client)

At the top of the file, these variables are defined:

- `@baseUrl` — the API base URL (default `http://localhost:3001`)
- `@contentType` — request content type
- `@taskId` — a sample Task ID used by GET/PUT/DELETE examples

Tip: After you create a task with the "Create Task" request, copy the `id` from the response and paste it into `@taskId` to test the other requests.

### How to run requests

Open `api-tests.http` in VS Code and click "Send Request" above any block.
