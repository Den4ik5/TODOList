# Task Manager SPA

Single page application for task management built with React, TypeScript and Vite.

## Stack

- React + TypeScript
- Vite
- Redux Toolkit + RTK Query
- React Router
- react-hook-form + zod
- MUI
- JSON Server (mock backend)

## Features

- Task list page with cards
- Filters by status, priority and tag
- Search by title
- Sorting by created date and deadline
- Pagination
- Task details page (`/task/:id`)
- Create/edit task in modal form with validation
- Delete task with confirmation dialog
- Separate PATCH request for quick status update
- Tag list loading and creating new tags from form
- Overdue tasks highlight

## Project Structure (FSD-lite)

- `src/api` - RTK Query API layer
- `src/components` - reusable shared UI components
- `src/features` - feature-level modules (list, filters, form, status update, delete)
- `src/pages` - route pages
- `src/types` - domain types
- `src/app` - app bootstrap (`store`, `router`)
- `src/lib` - utility functions

## Run Project

1. Install dependencies:

```bash
nvm use
npm install
```

2. Run mock backend:

```bash
npm run server
```

3. Run frontend:

```bash
npm run dev
```

Or run both in parallel:

```bash
npm run dev:all
```

Frontend: `http://localhost:5173`  
Mock API: `http://localhost:3001`

## API Notes

- Tasks CRUD uses `tasks` resource.
- Quick status switch uses separate `PATCH /tasks/:id`.
- Tags are stored in `tags` resource (`GET`, `POST`).
- Tag filtering is finalized on client side, because JSON Server has limitations when filtering array fields.
