# CIN & LLPIN Checker

Paste one Indian Corporate Identity Number (CIN) or Limited Liability Partnership Identification Number (LLPIN) per line. The checker decodes reliable fields, splits each identifier into labelled segments, flags errors at their source positions and highlights entries that need review. Format checks run locally without an account. You can also request a published company record for an individual CIN.

[Live checker](https://cinchecker-eight.vercel.app/) · [GitHub repository](https://github.com/alma-roxane-pereira/CIN-CHECKER) · [Design reference](docs/design-reference.md) · [QA evidence](docs/frontend-qa.md) · [Release checklist](docs/release-checklist.md)

Reviewing this project? The [five-minute path and documentation map](../README.md#start-here-about-five-minutes) in the root README says what to read and what to skip. This guide is the detailed reference.

> **What the results mean**
>
> This tool validates identifier formats and supported encoded values. It does not confirm issuance, registration or current status with the Ministry of Corporate Affairs (MCA). Historical reference coverage may be incomplete.

## Try it locally

Use Node.js 24 and npm. The release was checked with Node 24.9.0, npm 11.6.0, React 19, Vite 7 and Vitest 4. From the Git root of a checkout containing the frontend, run

```sh
cd filesure-cin-checker
npm ci
npm run dev
```

Open the address printed by Vite, normally `http://localhost:5173`. On Windows, use `npm.cmd` if PowerShell blocks npm scripts. Local format checks need no API key.

1. Enter one identifier or paste a column and select **Check identifiers**. **Try sample** runs immediately. While the sample is loaded, the form toggle reads **Restore list** if you already entered a list and **Exit sample** if you did not, and the control above the sample results reads **Back to my list** or **Check my own list**. **Clear all** clears both lists; with no saved list the same control reads **Clear**. Editing sample lines keeps you in sample mode. **Back to input** returns to a personal list without erasing the results.
2. The sample starts with the PRD mixed paste. Its 12 lines contain one blank and 11 identifiers. Eight pass, three fail, three need review and one repeats line 1.
3. CIN results show the entity, listing, state or territory, year and company type immediately. LLPIN results show the prefix and serial when readable. Select **Show breakdown** for the individual segments. Select **Edit** to correct one line. **Save and recheck** updates the full input and recounts duplicates. Escape cancels the edit.
4. For batches, use the **All results** selector on phones or the filter buttons on larger screens. Choose **All**, **Valid**, **Invalid**, **Needs review** or **Duplicates**. Each repeat shows the first matching source line. Changing filters returns to page one. Pagination stays above the list as you scroll.
5. On phones, expand **Copy or export**. **Export CSV** downloads all pages of the active filter. Import registration numbers and serials as text to preserve leading zeros. **Copy cleaned column** copies the full normalized batch, including invalid entries, repeats and blank lines. A selectable field appears if clipboard access fails. Both outputs prefix potential formulas with an apostrophe.
6. Edit to dismiss stale results or use **Clear** to reset the form and return focus to the input. A downloaded file or clipboard copy can remain on your device.

## Optional company lookup

Choose **Try sample**, open **Company details** on line 1 and select **Look up company**. The row opens a modal dialog that shows the CIN and sends nothing until you select the button. Only the confirmed CIN goes to the server and data.gov.in; the rest of your list never leaves the browser. [See the phone result](docs/qa/checker-company.png). Company lookup is offered for valid CINs only, never for LLPINs.

A match displays the registered name and, when the published record carries them, reported status, Registrar of Companies, registration date, company class, registered office, industry, authorised capital and paid-up capital. Capital figures are shown in Indian digit grouping and dates in Indian format. Only a record whose CIN equals the one you confirmed is displayed; anything else is reported as unavailable. Closing the dialog aborts a request in flight and returns focus to the row.

The dialog reports four outcomes besides a match: no exact record in the dataset, lookup not set up on the site, too many lookups within a minute, and a general retrieval failure. The last two offer **Try again**. The server accepts only same-origin JSON POSTs of at most 128 bytes containing a single well-formed CIN, allows 60 upstream calls per minute per instance, times out after eight seconds, and relays only the listed fields, never upstream messages, URLs or the API key. Nothing about a lookup is stored.

The [MCA Company Master Data resource](https://data.gov.in/resource/registrars-companies-roc-wise-company-master-data) lists coverage through 3 November 2023. The dataset update date shown beneath a match can be newer. A missing record does not make a CIN invalid.

For local lookups, set `DATA_GOV_IN_API_KEY` in the ignored `filesure-cin-checker/.env.local` file and restart Vite. A plugin in [vite.config.mjs](vite.config.mjs) runs the production handler at `/api/company` during both `npm run dev` and `npm run preview`, so no separate API process is needed. Keep the key server-side and never add a `VITE_` prefix. On Vercel, set the project root to `filesure-cin-checker`, configure the same variable for the target environment and deploy again. A static copy of `dist/` alone cannot serve the API. Without a key, format checking still works.

## Screenshots

![Desktop input and interactive CIN example](docs/qa/checker-desktop.png)

[Phone input](docs/qa/checker-phone.png) · [Batch results](docs/qa/checker-batch.png) · [Invalid filter](docs/qa/checker-invalid.png) · [CIN](docs/qa/checker-single.png) · [LLPIN](docs/qa/checker-llpin.png) · [LLP batch](docs/qa/checker-llp-table.png) · [Company lookup](docs/qa/checker-company.png) · [What you get](docs/qa/checker-guide.png)

These captures show the local build. The public link may serve an earlier release.

## Design

The [design reference](docs/design-reference.md) records the earlier FileSure study. The checker uses self-hosted Geist and Geist Mono, a lavender palette and a locally drawn skyline. The city rises once. Clouds, birds, the flag and reflections keep moving. Use **Pause skyline animation** to stop the motion and **Resume skyline animation** to continue. Click or tap the skyline to replay the entrance, or focus **Replay skyline animation** and press Enter. With reduced motion enabled, the illustration stays still. The darker purple action colour improves white text contrast.

Each source row has a number, including blank lines. Only visible numbers and a small buffer are rendered. The example panel uses the validation engine for both CIN and LLPIN examples. On smaller screens, tap a coloured segment to see its meaning. Choose **Show all 6 fields** for a CIN or **Show all 3 fields** for an LLPIN to open the full breakdown. Adding an example appends it to the current input.

Below 960 CSS pixels, labelled cards replace the batch table. At 640 pixels and below, a native selector provides all five filters and the spreadsheet controls expand on demand. Every status has a text label. The **What you get** section presents six explanations on desktop. Select **Explore the fields** to read them on a phone.

This is an independent assessment project and is unaffiliated with FileSure India Private Limited.

## How to interpret a result

| Label | Meaning |
| --- | --- |
| Valid format | The identifier passes structural and supported value checks. |
| Invalid format | At least one structural check failed. Inspect the row for details. |
| Unrecognised code | A state or company type is missing from the local reference list. Historical coverage may be incomplete. |
| Invalid year or Invalid year and code | The year is zero or in the future. Any additional code errors appear on the same row. |
| Needs review | An independent warning applies. This count can overlap either verdict. |

- **Input** — CRLF, CR and LF separate lines. Only outer ASCII spaces and tabs are trimmed. Blank lines are skipped. ASCII letters are uppercased for checking. Source numbers, duplicates and leading zeros are preserved. Multiple identifiers on one line stay together and receive a diagnostic when complete shapes are recognized.
- **CIN** — 21 characters encode listing (`L` or `U`), five industry digits, two jurisdiction letters, four year digits, three company-type letters and six registration digits. The year must be nonzero and no later than the current year in India. Unsupported reference codes fail under local rules.
- **Domestic LLPIN** — Three ASCII letters, an ASCII hyphen and four digits, as in `AAA-1234`. The serial does not encode state or year. Listing and company type do not apply.
- **Warnings** — All-zero registration or serial numbers, years 0001–1856, ambiguous `JK` jurisdiction and the uncertain `FLC` subtype warrant review. A historical code alone cannot establish today's registered address.
- **Diagnostics** — Positions count Unicode code points from one after normalization. Aligned fields can have independent errors. A diagnosed shift suppresses unreliable values and related warnings. Long malformed lines get a bounded preview and length. The original text remains editable.
- **Segments** — The strip under an identifier is drawn only when the text is exactly the length its shape requires, and is withheld entirely when a length or separator fault shifts the field boundaries. A displaced hyphen would otherwise label the wrong characters with confidence. Faulty segments are marked in text as well as colour.

See the [validation specification](docs/validation-specification.md) and [source-attributed dictionaries](src/domain/reference.ts). The [research register](docs/research.md) covers MCA data documentation and historical registers, government manuals and corporate examples. Its [jurisdiction review](docs/research.md#jurisdiction-review) explains why CT/CG, TS/TG and OD/OR coexist and distinguishes first-party evidence from secondary listings.

## Architecture and technology

React 19, strict TypeScript, Vite and plain CSS build the frontend. A server function handles optional lookups. The [architecture](docs/architecture.md) keeps validation independently testable. Domain code has no React, DOM, clock or network dependency, and the presentation layer adds no parsing rules of its own.

| Location | Responsibility |
| --- | --- |
| [App.tsx](src/App.tsx) and [date.ts](src/utils/date.ts) | Keep input and results in memory. Supply the Asia/Kolkata year once per submission. Compose the page sections. |
| [IdentifierInput.tsx](src/IdentifierInput.tsx) | Handle large pastes and show visible source line numbers alongside the editable text. |
| [processBatch.ts](src/domain/processBatch.ts) | Track source lines, first occurrences, verdicts and totals. |
| [spreadsheet.ts](src/domain/spreadsheet.ts) and [SpreadsheetActions.tsx](src/SpreadsheetActions.tsx) | Format filtered CSV and the aligned column in memory. Start a local download or copy on request. |
| [classify.ts](src/domain/classify.ts) and [validateIdentifier.ts](src/domain/validateIdentifier.ts) | Recognize shapes, validate segments and return decoded fields and diagnostics. |
| [Results.tsx](src/Results.tsx), [ResultsList.tsx](src/ResultsList.tsx) and [LineEditor.tsx](src/LineEditor.tsx) | Filter before pagination, manage keyboard focus, show issues and edit one source line at a time. |
| [CompanyLookup.tsx](src/CompanyLookup.tsx) and [company.ts](api/company.ts) | Confirm one CIN in a dialog, request its published company record through the server function and display only an exact match. The handler validates the request, limits its own rate, times out and filters the fields it returns. |
| [Anatomy.tsx](src/Anatomy.tsx) | Slice an identifier into labelled segments using the positions the domain already reports. Presentation only. |
| [SiteHeader.tsx](src/SiteHeader.tsx) and [SiteFooter.tsx](src/SiteFooter.tsx) | Navigation, the Free Tools menu and the prototype disclaimer. |
| [Content.tsx](src/Content.tsx) | Interactive examples, field guide, steps, questions and format reference. |

The application renders user input as plain text. The batch stays in memory. The application keeps no persistent input history and uses no analytics or runtime AI. Fonts and icons ship with the app.

## Test and build

Run from `filesure-cin-checker/` after installation.

```sh
npm test
npm run typecheck
npm run build
npm run test:browser
npm run preview
```

Vitest runs the domain and server tests across four files, 197 tests in the latest run, with simulated government responses for lookups. The build repeats strict checking and emits `dist/`. The [Playwright regression script](tests/browser.mjs) starts and stops its own production preview. It uses Playwright Chromium when available, otherwise installed Chrome. If neither is available, install the browser binary with `npx playwright install chromium`. Fresh captures go to ignored `test-results/`. The final preview command is optional for manual inspection.

## Local QA results

Measured on the local build, 31 December 2026, with Node 24.9.0 and npm 11.6.0.

| Check | Result |
| --- | --- |
| Domain, server and regression tests | 197 passed across four test files |
| Browser regression script | Passed at 1440, 1024, 960, 768, 390, 360 and 320 CSS pixels |
| Additional layout checks | No sampled overflow at 320, 360, 768, 960 or 1440 pixels |
| Primary action | Visible without scrolling at ten widths from 320 to 1920 pixels. The open Free Tools menu stayed inside the viewport. |
| Text contrast | Lowest sampled ratios were 4.755 to 1 for normal text and 3.797 to 1 for large text |
| Keyboard and semantics | Verified keyboard navigation, focus return, edit cancellation, filter changes and page changes. Earlier zoom checks are documented separately. |
| Action-triggered network requests | Zero for format checks. One POST to `/api/company` per confirmed lookup. |
| Browser storage | None written; reload returns an empty form |
| 10,000 valid CINs | 107.2 ms median |
| 10,000 malformed CINs | 103.9 ms median |
| Production bundle | 42.61 kB CSS (9.83 kB gzip), 280.72 kB JS (89.06 kB gzip) |

Headless Chrome 159.0.8154.113 on Windows x64, Intel Core i7-12700H, 31.7 GiB RAM. Each median covers three timed runs after warm-up, from Check to the first 50 rows and totals after two animation frames. Paste time is excluded. All 200 pages were checked for each workload.

Twenty-eight axe-core scans on the local preview reported zero violations, including company details and a missing record. Contrast was checked separately. Run [tests/scan.mjs](tests/scan.mjs) with Node after installing axe-core locally in the ignored `test-results/` directory. The browser tests read temporary CSV downloads and simulated clipboard success and denial to leave the system clipboard unchanged.

The [QA report](docs/frontend-qa.md) includes fixtures, corrections, screenshots and supplemental accessibility and zoom checks. Those supplemental probes are separate from the browser regression script. See the [test plan](docs/test-plan.md) for domain-only benchmarks, the [design reference](docs/design-reference.md) for the redesign verification log and the [release checklist](docs/release-checklist.md) for the clean rerun.

## Limitations

- A genuine historical code may be missing from local reference data. Published company records may be outdated and cannot establish current status or ownership. Severely damaged lines may have only a general diagnosis.
- Processing runs on the main thread and retains the batch in memory. Timing varies by hardware and input. Pagination limits rendered rows.
- Full WCAG compliance, manual screen-reader announcements, physical mobile devices, Firefox and Safari remain unverified. The live site was checked before the line editor and layout update.
- Live-site mobile screenshots of the design reference were not captured; the automated window would not resize below roughly 1674 pixels. Responsive intent was taken from the reference site's own media-query list, and this build's behaviour was measured directly from 320 to 1920.

## AI-assisted engineering

ChatGPT supported planning, research and review. Codex supported implementation, regression tests, adversarial QA and release preparation. Claude supported the independent product evaluation and the frontend redesign, including the live visual research. The owner reviewed the [assessment](docs/assessment.md), [original PRD](docs/PRD.md) and [approved amendments](docs/approved-amendments.md). The amendments govern conflicting draft policies.

Review exposed a displaced LLPIN hyphen, missed concatenated identifiers and shifted CIN fields. Regression tests reproduced the failures before targeted fixes. Browser QA then caught a stale large paste, focus timing, low focus contrast and a nested landmark.

The redesign repeated that pattern. Six regressions were found by running the build rather than reading it: header overflow at 390 pixels, a wrapping navigation label, overflow at 320–360 after that fix, segments mislabelled when a hyphen is displaced, a lookalike hyphen glyph shown in place of the real character, and seven contrast failures. Each was fixed and re-measured. One browser-test assertion was deliberately extended rather than relaxed, because adding navigation necessarily places header controls ahead of the form in the focus order; the [design reference](docs/design-reference.md) records that change and the reasoning.

A final independent evaluation, run against the rendered application rather than the source, found two further defects that the suite could not have caught. A surplus LLPIN hyphen, as in `AAA--1234`, was reported as `Move the hyphen (-) to position 4` when position 4 already held one, so the instruction could not be acted on. That input was already covered by a test, but the test asserted only the issue code, never the message, so 180 tests stayed green over wrong wording; the fix is now pinned by an exact-string assertion. The caveat qualifying decoded fields on invalid rows also sat inside the collapsed details panel, while the decoded state, year and company type stayed visible above it, and has been moved into the always-visible part of the row.

The latest review found that moving the hyphen in `AB-10000` still produced an invalid prefix. The updated tests check the actual counts for both fields and preserve the positional diagnosis. Opening the mobile Free Tools menu also exposed overflow that closed-menu tests missed. The browser suite now measures the open menu and checks that sample edits preserve the return action.

The [defect record](docs/frontend-qa.md#9-execution-record-and-defect-reporting) documents the earlier retests. Original conversations and applicable share links belong in [ai-chats](../ai-chats/). Their submission status is tracked in the [release checklist](docs/release-checklist.md).
