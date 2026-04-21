# Bridgeon Tasks

A responsive task management dashboard built with Next.js App Router on the frontend and Django REST Framework on the backend.

## Features

- Django backend with a `Backend/` structure inspired by the MyCalo reference project
- JWT auth with in-memory access token handling and an HttpOnly refresh cookie
- Account registration and login backed by real API endpoints
- Task dashboard with responsive table and mobile card views
- Create, edit, delete, and status update flows
- Search by title, filter by status, and sort by due date
- Light and dark mode with a custom theme palette
- Starter tasks created automatically for new users

## Stack

- Next.js 16
- Django 5 + Django REST Framework
- SimpleJWT + django-cors-headers
- TypeScript
- Tailwind CSS 4
- Radix UI primitives with shadcn-style component patterns
- Zustand for in-memory client session state
- Axios interceptors for authenticated API calls
- React Hook Form + Zod
- Sonner

## Run locally

1. Install frontend dependencies:

```bash
npm install
```

2. Install backend dependencies:

```bash
python -m pip install -r Backend/requirements.txt
```

3. Run Django migrations:

```bash
python Backend/manage.py migrate
```

4. Start the backend:

```bash
npm run dev:backend
```

5. In a second terminal, start the frontend:

```bash
npm run dev:frontend
```

If you want to override the backend URL, create a root `.env.local` from `.env.example`.

Open:

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:8000`

## Validation

```bash
npm run lint
npm run typecheck
npm run build
python Backend/manage.py check
```

## Project structure

```bash
src
├─ app
│  ├─ (auth)/login
│  ├─ (auth)/register
│  ├─ (dashboard)/dashboard
│  └─ layout.tsx
├─ components
│  ├─ auth
│  ├─ common
│  ├─ dashboard
│  ├─ providers
│  ├─ theme
│  └─ ui
├─ lib
│  ├─ api-client.ts
│  ├─ auth-client.ts
│  └─ validations
├─ store
└─ types
```

```bash
Backend
├─ apps
│  ├─ accounts
│  └─ tasks
├─ config
├─ manage.py
└─ requirements.txt
```
