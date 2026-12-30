# CIN & LLPIN Checker

Paste one Indian Corporate Identity Number (CIN) or Limited Liability Partnership Identification Number (LLPIN) per line. The checker decodes reliable fields, splits each identifier into labelled segments, flags errors at their source positions and highlights entries that need review. It works entirely in the browser without an account.

[Live checker](https://cinchecker-eight.vercel.app/) · [GitHub repository](https://github.com/alma-roxane-pereira/CIN-CHECKER) · [Design reference](docs/design-reference.md) · [QA evidence](docs/frontend-qa.md) · [Release checklist](docs/release-checklist.md)

> **Format check only**
>
> This tool validates identifier formats and supported encoded values. It does not confirm issuance, registration or current status with the Ministry of Corporate Affairs (MCA). Historical reference coverage may be incomplete.

## Try it locally

Use Node.js 24 and npm. The release was checked with Node 24.9.0 and npm 11.6.0. From the Git root of a checkout containing the frontend, run

```sh
cd filesure-cin-checker
npm ci
npm run dev
```

Open the address printed by Vite, normally `http://localhost:5173`. On Windows, use `npm.cmd` if PowerShell blocks npm scripts. No environment variables or API keys are needed.

1. Paste a batch, select **Try sample**, or select an example chip to append one identifier. The counter updates as you type. Validation starts only when you select **Check identifiers**.
2. The sample starts with the PRD mixed paste. Its 12 lines contain one blank and 11 identifiers. Eight pass, three fail, three need review and one repeats line 1.
3. Read the segment strip under each identifier. It names every field with the character positions it occupies and marks the faulty ones.
4. Choose **All**, **Valid**, **Invalid**, **Needs review** or **Duplicates**. Only repeats count as duplicates. Each shows the line number of its first normalized match. Filters reset to page one.
5. **Export CSV** downloads all pages of the active filter. Import registration numbers and serials as text to preserve leading zeros. **Copy cleaned column** copies the full normalized batch, including invalid entries, repeats and blank lines. A selectable field appears if clipboard access fails. Both outputs prefix potential formulas with an apostrophe.
6. Edit to dismiss stale results or use **Clear** to reset the form and return focus to the input. A downloaded file or clipboard copy can remain on your device.

## The page

| Section | Purpose |
| --- | --- |
| Header | Sticky navigation with a Free Tools menu linking to FileSure's live tools. The checker marks itself as the current entry and as a prototype. |
| Hero | Free-tool label, heading, description, the input, and a preview card produced by running the real engine on the documented example. |
| Reference figures | Facts about this build's own reference data: identifier lengths, 43 jurisdiction codes, 12 company type codes. Not registry statistics. |
| Results | Five filters, the MCA notice, spreadsheet actions, duplicate references, warning and error labels, and 50 results per page. |
| What you get | Six capabilities, including historical code coverage and how uncertainty is reported. |
| How it works | Three steps: paste, check, work the errors. |
| Questions | Answers about verification, encoded fields, warnings, spreadsheet handling, privacy and batch size. |
| The formats | Accordion covering CIN fields, LLPIN fields and which codes are recognised. |
| Footer | Navigation plus an explicit notice that this is an unaffiliated prototype performing no MCA lookup. |

## Screenshots

![Desktop production build showing the hero, input and decoded preview](docs/qa/desktop.png)

[Empty input](docs/qa/empty-1440.png) · [Detailed errors](docs/qa/invalid-result.png) · [Tablet](docs/qa/results-768.png) · [Mobile cards](docs/qa/mobile.png) · [360px diagnostics](docs/qa/diagnostics-360.png) · [200% zoom](docs/qa/zoom-viewport.png)

See the updated spreadsheet controls on [desktop](docs/qa/features-1440.png) and [mobile](docs/qa/features-360.png). The other captures show the previous release.

## Design

The interface follows FileSure's published design system. The reference pages were opened in a real browser and their rendered tokens read directly, rather than approximated by eye; `filesure.in` exposes 334 CSS custom properties, so the palette, type scale, spacing and radii here are the site's own values. Geist and Geist Mono are self-hosted locally under their own licence and happen to be the families the reference site uses.

Two deliberate divergences improve legibility: button fills use `#864d94` rather than `#a860b9`, because white text on the lighter purple measures 4.17:1 and fails AA at 14px, and two small-text greys were darkened from `#a4a4a4`. Product surfaces that would be dead links or fake actions — sign-in, demo booking, site search — were not reproduced.

A table at 960 CSS pixels and above becomes labelled cards on narrower screens. Status is always carried by text as well as colour. See the [design reference](docs/design-reference.md) for the full token capture, the rationale and the verification log. This is an independent assessment project and is not affiliated with FileSure India Private Limited.

## How to interpret a result

| Label | Meaning |
| --- | --- |
| Valid format | The identifier passes structural and supported value checks. |
| Invalid format | At least one structural check failed. Inspect the row for details. |
| Invalid under supported rules | The shape is intact but a jurisdiction, classification or year fails local rules. |
| Needs review | An independent warning applies. This count can overlap either verdict. |

- **Input** — CRLF, CR and LF separate lines. Only outer ASCII spaces and tabs are trimmed. Blank lines are skipped. ASCII letters are uppercased for checking. Source numbers, duplicates and leading zeros are preserved. Multiple identifiers on one line stay together and receive a diagnostic when complete shapes are recognized.
- **CIN** — 21 characters encode listing (`L` or `U`), five industry digits, two jurisdiction letters, four year digits, three company-type letters and six registration digits. The year must be nonzero and no later than the current year in India. Unsupported reference codes fail under local rules.
- **Domestic LLPIN** — Three ASCII letters, an ASCII hyphen and four digits, as in `AAA-1234`. The serial does not encode state or year. Listing and company type do not apply.
- **Warnings** — All-zero registration or serial numbers, years 0001–1856, ambiguous `JK` jurisdiction and the uncertain `FLC` subtype warrant review. A historical code alone cannot establish today's registered address.
- **Diagnostics** — Positions count Unicode code points from one after normalization. Aligned fields can have independent errors. A diagnosed shift suppresses unreliable values and related warnings. Long malformed lines get a bounded preview and length. The original text remains editable.
- **Segments** — The strip under an identifier is drawn only when the text is exactly the length its shape requires, and is withheld entirely when a length or separator fault shifts the field boundaries. A displaced hyphen would otherwise label the wrong characters with confidence. Faulty segments are marked in text as well as colour.

See the [validation specification](docs/validation-specification.md) and [source-attributed dictionaries](src/domain/reference.ts). The [research register](docs/research.md) covers MCA data documentation and historical registers, government manuals and corporate examples. Its [jurisdiction review](docs/research.md#jurisdiction-review) explains why CT/CG, TS/TG and OD/OR coexist and distinguishes first-party evidence from secondary listings.

## Architecture and technology

React 19, strict TypeScript, Vite and plain CSS build a static page. The [architecture](docs/architecture.md) keeps validation independently testable. Domain code has no React, DOM, clock or network dependency, and the presentation layer adds no parsing rules of its own.

| Location | Responsibility |
| --- | --- |
| [App.tsx](src/App.tsx) and [date.ts](src/utils/date.ts) | Keep input and results in memory. Supply the Asia/Kolkata year once per submission. Compose the page sections. |
| [processBatch.ts](src/domain/processBatch.ts) | Track source lines, first occurrences, verdicts and totals. |
| [spreadsheet.ts](src/domain/spreadsheet.ts) and [SpreadsheetActions.tsx](src/SpreadsheetActions.tsx) | Format filtered CSV and the aligned column in memory. Start a local download or copy on request. |
| [classify.ts](src/domain/classify.ts) and [validateIdentifier.ts](src/domain/validateIdentifier.ts) | Recognize shapes, validate segments and return decoded fields and diagnostics. |
| [Results.tsx](src/Results.tsx) and [ResultsList.tsx](src/ResultsList.tsx) | Filter before pagination, manage focus and display the trust notice, fields, state notes, segments and issues. |
| [Anatomy.tsx](src/Anatomy.tsx) | Slice an identifier into labelled segments using the positions the domain already reports. Presentation only. |
| [SiteHeader.tsx](src/SiteHeader.tsx) and [SiteFooter.tsx](src/SiteFooter.tsx) | Navigation, the Free Tools menu and the prototype disclaimer. |
| [Content.tsx](src/Content.tsx) | Preview card, capability cards, steps, and the two accordions. |

The application renders user input as plain text. It has no backend, analytics, identifier uploads, persistent input history, external lookup or runtime AI. Fonts and icons ship with the app.

## Test and build

Run from `filesure-cin-checker/` after installation.

```sh
npm test
npm run typecheck
npm run build
npm run test:browser
npm run preview
```

Vitest runs the domain suites. The build repeats strict checking and emits `dist/`. The [Playwright regression script](tests/browser.mjs) starts and stops its own production preview. It uses Playwright Chromium when available, otherwise installed Chrome. If neither is available, install the browser binary with `npx playwright install chromium`. Fresh captures go to ignored `test-results/`. The final preview command is optional for manual inspection.

## Local QA results

Measured on the current build, 30 December 2026.

| Check | Result |
| --- | --- |
| Domain and regression tests | 179 passed across three test files |
| Browser regression script | Passed at 1440, 1024, 960, 768, 390 and 360 CSS pixels |
| Additional layout checks | No sampled overflow at 320, 360, 768, 960 or 1440 pixels |
| Primary action | Visible without scrolling at all six scripted viewports |
| Text contrast | Lowest measured contrast was 4.618 to 1 for normal text and 3.417 to 1 for large text |
| Keyboard and semantics | Checked focus, paging and reset at 200% zoom. Warning and error text verified in the accessibility tree. |
| Action-triggered network requests | Zero in the tested production preview |
| Browser storage | None written; reload returns an empty form |
| 10,000 valid CINs | 64.3 ms median |
| 10,000 malformed CINs | 70.1 ms median |
| Production bundle | 21.29 kB CSS (5.01 kB gzip), 264.68 kB JS (83.73 kB gzip) |

Headless Chrome 159.0.8154.113 on Windows x64, Intel Core i7-12700H, 31.7 GiB RAM. Each median covers three timed runs after warm-up, from Check to the first 50 rows and totals after two animation frames. Paste time is excluded. All 200 pages were checked for each workload.

Eight axe-core scans on the local preview reported zero violations. Contrast was checked separately. The browser tests read temporary CSV downloads and simulated clipboard success and denial to leave the system clipboard unchanged.

The [QA report](docs/frontend-qa.md) includes fixtures, corrections, screenshots and supplemental accessibility and zoom checks. Those supplemental probes are separate from the browser regression script. See the [test plan](docs/test-plan.md) for domain-only benchmarks, the [design reference](docs/design-reference.md) for the redesign verification log and the [release checklist](docs/release-checklist.md) for the clean rerun.

## Limitations

- A genuine historical code may be missing from local reference data. There is no registry check, industry-name lookup or proof of ownership. Severely damaged lines may have only a general diagnosis.
- Processing runs on the main thread and retains the batch in memory. Timing varies by hardware and input. Pagination limits rendered rows.
- Full WCAG compliance, manual screen-reader announcements, physical mobile devices, Firefox and Safari remain unverified. The live site was checked before the spreadsheet changes.
- Live-site mobile screenshots of the design reference were not captured; the automated window would not resize below roughly 1674 pixels. Responsive intent was taken from the reference site's own media-query list, and this build's behaviour was measured directly from 320 to 1920.

## AI-assisted engineering

ChatGPT supported planning, research and review. Codex supported implementation, regression tests, adversarial QA and release preparation. Claude supported the independent product evaluation and the frontend redesign, including the live visual research. The owner reviewed the [assessment](docs/assessment.md), [original PRD](docs/PRD.md) and [approved amendments](docs/approved-amendments.md). The amendments govern conflicting draft policies.

Review exposed a displaced LLPIN hyphen, missed concatenated identifiers and shifted CIN fields. Regression tests reproduced the failures before targeted fixes. Browser QA then caught a stale large paste, focus timing, low focus contrast and a nested landmark.

The redesign repeated that pattern. Six regressions were found by running the build rather than reading it: header overflow at 390 pixels, a wrapping navigation label, overflow at 320–360 after that fix, segments mislabelled when a hyphen is displaced, a lookalike hyphen glyph shown in place of the real character, and seven contrast failures. Each was fixed and re-measured. One browser-test assertion was deliberately extended rather than relaxed, because adding navigation necessarily places header controls ahead of the form in the focus order; the [design reference](docs/design-reference.md) records that change and the reasoning.

The [defect record](docs/frontend-qa.md#9-execution-record-and-defect-reporting) documents the earlier retests. Original conversations and applicable share links belong in [ai-chats](ai-chats/). Their submission status is tracked in the [release checklist](docs/release-checklist.md).
