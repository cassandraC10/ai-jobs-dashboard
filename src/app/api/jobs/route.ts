import { desc, eq } from "drizzle-orm";
import { getDb } from "@/db/client";
import { jobRecords, refreshRuns } from "@/db/schema";
import { jobs as seedJobs } from "@/lib/jobs";

export async function GET() {
  try {
    const db = getDb();
    const [records, latest] = await Promise.all([
      db.select().from(jobRecords).where(eq(jobRecords.active, true)),
      db.select({ finishedAt: refreshRuns.finishedAt }).from(refreshRuns).where(eq(refreshRuns.status, "success")).orderBy(desc(refreshRuns.finishedAt)).limit(1),
    ]);
    return Response.json({ jobs: records.map((job) => ({ ...job, url: job.sourceUrl })), lastSynced: latest[0]?.finishedAt?.toISOString() ?? null });
  } catch {
    return Response.json({ jobs: seedJobs, lastSynced: null, fallback: true });
  }
}
