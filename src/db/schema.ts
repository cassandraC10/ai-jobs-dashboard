import { boolean, integer, pgTable, text, timestamp, uniqueIndex } from "drizzle-orm/pg-core";

export const jobRecords = pgTable("job_records", {
  id: text("id").primaryKey(),
  sourceUrl: text("source_url").notNull(),
  company: text("company").notNull(),
  title: text("title").notNull(),
  location: text("location").notNull(),
  type: text("type").notNull(),
  pay: text("pay").notNull(),
  payBasis: text("pay_basis").notNull(),
  description: text("description").notNull(),
  tags: text("tags").array().notNull(),
  active: boolean("active").notNull().default(true),
  firstSeenAt: timestamp("first_seen_at", { withTimezone: true }).notNull().defaultNow(),
  lastSeenAt: timestamp("last_seen_at", { withTimezone: true }).notNull().defaultNow(),
}, (table) => ({
  sourceUrlUnique: uniqueIndex("job_records_source_url_unique").on(table.sourceUrl),
}));

export const refreshRuns = pgTable("refresh_runs", {
  id: text("id").primaryKey(),
  startedAt: timestamp("started_at", { withTimezone: true }).notNull().defaultNow(),
  finishedAt: timestamp("finished_at", { withTimezone: true }),
  sourceCount: integer("source_count").notNull().default(0),
  jobCount: integer("job_count").notNull().default(0),
  status: text("status").notNull(),
  error: text("error"),
});
