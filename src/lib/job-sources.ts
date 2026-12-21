import { jobs, type Job } from "./jobs";

export type SourceResult = { source: Job["company"]; jobs: Job[] };

// Replace these local adapters with live company-page parsers in the next pass.
// Keeping the source boundary now lets the scheduled refresh be idempotent and testable.
export async function fetchJobSources(): Promise<SourceResult[]> {
  return (["Anthropic", "OpenAI", "Cursor", "Google DeepMind", "Mistral AI", "xAI", "Hugging Face", "Scale AI"] as const).map((source) => ({
    source,
    jobs: jobs.filter((job) => job.company === source),
  }));
}
