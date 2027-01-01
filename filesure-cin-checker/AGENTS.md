# Repository instructions for Codex

## Current phase — released build, documentation and submission

Read docs/assessment.md for FileSure requirements and docs/approved-amendments.md for the owner's decisions. Preserve the supplied PRD.md and assessment.md unchanged. The approved amendments supersede conflicting draft policies. Read the derived architecture, research, validation specification, test plan, ADRs and release checklist. The original WebP is historical.

The engine-phase limits below are historical. The full React interface, the optional company lookup server function and public deployment were subsequently authorized and shipped; `main` is public and the site is deployed on Vercel. Work now covers fixes, documentation and submission preparation. Commits, pushes, deployment and publication still require explicit permission for each change. Do not rewrite the transcripts in the root-level `ai-chats/` folder; the index, `ai-chats/README.md`, may be corrected. Raise new unresolved conflicts with the owner.

## Engineering constraints

- Use React, strict TypeScript, Vite, plain CSS, Vitest and later Playwright for critical browser workflows.
- Follow the approved strict reference checks and warning rules. Derive statuses from issues. No automatic registry calls or identifier repairs; the company lookup is manual and confirmed.
- Pure, independently testable validation functions; typed local reference data with source notes. No UI/network dependencies in domain logic.
- Preserve line numbers, leading zeros, duplicate rows, original text and blank-line alignment as specified. Never silently repair invalid identifiers or infer LLP state/year.
- Distinguish format validation from registration verification; keep trust notice visible.
- Mandatory features first. Do not add dependencies, state libraries, services or optional features without practical justification.
- Privacy: no input telemetry, logs, persistent storage or URLs. The only permitted transmission is the optional company lookup: one CIN, sent to the server function and data.gov.in after explicit confirmation, with the key kept server-side. Render user text safely; secure exports if implemented.
- Run relevant tests after implementation; report actual commands, results and blockers. Do not claim tests passed unless they ran successfully. Record benchmark environment and timing.
- Keep changes focused and explain the trade-offs. Do not fabricate sources, legal rules, test outcomes, live URLs or chat histories.
- Do not push, publish or deploy unless requested. Do not overwrite user-provided docs without approval.
- Preserve genuine Codex session history for the mandatory `ai-chats/` submission. Never generate a substitute transcript or enter credentials into chats.
