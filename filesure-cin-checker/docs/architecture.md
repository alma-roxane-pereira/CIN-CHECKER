# Local checker architecture

The static application uses React 19, strict TypeScript, Vite and plain CSS. The [approved scope](approved-amendments.md) governs implementation. The [original diagram](architecture.webp) is retained for provenance and includes deferred options.

## From paste to result

1. [App](../src/App.tsx) keeps input and checked rows in memory. Try sample immediately checks a demo batch and retains the previous draft and results until the user restores them, clears both lists or leaves the page. Editing the main input dismisses stale results.
2. On submission, the caller reads [kolkataYear()](../src/utils/date.ts) once and calls [processBatch(text, year)](../src/domain/processBatch.ts). An empty batch returns focus to the input with an alert.
3. The engine preserves raw lines, duplicates, order and one-based source positions. It normalizes, [classifies](../src/domain/classify.ts) and [validates](../src/domain/validateIdentifier.ts) using [local reference data](../src/domain/reference.ts). The domain has no React, DOM, clock or network dependency.
4. Each row carries reliable fields and structured issues. `statusOf(row)` derives validity and review independently. The complete batch summary counts each nonblank occurrence once. A warning can overlap an error.
5. [Results](../src/Results.tsx) filters before slicing up to 50 rows and resets pagination on a filter change. The whole-batch counts and MCA notice stay visible. Keyboard focus moves to the heading after submission and to the updated range after paging.
6. [ResultsList](../src/ResultsList.tsx) uses an expanded card for one result, a table for batches at 960 CSS pixels and above, and compact cards below. Errors and warnings stay visible when details collapse. React renders identifiers as text with bounded previews for long lines.
7. [LineEditor](../src/LineEditor.tsx) edits one nonblank source line in a modal. Saving rechecks all lines to update duplicate references, filters, pagination, clipboard text and CSV output. Cancelling leaves the batch unchanged.

## Operational limits

The main thread processes the full batch in memory. Pagination bounds DOM work. Larger inputs still require more computation and memory. Format checks keep input in the browser and require no API key. Vite builds static assets including self-hosted fonts.

## Optional company lookup

[CompanyLookup](../src/CompanyLookup.tsx) asks for confirmation before sending a single CIN in a JSON POST to `/api/company`. [The server handler](../api/company.ts) accepts one structurally valid CIN and queries a fixed data.gov.in resource over HTTPS. The upstream query contains the CIN filter and server-only key. The app avoids logging the query, disables caching and returns only selected company fields for an exact match. Hosting and government services may process requests. Closing the dialog cancels the browser request.

The handler sets an eight-second upstream timeout and limits calls to 60 per minute per running instance. This limit does not enforce a shared quota across instances. Missing records, configuration errors and upstream failures leave local verdicts unchanged. Vite development and preview use the same handler as the Vercel function.

See the [setup and commands](../README.md#test-and-build), [test plan](test-plan.md), [production browser measurements](frontend-qa.md) and [release checklist](release-checklist.md).
