# Chatterbox

Chatterbox is a real-time message board built with React and Express. Messages are loaded from PostgreSQL through the REST API and sent between connected users through WebSockets.

## Tech Stack

### Frontend

- React 19
- Vite 8
- TypeScript
- Tailwind CSS 4
- TanStack React Query
- Axios
- WebSockets
- React Icons
- React Spinners
- React Hot Toast

### Backend

- Node.js
- Express 5
- TypeScript
- Prisma 6
- PostgreSQL
- WebSockets (`ws`)
- CORS
- dotenv

## Features

- Displays messages in a scrollable message board
- Keeps name and message inputs visible at the bottom and top of the screen
- Saves a custom display name in local storage
- Uses `anonymous` when no name is provided
- Sends new messages through WebSockets
- Loads existing messages through the REST API
- Updates every connected client with newly saved messages
- Shows loading, error, and empty states

## Project Structure

```text
chatterbox/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── lib/
│   │   ├── services/
│   │   └── types/
│   └── .env
└── backend/
    ├── prisma/
    └── src/
        ├── controllers/
        ├── routes/
        ├── services/
        ├── types/
        └── websocket/
```

## Prerequisites

- Node.js
- pnpm
- PostgreSQL

## Environment Variables

### Backend

Create `backend/.env`:

```env
DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/chatterbox_db?schema=public
PORT=3000
CORS_ORIGIN=http://localhost:5173
```

### Frontend

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:3000
VITE_WS_URL=ws://localhost:3000
```

Vite environment variables must start with `VITE_`. Restart the frontend dev server after changing them.

## Installation

Install backend dependencies:

```bash
cd backend
pnpm install
```

Install frontend dependencies:

```bash
cd ../frontend
pnpm install
```

## Database Setup

Create a PostgreSQL database named `chatterbox_db`, update `DATABASE_URL`, then apply migrations:

```bash
cd backend
pnpm prisma migrate deploy
```

For local development, migrations can instead be created and applied with:

```bash
pnpm prisma migrate dev
```

## Running the App

Start the backend:

```bash
cd backend
pnpm dev
```

The backend runs at `http://localhost:3000` by default.

Start the frontend in another terminal:

```bash
cd frontend
pnpm dev
```

Open the Vite URL printed in the terminal, normally `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/health` | Checks whether the server is running |
| GET | `/api/message` | Retrieves all messages |
| POST | `/api/message` | Creates a message through the REST API |

A REST message request expects:

```json
{
  "name": "Ada",
  "message": "Hello, Chatterbox!"
}
```

## WebSocket Connection

The frontend connects to:

```text
ws://localhost:3000
```

To send a message, send JSON over the WebSocket connection:

```json
{
  "name": "Ada",
  "message": "Hello, Chatterbox!"
}
```

The backend validates and saves the message, then broadcasts the saved message to all connected clients. If no name is stored in local storage, the frontend sends `anonymous`.

## Development Commands

### Frontend

```bash
cd frontend
pnpm dev
pnpm build
pnpm lint
pnpm preview
```

### Backend

```bash
cd backend
pnpm dev
pnpm build
pnpm start
```

## Git Ignore

Keep environment files, dependencies, generated Prisma clients, build output, databases, logs, and editor-specific files out of version control. Commit `.env.example` files for documentation, but never commit real credentials or secrets.
