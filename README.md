# Signal

A locally curated AI jobs board built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Production: https://signal-cas.vercel.app

## Job data

The 15 seeded roles live in `src/lib/jobs.ts` (five each from Anthropic, OpenAI, and Cursor). Listings link to their original company career pages. Pay values marked “Market estimate” are estimates; “Posted range” values come from the source listing.

The app stores its job data in the repo. It has no authentication, resume upload, or on-site application flow.

## Daily refresh foundation

The Neon and Drizzle foundation lives in `src/db`, with a migration in `drizzle/0000_job_records.sql` and a scheduled endpoint at `/api/jobs/refresh`. Copy `.env.example` to `.env.local`, set `DATABASE_URL`, run `npm run db:migrate`, and set the same variables in Vercel before the cron can refresh jobs in production.
