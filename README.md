# RAPIDAID — Emergency Response System

TypeScript + React + Tailwind CSS emergency dispatch dashboard with Supabase persistence.

## Architecture (MVC)

```
src/
├── models/          # Data layer — types, demo data, Supabase CRUD
├── controllers/     # Business logic — orchestrates models & app state
├── views/           # UI — React components and pages
│   ├── components/  # Reusable presentational components
│   └── pages/       # Page-level view compositions
├── services/        # External integrations (Supabase client)
├── context/         # React context wiring controllers to views
└── utils/           # Shared helpers
```

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Supabase Setup

1. Create a project at [supabase.com](https://supabase.com)
2. Run `supabase/schema.sql` in the SQL Editor
3. Either:
   - Copy `.env.example` to `.env` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`, or
   - Use the **Database** page in the app to connect manually

Without Supabase, the app runs in **demo mode** with in-memory sample data.

## Scripts

| Command        | Description              |
|----------------|--------------------------|
| `npm run dev`  | Start development server |
| `npm run build`| Production build         |
| `npm run preview` | Preview production build |
