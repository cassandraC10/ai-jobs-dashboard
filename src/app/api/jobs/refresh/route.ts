import { eq } from "drizzle-orm";
import { getDb } from "@/db/client";
import { jobRecords, refreshRuns } from "@/db/schema";
import { fetchJobSources } from "@/lib/job-sources";

function authorized(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return process.env.NODE_ENV !== "production";
  return request.headers.get("authorization") === `Bearer ${secret}`;
}

export async function GET(request: Request) {
  if (!authorized(request)) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const runId = crypto.randomUUID();
  const startedAt = new Date();
  try {
    const db = getDb();
    const sources = await fetchJobSources();
    const sourceJobs = sources.flatMap((source) => source.jobs);
    await db.insert(refreshRuns).values({ id: runId, startedAt, sourceCount: sources.length, jobCount: sourceJobs.length, status: "running" });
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
      }).onConflictDoUpdate({ target: jobRecords.sourceUrl, set: { title: job.title, location: job.location, type: job.type, pay: job.pay, payBasis: job.payBasis, description: job.description, tags: job.tags, active: true, lastSeenAt: new Date() } });
    }
    await db.update(refreshRuns).set({ finishedAt: new Date(), status: "success" }).where(eq(refreshRuns.id, runId));
    return Response.json({ runId, status: "success", sourceCount: sources.length, jobCount: sourceJobs.length });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown refresh error";
    try { await getDb().update(refreshRuns).set({ finishedAt: new Date(), status: "failed", error: message }).where(eq(refreshRuns.id, runId)); } catch { /* database may be unavailable before the run is recorded */ }
    return Response.json({ runId, status: "failed", error: message }, { status: 503 });
  }
}
