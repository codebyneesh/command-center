# Personal Command Center

I’m building a personal dashboard for the things I want to keep track of across devices, from everyday tasks and language study to work and job hunting. The interface uses a Bento grid with separate **Life** and **Work** views.

This is a work in progress. I’m building each card around something I’d use in my own routine.

![command_center_mockup](images/command-center-mockup.png)
*Personal Command Center design preview with fictional sample data.*

## What works today

- Sign in with a Supabase account and sign out of the current browser session.
- Add tasks from the Life dashboard, mark them complete, and reopen them.
- Reload the dashboard and see your saved tasks and completion states.
- Switch between Life and Work views. The Life view also has a Spotify favorites card.

The dashboard requires sign-in. Supabase row-level security limits task access to the account that owns each task.

**In progress:** Quick Notes. The first version will let you write a note, save it, and see it again after refreshing the dashboard.

## Tech stack

- Next.js App Router, React, TypeScript, and Tailwind CSS
- Supabase Auth and PostgreSQL
- Docker Compose and Node.js 24 for local development

## Run locally

You’ll need Git, Docker with Compose, and your own Supabase project.

1. Clone the repo and create a local environment file.

   ```sh
   git clone https://github.com/codebyneesh/command-center.git
   cd command-center
   cp .env.example .env.local
   ```

2. Set these values in `.env.local` using the project URL and publishable key from your Supabase project.

   ```dotenv
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
   ```

3. Apply `supabase/migrations/20261126135141_create_tasks_table.sql` to your Supabase project. It creates the `tasks` table and its access policies. Then create a confirmed email/password user under **Authentication → Users**.

4. Start the development container.

   ```sh
   docker compose up --build
   ```

5. Open [http://localhost:3000](http://localhost:3000) and sign in with the Supabase user you created.

## Verify the task flow

Add a task, refresh the dashboard, and confirm it’s still there. Then mark it complete and refresh again. Reopen the task and confirm that state also survives a refresh.

Run the TypeScript check with the container running.

```sh
docker compose exec command-center npx tsc --noEmit
```

## Backlog

- **Study view:** A dedicated space for my coding and Korean study. Start with a “What I’m studying next” list and a session log so I can pick up where I left off, whether that’s a TypeScript exercise or TOPIK listening practice.
