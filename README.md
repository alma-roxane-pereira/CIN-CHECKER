# CIN & LLPIN Checker

Check Indian company and LLP identifiers in batches, decode supported fields, see each identifier split into labelled segments, and locate errors by source line and character position. Format checks run in the browser. For a valid CIN, an [optional company lookup](filesure-cin-checker/README.md#optional-company-lookup) retrieves a published MCA record. Use MCA directly to confirm current status.

[Live checker](https://cinchecker-eight.vercel.app/) · [Application guide](filesure-cin-checker/README.md) · [Design reference](filesure-cin-checker/docs/design-reference.md) · [QA report](filesure-cin-checker/docs/frontend-qa.md) · [Release checklist](filesure-cin-checker/docs/release-checklist.md)

![Desktop checker with numbered input and a CIN breakdown](filesure-cin-checker/docs/qa/checker-desktop.png)

[Mobile input](filesure-cin-checker/docs/qa/checker-phone.png) · [Mobile results](filesure-cin-checker/docs/qa/checker-batch.png) · [Errors](filesure-cin-checker/docs/qa/checker-invalid.png) · [CIN](filesure-cin-checker/docs/qa/checker-single.png) · [LLPIN](filesure-cin-checker/docs/qa/checker-llpin.png) · [What you get](filesure-cin-checker/docs/qa/checker-guide.png)

These screenshots show the local build. The public site may show an earlier version.

## Run locally

Use Node.js 24 and npm. From the Git root of the release checkout, run

```sh
cd filesure-cin-checker
npm ci
npm run dev
```

Open the address printed by Vite. **Try sample** immediately checks 11 identifiers. Eight pass, three fail, three need review and one repeats line 1. **Back to my list** restores any previous input. Choose **Edit** on line 6 to fix the missing hyphen and recheck. On phones, expand **Copy or export** for spreadsheet actions. **Export CSV** includes all pages of the selected filter. **Copy cleaned column** keeps every line, including blanks.

## Verification

In the application directory, run the following with Chrome or Playwright Chromium available for the browser check.

```sh
npm test
npm run typecheck
npm run build
npm run test:browser
```

The [design reference](filesure-cin-checker/docs/design-reference.md) explains how the prototype uses FileSure’s typography, spacing and colour palette.

The local build passed 197 tests and browser checks at 1440, 1024, 960, 768, 390, 360 and 320 CSS pixels. The first-screen Check button and open menu were checked at ten widths from 320 to 1920 pixels. The 10,000-row median was 107.2 ms for valid input and 103.9 ms for malformed input. The browser tests verified all 200 pages of each batch, line edits, local downloads, simulated clipboard access and zero network requests during validation.

Twenty-eight automated accessibility scans reported zero violations. Manual screen-reader speech, physical phones and other browser engines remain unverified.
