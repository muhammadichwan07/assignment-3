# Todo Application

A simple Todo application built as part of the Devscale Full-Stack JavaScript program.

The application allows users to create and view Todo items, with data persisted in a SQLite database.

## Features

- Create a new Todo.
- Display a list of Todos.
- Store Todo data in SQLite.
- Persist data across browser refreshes.

## Tech Stack

| Category | Technology |
|---|---|
| Runtime & Package Manager | Bun |
| Framework | TanStack Start |
| Frontend | React |
| Language | TypeScript |
| Database | SQLite |
| ORM | Drizzle ORM |
| Styling | Tailwind CSS |
| Linting & Formatting | Biome |

## Getting Started

### Prerequisites

- Bun installed on your machine.

### 1. Clone the Repository

```bash
git clone https://github.com/muhammadichwan07/assignment-3.git
cd assignment-3
```

### 2. Install Dependencies

```bash
bun install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root:

```env
DB_FILE_NAME=file:dev.db
```

### 4. Run Database Migrations

```bash
bun run db:migrate
```

### 5. Start Development Server

```bash
bun --bun run dev
```

Open the local URL displayed in your terminal (default: `http://localhost:3000`).

## Available Scripts

| Command | Description |
|---|---|
| `bun --bun run dev` | Start development server |
| `bun run build` | Build for production |
| `bun run preview` | Preview production build |
| `bun run check` | Run Biome checks |
| `bun run lint` | Run linting |
| `bun run format` | Format source files |
| `bun run db:generate` | Generate database migrations |
| `bun run db:migrate` | Apply database migrations |
| `bun run db:studio` | Open Drizzle Studio |

## Project Structure

```text
src/
├── db/
│   ├── index.ts
│   └── schema.ts
├── routes/
│   ├── __root.tsx
│   └── index.tsx
└── server/
    └── todos.ts

drizzle/
└── migrations/
```

## Learning Context

Developed as part of the Devscale Full-Stack JavaScript program, focusing on:

- React fundamentals
- Server functions
- Database integration
- Drizzle ORM
- Create and Read operations
- Data persistence
