# CIN & LLPIN Checker

Check Indian company and LLP identifiers in batches, decode supported fields and locate errors by source line and character position. The application runs in the browser. It cannot verify issuance, registration or current status with the MCA.

**Public demo pending** · [Application guide and validation policies](filesure-cin-checker/README.md) · [Design reference and redesign notes](filesure-cin-checker/docs/design-reference.md) · [QA report](filesure-cin-checker/docs/frontend-qa.md) · [Release checklist](filesure-cin-checker/docs/release-checklist.md)

![Desktop checker showing a mixed batch and decoded results](filesure-cin-checker/docs/qa/desktop.png)

[Mobile results](filesure-cin-checker/docs/qa/mobile.png) · [Detailed diagnostics](filesure-cin-checker/docs/qa/invalid-result.png)

## Run locally

Use Node.js 24 and npm. From the Git root of the release checkout, run

```sh
cd filesure-cin-checker
npm ci
npm run dev
```

Open the address printed by Vite, select **Try sample**, then **Check identifiers**. The six lines produce four valid and two invalid results. One valid entry also needs review.

## Verification

In the application directory, run the following with Chrome or Playwright Chromium available for the browser check.

```sh
npm test
npm run typecheck
npm run build
npm run test:browser
```

The frontend was rebuilt against FileSure's published design system in December 2026; see the [design reference](filesure-cin-checker/docs/design-reference.md) for the observed tokens, the twelve page sections, the deliberate contrast divergences and the full verification log. The validation engine is unchanged.

The approved local QA run passed 154 domain tests, 22/22 functional checks and 7/7 responsive and visual checks. Eight automated accessibility scans reported zero violations. Median time to show the first page for 10,000 CINs was 55.6 ms for valid input and 68.1 ms for malformed input. The tested production preview made zero action-triggered requests.

These checks do not establish full WCAG compliance, physical phone behaviour or Firefox and Safari compatibility. See the [application guide](filesure-cin-checker/README.md) for the React and TypeScript architecture, research sources, AI-assisted workflow and limitations.
