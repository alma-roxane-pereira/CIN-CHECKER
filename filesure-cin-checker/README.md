# CIN & LLPIN Checker

Paste one Indian Corporate Identity Number (CIN) or Limited Liability Partnership Identification Number (LLPIN) per line. The checker decodes reliable fields, flags errors at their source positions and highlights entries that need review. It works entirely in the browser without an account.

**Public deployment pending** · [GitHub repository](https://github.com/alma-roxane-pereira/CIN-CHECKER) · [QA evidence](docs/frontend-qa.md) · [Release checklist](docs/release-checklist.md)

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

1. Paste a batch or select **Try sample**. The counter updates as you type. Validation starts only when you select **Check identifiers**.
2. Inspect the sample's six results. Four pass, two fail and one passing LLPIN also needs review. The unsupported jurisdiction `ZZ` and the misplaced hyphen in `AB-10000` have different explanations.
3. Choose **All**, **Valid**, **Invalid** or **Needs review**. Counts always describe the whole batch. Changing the filter returns to page one. Pages contain up to 50 results in source order.
4. Edit to dismiss stale results or use **Clear** to reset the form and return focus to the input. Submitting blank input displays an error at the field.

## Screenshots

![Desktop production build showing mixed CIN and LLPIN results](docs/qa/desktop.png)

[Empty input](docs/qa/empty-1440.png) · [Detailed errors](docs/qa/invalid-result.png) · [Tablet](docs/qa/results-768.png) · [Mobile cards](docs/qa/mobile.png) · [360px diagnostics](docs/qa/diagnostics-360.png) · [200% zoom](docs/qa/zoom-viewport.png)

The FileSure-inspired lavender design uses local Geist and Geist Mono fonts, visible keyboard focus, text status labels and a quiet results area. A table at 960 CSS pixels and above becomes labelled cards on narrower screens. This is an independent assessment project.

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

See the [validation specification](docs/validation-specification.md) and [source-attributed dictionaries](src/domain/reference.ts). The [research register](docs/research.md) covers MCA data documentation and historical registers, government manuals and corporate examples. Its [jurisdiction review](docs/research.md#jurisdiction-review) explains why CT/CG, TS/TG and OD/OR coexist and distinguishes first-party evidence from secondary listings.

## Architecture and technology

React 19, strict TypeScript, Vite and plain CSS build a static page. The [architecture](docs/architecture.md) keeps validation independently testable.

| Location | Responsibility |
| --- | --- |
| [App.tsx](src/App.tsx) and [date.ts](src/utils/date.ts) | Keep input and results in memory. Supply the Asia/Kolkata year once per submission. |
| [processBatch.ts](src/domain/processBatch.ts) | Process submitted lines and derive verdicts and totals from issues via `statusOf`. |
| [classify.ts](src/domain/classify.ts) and [validateIdentifier.ts](src/domain/validateIdentifier.ts) | Recognize shapes, validate segments and return decoded fields and diagnostics. |
| [Results.tsx](src/Results.tsx) and [ResultsList.tsx](src/ResultsList.tsx) | Filter before pagination, manage focus and display the trust notice, fields, state notes and issues. |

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

## Approved local QA results

| Check | Result |
| --- | --- |
| Domain and regression tests | 154 passed, 0 failed |
| Functional acceptance | 22/22 passed |
| Responsive and visual | 7/7 passed |
| Automated accessibility | Eight axe-core scans, zero reported violations |
| Action-triggered network requests | Zero in the tested production preview |
| 10,000 valid CINs | 55.6 ms median |
| 10,000 malformed CINs | 68.1 ms median |

Headless Chrome 159.0.8154.113 on Windows x64, Intel Core i7-12700H, 31.7 GiB RAM. Timing starts at Check and ends with totals and the first 50 rows displayed after two animation frames. Each workload had one warm-up and three timed runs. Paste time is excluded. All 200 pages were checked separately for each workload.

The [QA report](docs/frontend-qa.md) includes fixtures, corrections, screenshots and supplemental accessibility and zoom checks. Those supplemental probes are separate from the browser regression script. See the [test plan](docs/test-plan.md) for domain-only benchmarks and the [release checklist](docs/release-checklist.md) for the clean rerun.

## Limitations

- A genuine historical code may be missing from local reference data. There is no registry check, industry-name lookup or proof of ownership. Severely damaged lines may have only a general diagnosis.
- Processing runs on the main thread and retains the batch in memory. Timing varies by hardware and input. Pagination limits rendered rows.
- Full WCAG compliance, manual screen-reader announcements, physical mobile devices, Firefox and Safari remain unverified. Public hosting still needs a separate check.

## AI-assisted engineering

ChatGPT supported planning, research and review. Codex supported implementation, regression tests, adversarial QA and release preparation. The owner reviewed the [assessment](docs/assessment.md), [original PRD](docs/PRD.md) and [approved amendments](docs/approved-amendments.md). The amendments govern conflicting draft policies.

Review exposed a displaced LLPIN hyphen, missed concatenated identifiers and shifted CIN fields. Regression tests reproduced the failures before targeted fixes. Browser QA then caught a stale large paste, focus timing, low focus contrast and a nested landmark. The [defect record](docs/frontend-qa.md#9-execution-record-and-defect-reporting) documents the retests. Original conversations and applicable share links belong in [ai-chats](ai-chats/). Their submission status is tracked in the [release checklist](docs/release-checklist.md).
