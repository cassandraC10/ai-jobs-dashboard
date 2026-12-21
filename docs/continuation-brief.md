# Signal: current state and continuation brief

## Current state

Signal is a deployed Next.js 16 app using TypeScript, Tailwind CSS, and shadcn/ui components. The MVP is intentionally local and has no authentication, application flow, or resume upload.

### Delivered

- 15 seeded roles: five each from Anthropic, OpenAI, and Cursor.
- Locally stored job data in `src/lib/jobs.ts`.
- Responsive hero, company strip, horizontally scrolling featured carousel, and job table.
- Carousel pauses on hover and keyboard focus.
- Keyword, company, location, and job type filters.
- Clickable job rows and carousel cards open a job details modal.
- Escape closes the modal.
- Original source links open in a new tab.
- Local Anthropic and Cursor SVG marks.
- White and blue visual system with the signal-map hero animation.
- GitHub repository: `cassandraC10/ai-jobs-dashboard`.
- Production deployment: `https://signal-cas.vercel.app`.

## Remaining course prompts

These are not unfinished MVP bugs. They are the next product and media phase.

### 1. Daily jobs feature

Course prompt:

> I want this to check the AI labs every single day, and update for major job postings. What would that take? We just want the "AI jobs" specifically; it should be technical or semi-technical. Help me plan this feature out.

Implementation prompt:

> Let's use Neon CLI to start a database, and use Drizzle as the ORM for the jobs.

Recommended implementation sequence:

1. Define a normalized `jobs` table with source URL, source company, title, location, type, salary bounds, description, tags, first seen, last seen, and active status.
2. Add a source adapter per company. Each adapter should return the same normalized shape and preserve the original listing URL.
3. Add a scheduled server job that fetches sources once daily, deduplicates by canonical URL, marks missing roles inactive, and records the run result.
4. Keep the current local seed as a fallback for development and an empty-state path for failed source refreshes.
5. Move the table and carousel to a server data boundary while keeping filters client-side.
6. Add an admin-free health surface for the last refresh timestamp and source status.

Acceptance criteria:

- A successful refresh is idempotent.
- A failed source does not erase existing jobs.
- Duplicate URLs do not create duplicate rows.
- The board clearly distinguishes employer-posted salary from estimates.
- The UI remains usable when the refresh is stale or partially failed.

This phase needs a Neon connection string and a deployment secret before it can be completed.

### 2. Custom-agent debugging exercise

Course prompt:

> Create the Example 2: Frontend integration debugging custom agents exactly as per OpenAI specs. Then use that agent setup to figure out why some of the average pays are not showing.

Delegation prompt:

> Investigate why the Market Signals → Average annual pay table shows “Not available” and 0% coverage for Cursor, xAI, Mistral AI, and Composio, while other companies display averages.
>
> Workflow:
> - spawn browser debugger and code mapper to reproduce the issue / map out the path
> - use ui fixer to make the fix
> - Create a pull request for this, don't commit to main

Status for this repository:

- The referenced Market Signals table does not exist in this codebase.
- The current board has one salary value and one salary basis per seeded job.
- There is no custom-agent configuration checked into the repository.

Therefore this prompt should be treated as a course exercise or a future debugging workflow, not as an unresolved defect in Signal. If the average-pay feature is added later, create the PR against a feature branch and add an evidence screenshot before fixing it.

### 3. Launch Video Concept and Story

Course prompt:

> We want to create a founder launch video to promote our app. 30-60 seconds long. Less is more, focus on creating emotion and storytelling.
>
> Resources: founder talking-head footage, screen recordings made with Remotion CLI, one tasteful Higgsfield animation, and FFMPEG for final assembly.
>
> Research what makes a good launch video, interview the founder with 3-5 questions, then create an HTML storyboard for approval.

Recommended story:

- 0-05s: Founder: “The best AI jobs are scattered across dozens of career pages.”
- 05-12s: Quick cuts of noisy tabs and listings; reduce them to the Signal home screen.
- 12-25s: Screen recording: scroll the board, search “agents,” and filter by company and location.
- 25-37s: Screen recording: open a role modal and show estimated pay plus the original source link.
- 37-48s: Founder: “Signal gives you a clear place to see what is moving in AI.”
- 48-60s: Blue signal-map animation resolves into the Signal wordmark and the live URL.

The next artifact should be a simple HTML storyboard with one card per scene, exact voiceover, screen-recording notes, motion notes, sound direction, and approval status.

### 4. Motion Design Showreel

Course prompt:

> Make a dynamic 15-second motion graphics video that shows what an incredible motion designer you are, like it's your showreel for a résumé. Go all out but keep it on brand.

Recommended direction:

- Keep the white and blue Signal system.
- Use the signal-map grid as the visual grammar.
- Sequence: grid calibration, nodes connecting, job cards snapping into a clean rail, filters resolving, wordmark lockup.
- Use restrained easing, crisp typography, and a single blue accent rather than a generic AI glow.
- Deliver 1080x1920 and 1920x1080 exports if the reel will be reused for social and a portfolio page.

This requires a video-generation or motion-rendering path and is separate from the web deployment. The app itself should not depend on the video asset.

## How to test the board now

### Local

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Check the following path:

1. Hero CTA jumps to the job board.
2. Carousel moves automatically, pauses on hover, and opens a role when clicked.
3. Search `computer use`; two Anthropic roles should remain.
4. Set Company to Anthropic; five roles should remain.
5. Set a location and a job type; the count should update.
6. Click a table row; the modal should open.
7. Press Escape; the modal should close.
8. Click the source-link arrow; it should open the employer listing in a new tab.
9. Clear the filters; all 15 roles should return.

### Production

Open `https://signal-cas.vercel.app` and repeat the same path. The current production build is Ready on Vercel.

### Before the daily-refresh phase

Add test cases for source refresh idempotency, duplicate URLs, partial source failure, stale data, and salary-basis labeling. Those are the main behaviors that do not exist in the current static MVP.

## Why the product is shaped this way

The original brief asked for a small, local, no-auth job board. The implementation keeps that boundary: it is fast to inspect, easy to deploy, and does not collect applicant data. The daily ingestion prompt changes the data model and operational requirements, so it should be implemented as a separate phase with explicit source adapters, database migrations, scheduled refreshes, and failure handling.
