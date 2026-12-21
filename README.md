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

The 30 curated roles live in `src/lib/jobs.ts` across Anthropic, OpenAI, Cursor, Google DeepMind, Mistral AI, xAI, Hugging Face, and Scale AI. Each role links to an official employer career source; roles without a published salary are clearly marked as market estimates.

The app stores its job data in the repo. It has no authentication, resume upload, or on-site application flow.

## Daily refresh foundation

The Neon and Drizzle foundation lives in `src/db`, with a migration in `drizzle/0000_job_records.sql` and a scheduled endpoint at `/api/jobs/refresh`. Follow [`docs/neon-setup.md`](docs/neon-setup.md) to connect Neon and set the required Vercel variables before the cron can refresh jobs in production.
