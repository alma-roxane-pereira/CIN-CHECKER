# ADR 001 — Static browser application

Accepted under D7–D10. Use React, strict TypeScript, Vite, plain CSS and local data. Simple page state and 50-row pagination suit a paste-and-check tool. No persistence, runtime AI or automatic registry calls. This keeps inputs local and precludes confirmation of issuance. Defer workers until profiling warrants one. Vitest covers domain logic. Playwright covers critical UI flows. Public hosting requires separate approval.

## Amended 31 December 2026 — optional company lookup

This ADR originally recorded "no backend". That no longer holds. The owner added an
optional company lookup in commit `0f60cda`: [api/company.ts](../../api/company.ts) is a
server function that queries the data.gov.in MCA Company Master Data resource with a
server-only key, and a plugin in [vite.config.mjs](../../vite.config.mjs) runs the same
handler during development and preview.

The original intent still governs everything else. Validation remains pure, local and
offline. Nothing is sent automatically: a lookup happens only for a single CIN, only
after the person confirms it in a dialog, and the rest of the batch never leaves the
browser. The lookup confirms nothing about issuance or current status. See
[architecture](../architecture.md#optional-company-lookup).
