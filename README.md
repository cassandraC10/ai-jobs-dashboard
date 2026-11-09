# Signal

A locally curated AI jobs board built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Job data

The 15 seeded roles live in `src/lib/jobs.ts` (five each from Anthropic, OpenAI, and Cursor). Listings link to their original company career pages. Pay values marked “Market estimate” are estimates; “Posted range” values come from the source listing.

The app stores its job data in the repo. It has no authentication, resume upload, or on-site application flow.
