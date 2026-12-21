# Connect Neon to Signal

The code is ready for Neon, but the database is intentionally not committed to the repository. Connect it in two places:

1. Create a project at [neon.tech](https://neon.tech), copy the pooled Postgres connection string, and run the migration locally:

```bash
copy .env.example .env.local
# Put the Neon connection string in DATABASE_URL
npm run db:migrate
```

2. In Vercel, open `dashboard → Settings → Environment Variables` and add these for **Production** (and Preview if you want preview refreshes):

```text
DATABASE_URL=<your Neon pooled connection string>
CRON_SECRET=<a long random secret>
```

Redeploy after saving the variables. Vercel will then call `/api/jobs/refresh` every day at 06:00 UTC. A manual refresh is:

```bash
curl -H "Authorization: Bearer <CRON_SECRET>" https://signal-cas.vercel.app/api/jobs/refresh
```

The endpoint is idempotent: it upserts by the original listing URL, so repeated runs do not duplicate roles. The current catalog remains usable without Neon; Neon activates persistence and scheduled refreshes.
