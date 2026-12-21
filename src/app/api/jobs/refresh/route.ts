import { eq } from "drizzle-orm";
import { sql } from "drizzle-orm";
import { getDb } from "@/db/client";
import { jobRecords, refreshRuns } from "@/db/schema";
import { fetchJobSources } from "@/lib/job-sources";

function authorized(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return process.env.NODE_ENV !== "production";
  return request.headers.get("authorization") === `Bearer ${secret}`;
}

async function ensureSchema(db: ReturnType<typeof getDb>) {
  // Keeps the first production refresh safe when the Neon project is brand new.
  // The checked-in Drizzle migration remains the canonical local workflow.
  await db.execute(sql`CREATE TABLE IF NOT EXISTS "job_records" (
    "id" text PRIMARY KEY NOT NULL,
    "source_url" text NOT NULL,
    "company" text NOT NULL,
    "title" text NOT NULL,
    "location" text NOT NULL,
    "type" text NOT NULL,
    "pay" text NOT NULL,
    "pay_basis" text NOT NULL,
    "description" text NOT NULL,
    "tags" text[] NOT NULL,
    "active" boolean DEFAULT true NOT NULL,
    "first_seen_at" timestamp with time zone DEFAULT now() NOT NULL,
    "last_seen_at" timestamp with time zone DEFAULT now() NOT NULL
  )`);
  await db.execute(sql`CREATE UNIQUE INDEX IF NOT EXISTS "job_records_source_url_unique" ON "job_records" ("source_url")`);
  await db.execute(sql`CREATE TABLE IF NOT EXISTS "refresh_runs" (
    "id" text PRIMARY KEY NOT NULL,
    "started_at" timestamp with time zone DEFAULT now() NOT NULL,
    "finished_at" timestamp with time zone,
    "source_count" integer DEFAULT 0 NOT NULL,
    "job_count" integer DEFAULT 0 NOT NULL,
    "status" text NOT NULL,
    "error" text
  )`);
}

export async function GET(request: Request) {
  if (!authorized(request)) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const runId = crypto.randomUUID();
  const startedAt = new Date();
  try {
    const db = getDb();
    await ensureSchema(db);
    const sources = await fetchJobSources();
    const sourceJobs = sources.flatMap((source) => source.jobs);
    await db.insert(refreshRuns).values({ id: runId, startedAt, sourceCount: sources.length, jobCount: sourceJobs.length, status: "running" });
    await db.update(jobRecords).set({ active: false });
    for (const job of sourceJobs) {
      await db.insert(jobRecords).values({
        id: job.id,
        sourceUrl: job.url,
        company: job.company,
        title: job.title,
        location: job.location,
        type: job.type,
        pay: job.pay,
        payBasis: job.payBasis,
        description: job.description,
        tags: job.tags,
        active: true,
        lastSeenAt: new Date(),
      }).onConflictDoUpdate({ target: jobRecords.id, set: { sourceUrl: job.url, title: job.title, location: job.location, type: job.type, pay: job.pay, payBasis: job.payBasis, description: job.description, tags: job.tags, active: true, lastSeenAt: new Date() } });
    }
    await db.update(refreshRuns).set({ finishedAt: new Date(), status: "success" }).where(eq(refreshRuns.id, runId));
    return Response.json({ runId, status: "success", sourceCount: sources.length, jobCount: sourceJobs.length });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown refresh error";
    try { await getDb().update(refreshRuns).set({ finishedAt: new Date(), status: "failed", error: message }).where(eq(refreshRuns.id, runId)); } catch { /* database may be unavailable before the run is recorded */ }
    return Response.json({ runId, status: "failed", error: message }, { status: 503 });
  }
}
