# Signal custom-agent setup

This is the repository-local adaptation of the course's frontend integration debugging exercise. The Market Signals salary table named in the course prompt is not part of Signal, so these agents are configured for the actual board and for the future Neon refresh path.

## Agent roles

### Browser debugger

Reproduce a visible issue in the deployed board, record the exact route and interaction, capture the relevant console/network evidence, and return a minimal reproduction. Do not edit files.

### Code mapper

Trace the data path from `src/lib/jobs.ts` or `src/db/schema.ts` through the page or route handler. Identify the first transformation where a value is lost, and list the smallest files that need to change. Do not edit files.

### UI fixer

Apply the smallest fix supported by the browser debugger and code mapper. Preserve the white-blue design system, keyboard behavior, source-link behavior, and existing no-auth boundary. Add a focused regression check to the handoff and keep the work on a feature branch.

## Delegation prompt

> Investigate why a salary value or salary basis is missing from the Signal job board.
>
> Workflow:
> - spawn browser debugger and code mapper to reproduce the issue and map the data path
> - use ui fixer to make the smallest supported fix
> - verify the job table, modal, filters, and source link
> - create a pull request; do not commit the fix directly to `main`

## Current result

There is no current missing-average-pay bug in this repository. The board renders either an employer-posted range or an explicit market estimate for every seeded role. The daily refresh route is now scaffolded at `/api/jobs/refresh` and needs `DATABASE_URL` before it can be exercised.
