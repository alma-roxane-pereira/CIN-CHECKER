# CIN & LLPIN Checker

Check Indian company and LLP identifiers in batches, decode supported fields, see each identifier split into labelled segments, and locate errors by source line and character position. Format checks run in the browser. For a valid CIN, an [optional company lookup](filesure-cin-checker/README.md#optional-company-lookup) retrieves a published MCA record. Use MCA directly to confirm current status.

[Live checker](https://cinchecker-eight.vercel.app/) · [Application guide](filesure-cin-checker/README.md) · [Validation specification](filesure-cin-checker/docs/validation-specification.md) · [Architecture](filesure-cin-checker/docs/architecture.md) · [Design reference](filesure-cin-checker/docs/design-reference.md) · [QA report](filesure-cin-checker/docs/frontend-qa.md) · [Release checklist](filesure-cin-checker/docs/release-checklist.md)

![Desktop checker with numbered input and a CIN breakdown](filesure-cin-checker/docs/qa/checker-desktop.png)

[Mobile input](filesure-cin-checker/docs/qa/checker-phone.png) · [Mobile results](filesure-cin-checker/docs/qa/checker-batch.png) · [Errors](filesure-cin-checker/docs/qa/checker-invalid.png) · [CIN](filesure-cin-checker/docs/qa/checker-single.png) · [LLPIN](filesure-cin-checker/docs/qa/checker-llpin.png) · [LLP batch](filesure-cin-checker/docs/qa/checker-llp-table.png) · [Company lookup](filesure-cin-checker/docs/qa/checker-company.png) · [What you get](filesure-cin-checker/docs/qa/checker-guide.png)

These screenshots show the local build. The public site may show an earlier version.

## Start here (about five minutes)

Short on time? This is the whole review path.

1. Open the [live checker](https://cinchecker-eight.vercel.app/) and select **Try sample**. Eleven identifiers check instantly: eight pass, three fail, three need review and one repeats line 1.
2. Select **Show breakdown** on line 1 to see a CIN split into its six labelled fields, then **Edit** on line 6 to fix a missing LLPIN hyphen and recheck.
3. Open **Company details** on line 1 and select **Look up company** for the optional published MCA record.
4. Read the [application guide](filesure-cin-checker/README.md) for what the verdicts mean and what the tool deliberately does not claim.
5. If you want the engineering evidence, read the [architecture](filesure-cin-checker/docs/architecture.md) and the [QA report](filesure-cin-checker/docs/frontend-qa.md). Everything else below is supporting material.

### Where everything lives

| If you want | Read |
| --- | --- |
| What the tool does and how to use it | [Application guide](filesure-cin-checker/README.md) |
| The exact validation rules | [Validation specification](filesure-cin-checker/docs/validation-specification.md) |
| How the code is organized and why | [Architecture](filesure-cin-checker/docs/architecture.md) and the [decision records](filesure-cin-checker/docs/decisions) |
| Test results, measurements and defects found | [QA report](filesure-cin-checker/docs/frontend-qa.md) and [test plan](filesure-cin-checker/docs/test-plan.md) |
| The visual design study | [Design reference](filesure-cin-checker/docs/design-reference.md) |
| Sources behind the reference data | [Research register](filesure-cin-checker/docs/research.md) |
| The brief, and the decisions that changed it | [Assessment](filesure-cin-checker/docs/assessment.md), [PRD](filesure-cin-checker/docs/PRD.md) and [approved amendments](filesure-cin-checker/docs/approved-amendments.md) |
| Release state and remaining work | [Release checklist](filesure-cin-checker/docs/release-checklist.md) |
| The AI conversations behind the build | [ai-chats](ai-chats/) |

The assessment, PRD and chat transcripts are preserved as supplied. Where the PRD and this build differ, the [approved amendments](filesure-cin-checker/docs/approved-amendments.md) record the owner's decision and govern.

## Run locally

Use Node.js 24 and npm. From the Git root of the release checkout, run

```sh
cd filesure-cin-checker
npm ci
npm run dev
```

Open the address printed by Vite. **Try sample** immediately checks 11 identifiers. Eight pass, three fail, three need review and one repeats line 1. **Back to my list** above the sample results restores a previous input, and **Check my own list** appears instead when there is none. In the form, the same toggle reads **Restore list** or **Exit sample**. Choose **Edit** on line 6 to fix the missing hyphen and recheck. Results appear in pages of 50. On phones, expand **Copy or export** for spreadsheet actions. **Export CSV** includes all pages of the selected filter. **Copy cleaned column** keeps every line, including blanks.

Company lookup needs `DATA_GOV_IN_API_KEY` in the ignored `filesure-cin-checker/.env.local` file. Vite runs the same server handler in development and preview, so no separate API process is required. Without a key, format checking still works and the dialog reports that lookup is not set up.

## Verification

In the application directory, run the following with Chrome or Playwright Chromium available for the browser check.

```sh
npm test
npm run typecheck
npm run build
npm run test:browser
```

The [design reference](filesure-cin-checker/docs/design-reference.md) explains how the prototype uses FileSure’s typography, spacing and colour palette.

The local build was rechecked on 31 December 2026 with Node 24.9.0 and npm 11.6.0. It passed 197 tests and browser checks at 1440, 1024, 960, 768, 390, 360 and 320 CSS pixels. The first-screen Check button and open menu were checked at ten widths from 320 to 1920 pixels. The 10,000-row median was 107.2 ms for valid input and 103.9 ms for malformed input. The browser tests verified all 200 pages of each batch, line edits, local downloads, simulated clipboard access and zero network requests during validation.

Twenty-eight automated accessibility scans reported zero violations. Manual screen-reader speech, physical phones and other browser engines remain unverified.
