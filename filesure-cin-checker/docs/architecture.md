# Local checker architecture

[Approved scope](approved-amendments.md) · [Original diagram](architecture.webp) retained for provenance only. Optional branches in the diagram are deferred.

Current delivery is a minimal React shell and a separate strict TypeScript engine. The future UI uses plain CSS and React state. Vite serves and builds static assets.

1. The caller obtains the Kolkata calendar year once per submission and passes it with text to processBatch. The clock adapter sits outside the domain.
2. The engine splits lines, retains raw input and source numbers, normalizes, classifies, checks segments against typed local data and returns ordered results. No DOM, network, clock or React dependencies.
3. Errors and warnings determine status. Batch counts include every nonblank occurrence. No duplicate removal or independently mutable verdict flags.
4. Future UI keeps the current batch in memory. Edit and Clear invalidate it. Render 50 rows per page with accessible controls, a compact desktop table and labelled mobile results. If added, filter before slicing and reset the page. Announce counts, preserve keyboard access and display the MCA limitation near results.

Render untrusted text as text, bound previews and never put input in requests, URLs, logs, analytics or storage. Keep errors local to their rows. Time and space scale linearly with input size. Pagination bounds DOM work only. Measure production rendering before considering a worker or input limit.

Run Vitest for domain tests and later Playwright for browser checks. See [test plan](test-plan.md).


## Local commands

From the project directory, use npm ci for a clean install from the lockfile, npm run dev for the shell, npm test for Vitest, npm run typecheck for strict checks and npm run build for type checking plus Vite production output. On PowerShell use npm.cmd if script execution is restricted.

The entry point for future UI integration is processBatch(text, kolkataYear()) from src/domain/processBatch.ts and src/utils/date.ts. Use statusOf(row) to derive the binary verdict and review flag. The production shell does not yet import these modules.
