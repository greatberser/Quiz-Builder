# Quiz Builder

A full-stack app for creating, browsing, and reviewing custom quizzes with **Boolean**, **short-answer (Input)**, and **Checkbox** questions.

- **Backend:** Node.js, Express, TypeScript, Prisma, PostgreSQL (`backend/`)
- **Frontend:** Next.js (App Router), TypeScript, Tailwind CSS, React Hook Form, Zod (`frontend/`)

## Prerequisites

- Node.js 20+
- Docker (for local PostgreSQL), or an existing PostgreSQL instance

## 1. Set up the database

Start PostgreSQL in a container:

```bash
docker run -d --name quiz-builder-postgres \
  -e POSTGRES_USER=quiz_builder \
  -e POSTGRES_PASSWORD=quiz_builder \
  -e POSTGRES_DB=quiz_builder \
  -p 5433:5432 \
  -v quiz-builder-postgres-data:/var/lib/postgresql/data \
  postgres:16-alpine
```

(If you have the `docker compose` plugin installed, `docker compose up -d` from the repo root does the same thing using `docker-compose.yml`.)

This exposes Postgres on `localhost:5433` (mapped to avoid clashing with a default local Postgres on `5432`) with user/password/database all set to `quiz_builder`.

Next time, just `docker start quiz-builder-postgres` to bring it back up.

## 2. Start the backend

```bash
cd backend
cp .env.example .env
npm install
npm run prisma:migrate   # creates the database tables
npm run dev               # starts the API on http://localhost:4000
```

## 3. Start the frontend

In a second terminal:

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev   # starts the app on http://localhost:3000
```

Open http://localhost:3000 — `/create` to build a quiz, `/quizzes` to browse and delete, `/quizzes/:id` for a read-only view.

## 4. Create a sample quiz

Either use the UI at `/create`, or seed one from the backend:

```bash
cd backend
npm run prisma:seed
```

This creates a "General Knowledge" quiz with one question of each type (Boolean, Input, Checkbox).

## Notes

- `.env` / `.env.local` are git-ignored; use the `.env.example` files as templates.
- `npm run lint` / `npm run format:check` are available in both `backend/` and `frontend/`.
