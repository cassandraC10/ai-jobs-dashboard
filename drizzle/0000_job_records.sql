CREATE TABLE IF NOT EXISTS "job_records" (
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
);
CREATE UNIQUE INDEX IF NOT EXISTS "job_records_source_url_unique" ON "job_records" ("source_url");
CREATE TABLE IF NOT EXISTS "refresh_runs" (
  "id" text PRIMARY KEY NOT NULL,
  "started_at" timestamp with time zone DEFAULT now() NOT NULL,
  "finished_at" timestamp with time zone,
  "source_count" integer DEFAULT 0 NOT NULL,
  "job_count" integer DEFAULT 0 NOT NULL,
  "status" text NOT NULL,
  "error" text
);
