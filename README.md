
# Supabase Habits/Todo App

This project is a full-stack Habit/Todo app built with Next.js (App Router), Supabase (database + authentication), and Tailwind CSS. It supports user authentication and CRUD operations for personal habits/tasks.

## Features
- User authentication (email/password)
- Add, view, toggle, and delete habits
- Supabase as backend (database + auth)
- Deployed on Vercel

## Setup Instructions
1. Clone the repo
2. Install dependencies: `npm install`
3. Create a `.env.local` file with your Supabase project credentials:
	 - `NEXT_PUBLIC_SUPABASE_URL=...`
	 - `NEXT_PUBLIC_SUPABASE_ANON_KEY=...`
4. Run locally: `npm run dev`

## Deployment
- Push to GitHub
- Deploy on Vercel
- Set environment variables in Vercel dashboard

## AI Usage Documentation
- **Prompts used:**
	- Project scaffolding, Supabase integration, and code generation for database types and client setup
- **AI-generated code:**
	- `src/lib/supabase.ts` (Supabase client and types)
- **Manual changes:**
	- None so far
- **Issues faced:**
	- Node.js version warning (Next.js requires >=20.9.0, current is v18.19.1)

## Database Schema (Supabase SQL)
```sql
create table habits (
	id uuid primary key default uuid_generate_v4(),
	user_id uuid references auth.users not null,
	title text not null,
	completed boolean default false,
	created_at timestamp with time zone default now()
);
```

---

Feel free to ask for more details or next steps!
