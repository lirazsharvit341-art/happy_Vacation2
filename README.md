# Happy Vacation

A React + Vite vacation planner backed by Supabase.

## Supabase setup (free tier)

1. Visit [supabase.com/dashboard](https://supabase.com/dashboard), sign in, and select **New project**.
2. Choose an organization, enter `happy-vacation`, create a strong database password, choose a nearby region, and select the free plan.
3. Wait for the project to finish provisioning.
4. Open **SQL Editor > New query**, paste all of [`supabase/schema.sql`](./supabase/schema.sql), and click **Run**.
5. Create another query, paste [`supabase/seed.sql`](./supabase/seed.sql), and click **Run**.
6. Open **Authentication > Providers**:
   - Keep **Email** enabled for registration and login.
   - Enable **Anonymous Sign-Ins** so visitors can plan before registering.
7. Open **Project Settings > API**. Copy the project URL and publishable/anon key.
8. Copy `.env.example` to `.env` and insert those values:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-publishable-or-anon-key
```

Never put a Supabase `service_role` or secret key in this frontend project.

Restart `npm run dev` after changing `.env`.

## Run locally

```bash
npm install
npm run dev
```

## Verify the backend

1. Open `/register`, create an account, and confirm the email if confirmation is enabled.
2. Log in through `/login`.
3. Open a destination and click **הוסף למסלול**.
4. Open `/planner`, add and remove an activity.
5. In Supabase, verify rows under **Table Editor > trips** and **Table Editor > activities**.
6. Open **Authentication > Users** to verify the registered user.

Run local checks:

```bash
npm test
npm run build
npm run lint
```

## Database model

- `destinations`: public catalog used by home, search, and destination pages.
- `profiles`: private profile data owned by each signed-in user.
- `trips`: private trips owned by the current Supabase user.
- `activities`: private planner activities connected to a trip.

Row Level Security is enabled on every table. The browser can only read/write trips and activities belonging to its authenticated user.

## Storage and deployment

The current app uses external Unsplash image URLs, so a Supabase Storage bucket is not required. Add a bucket and Storage RLS policies only when users can upload files.

For deployment, import the repository into Vercel, add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` under project environment variables, and deploy. `vercel.json` provides React Router fallback support.
# Happy_Vacation
