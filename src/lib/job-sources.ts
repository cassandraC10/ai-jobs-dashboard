import { jobs, type Job } from "./jobs";

export type SourceResult = { source: Job["company"]; jobs: Job[] };

// Replace these local adapters with live company-page parsers in the next pass.
// Keeping the source boundary now lets the scheduled refresh be idempotent and testable.
export async function fetchJobSources(): Promise<SourceResult[]> {
  return (["Anthropic", "OpenAI", "Cursor", "Google DeepMind", "Mistral AI", "xAI", "Hugging Face", "Scale AI"] as const).map((source) => ({
    source,
    // Careers landing pages are official but often shared by several roles. Add a
    // stable role query key so Neon can keep each role as a separate record.
    jobs: jobs.filter((job) => job.company === source).map((job) => ({
      ...job,
      url: job.url.includes("?") ? `${job.url}&signalRole=${job.id}` : `${job.url}?signalRole=${job.id}`,
    })),
  }));
}
