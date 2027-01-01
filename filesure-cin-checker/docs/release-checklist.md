# Release and submission checklist

**31 December 2026 · Local build verified. Submission is pending.** Publication requires explicit authorization. The [assessment](assessment.md) deadline is **Saturday, 2 January 2027 at 11:59 pm IST**.

[Public checker](https://cinchecker-eight.vercel.app/) verified signed out on desktop and mobile with duplicate filtering and CSV export. The following usability changes are local.

## Company lookup

- [x] Added the optional company lookup: a confirmation dialog, the `/api/company` server function, a Vite plugin that runs the same handler in development and preview, and the data.gov.in MCA Company Master Data query. Only a confirmed CIN is sent, and only an exact CIN match is displayed.
- [x] Covered by `tests/company.test.ts` with simulated government responses for a match, a missing record and a service error. The full suite is 197 tests across four files on Node 24.9.0.
- [x] Verified that the production bundle contains neither the API key nor the upstream URL, and that format checking still works with no key configured.
- [ ] Before the public rerun, confirm `DATA_GOV_IN_API_KEY` is set for the target Vercel environment. A static copy of `dist/` alone cannot serve the API.

## Mobile usability and diagnostics

- [x] Ran `npm.cmd test` (197 passing), `npm.cmd run build` (including strict TypeScript), `npm.cmd run test:browser` and `node tests/scan.mjs`. The 28 automated axe checks reported zero violations. [Local captures](../README.md#screenshots) show the current controls.
- [x] Verified menu bounds and primary action visibility at ten viewport sizes. Verified sample edits, draft recovery, mobile filters, spreadsheet controls and the 10,000th source number. The [QA notes](frontend-qa.md) include the measurement scope.
- [ ] After deployment, repeat these checks on the public link. Physical devices, other browser engines and manual screen-reader speech remain open.

## Earlier usability update

- [x] Verified sample recovery, single checks, one-line editing, recalculated duplicate references, filter changes and pagination on desktop and mobile.
- [x] Passed 182 tests, strict TypeScript, production build and browser regression tests. Fourteen axe scans reported no violations. See [measurements and screenshots](../README.md#local-qa-results).
- [ ] After publishing, check the updated sample, line editing, keyboard focus, mobile error messages and spreadsheet controls on the public URL.

## Earlier spreadsheet and accessibility update

- [x] Added duplicate references and filtering, expanded sample, local filtered CSV export and full-column copy with a manual fallback. Warning labels now distinguish review cases from errors.
- [x] Passed 179 tests, strict TypeScript and production build. Chrome passed six viewport widths, including the 960 px table breakpoint. Local downloads and simulated clipboard writes triggered zero network requests.
- [x] Verified 200% zoom, keyboard navigation and warning text in the accessibility tree. Eight automated scans reported zero violations. See the [measurements](../README.md#local-qa-results).
- [ ] After publication, repeat signed-out smoke tests on the new build.

## Earlier targeted verification

- [x] Recorded the owner-reported second Claude Code evaluation (conditional GO, provisional 80–84/100), decisions and [current QA evidence](frontend-qa.md#11-targeted-corrections). D-01 remains unconfirmed. The published illustration and statutory definition supply no authoritative CIN-specific exclusion. Listing and type remain independent.
- [x] Applied D-02, D-04, D-05 and D-07 through D-09. Verified unverified-field labels, Unicode and year explanations, the first-load MCA limitation, character counts, accessible summaries, labelled examples and FAQ help.
- [x] 166/166 tests passed. Strict TypeScript, production build, Playwright and Git whitespace checks passed. Eight axe scans reported zero violations. Visually inspected desktop and mobile captures. Zero action-triggered requests were observed.
- [x] The 10,000-row medians were 71.6 ms valid and 83.7 ms malformed. Both workloads passed the two-second target and all 200 pages.
- [x] Kept duplicate detection and filter persistence out of the existing batch workflow. Export, dark mode and additional navigation remain outside the authorized scope.

The clean installation and 154-test record below describe the earlier baseline.

## Local release evidence

- [x] Complete local frontend, engine, tests, lockfile, Vite entry point, TypeScript configuration, fonts, licences and icon present. The [application guide](../README.md) covers setup, screenshots, policies and limitations.
- [x] Preserved the [original assessment](assessment.md), [PRD](PRD.md) and all existing [chat files](../../ai-chats/) during the targeted corrections.
- [x] Reviewed tracked and untracked release files and the existing commit for common credential patterns and unrelated personal data. No private environment files or credential matches identified. The existing public commit includes an author email outside GitHub's noreply domain. Check the author identity before the next commit. Review new exports separately.
- [x] Dependency trees, builds, logs, browser output, local settings and Vercel state are excluded. Keep the ten [selected QA captures](qa/), [Playwright regression](../tests/browser.mjs) and [supplemental scan](../tests/scan.mjs) in the release.
- [x] [Approved production QA](frontend-qa.md) recorded 154 domain tests, 22/22 functional checks, 7/7 responsive and visual checks, and eight automated accessibility scans with zero reported violations. The tested preview made zero action-triggered requests.
- [x] Verified decoded fields, independent row errors and warnings, duplicate and line preservation, trust notice, filters, keyboard focus, page boundaries, stale-result invalidation and reset. The 10,000-line workloads met the two-second target.
- [ ] Manual screen-reader speech, physical devices, Firefox and Safari remain unverified. The automated checks do not establish full WCAG compliance.

### Clean verification

Run from `filesure-cin-checker/` on Node 24.9.0 and npm 11.6.0. Stop any local Vite process holding the Rollup binary before a Windows clean install. The first install encountered that lock. The retry succeeded after stopping the project server.

| Check | Observed result |
| --- | --- |
| `npm.cmd ci --offline --no-audit --no-fund` | 102 packages installed from cache. Use `npm ci` on a fresh machine with network access. |
| `npm.cmd ls --depth=0` | All eight direct packages resolved. Manifest and lockfile root declarations matched. |
| `npm.cmd test` | 154 passed, 0 failed in two files |
| `npm.cmd run typecheck` | Strict TypeScript passed without diagnostics |
| `npm.cmd run build` | Vite 7.3.8 transformed 38 modules. Final build took 1.02 s. JS and CSS filenames matched the approved build. |
| `npm.cmd run test:browser` | Passed in Chrome 159.0.8154.113 at 1440, 1024, 768, 390 and 360 CSS pixels. Verified all 200 pages of each workload. Zero unexpected or post-load requests. No page errors or stored inputs observed. |
| `node tests/scan.mjs` | Eight scans with the previously installed isolated axe-core 4.11.1 reported zero violations. Contrast required separate checks. Sampled minima were 4.755:1 for normal text and 3.647:1 for large text. See [setup and scope](frontend-qa.md). |
| `git diff --check` | Passed for tracked changes. Untracked text was checked separately for trailing whitespace and extra blank lines at EOF. Repeat on the staged release. |

The [benchmark method](frontend-qa.md) times Check to the settled first page and totals, excluding paste. Each figure below is a median of three measurements after warm-up.

| 10,000 rows | Approved QA | Clean rerun | Final repeat |
| --- | ---: | ---: | ---: |
| Valid CINs | 55.6 ms | 54.8 ms | 55.7 ms |
| Malformed CINs | 68.1 ms | 56.8 ms | 67.0 ms |

## Required evidence before submission

- [x] [GitHub repository](https://github.com/alma-roxane-pereira/CIN-CHECKER) verified public without authentication. `main` is now at `0f60cda`, "Added Gov data API and features", which contains the full frontend, the `api/company.ts` server function, the Vite development and preview plugin, the tests and the chat exports. The earlier `070d913` review point covered the engine phase only. At the last check `git rev-list --left-right --count origin/main...HEAD` reported zero on both sides.
- [ ] Confirm completeness of the ChatGPT exports in [ai-chats](../../ai-chats/). A Markdown file named `CIN Checker Guidance.md` is present.
- [ ] Verify completeness of the four Codex transcripts and the three Claude Code sessions. All are tracked as of commit `0489eea`; the root-level duplicate of `codex-session-01a2ca6f…` was removed. The Claude Code exports cover the [30 December](../../ai-chats/2026-12-30-214400-act-as-an-independent-senior-product-evaluator-s.md) and [31 December](../../ai-chats/2026-12-31-101605-act-as-an-independent-senior-product-evaluator-s.md) evaluations and the [31 December documentation review](../../ai-chats/2026-12-31-172856-modify-the-readme-and-all-other-readme-files-base.md). The [index](../../ai-chats/README.md) lists every one as a table row. A tracked plain-text copy of the 31 December evaluation also sits at `filesure-cin-checker/2026-12-31-101605-….txt`, outside `ai-chats/`; decide whether to keep or remove it before submission. Confirm all implementation prompts and responses are included.
- [ ] Match each ChatGPT and any Claude.ai conversation to its share link and Markdown file. The [index](../../ai-chats/README.md) lists two ChatGPT links. Their accessibility and coverage remain unverified. Open links signed out and check that each export contains the complete user prompts and replies.
- [x] Moved the chat exports to a root-level `ai-chats/` folder, as the reviewers asked, and made `ai-chats/README.md` the index so GitHub shows it when the folder is opened. The design assessment session, 6.8 MB and therefore not displayable in GitHub's browser view, is now three consecutive verbatim parts; concatenating them reproduces the original export byte for byte. No transcript was edited. The `DATA_GOV_IN_API_KEY` value does not appear in any transcript.
- [ ] Review original exports for secrets and unrelated private information before making them public. If sensitive material appears, stop and resolve the disclosure issue with the owner. Do not fabricate, summarize or silently edit the transcripts.
- [ ] Publish the complete reviewed release to GitHub and verify it signed out.
- [ ] Verify the updated sample, duplicate references, download, clipboard and warning labels on the public site once the new build is deployed.
- [ ] Record a demonstration of about five minutes, maximum ten. No video or verified video link was found in this checkout. Show the mixed sample, invalid and review cases, mobile layout, architecture, tests, limitations and examples of AI steering. Verify viewer access.
- [ ] Submit the live page, repository, AI evidence and video through [Send your work](https://careers.filesure.in/project/send) before the deadline. The assessment requires both the AI chats and video for review.

## GitHub publication after authorization

Use the existing public repository and `origin`. From the Git root on `main`, check the remote, identity and working tree.

```sh
git status --short --branch --untracked-files=all
git remote get-url origin
git var GIT_AUTHOR_IDENT
git fetch origin
git rev-list --left-right --count origin/main...HEAD
```

The expected remote is `https://github.com/alma-roxane-pereira/CIN-CHECKER.git`. At review both counts were zero. If the first count is nonzero, reconcile the remote changes and retest before continuing. Never force-push. Confirm the release files and genuine exports are safe to share. Inspect the staged files locally.

```sh
git add -- .gitignore README.md filesure-cin-checker/README.md filesure-cin-checker/docs
git add -- filesure-cin-checker/index.html filesure-cin-checker/package.json filesure-cin-checker/package-lock.json filesure-cin-checker/tsconfig.json
git add -- filesure-cin-checker/vite.config.mjs filesure-cin-checker/api
git add -- filesure-cin-checker/public filesure-cin-checker/src filesure-cin-checker/tests
git add -- ai-chats
git diff --cached --name-status
git diff --cached --check
git diff --cached
```

Check for unexpected paths, credentials or alterations to the originals. Preserve exact exported chat content if it contains significant Markdown whitespace. Once authorized and reviewed, publish the release.

```sh
git commit -m "Prepare CIN and LLPIN checker release"
git push origin main
git rev-parse HEAD
git ls-remote origin refs/heads/main
```

Compare the two hashes. Open the public repository signed out and confirm that the frontend, screenshots, lockfile, tests and original chats are readable.

## Vercel deployment after authorization

1. In the [Vercel dashboard](https://vercel.com/new), choose **Add New → Project** if needed. Connect GitHub and import `alma-roxane-pereira/CIN-CHECKER`. Confirm the production branch is `main`.
2. Select the [Vite preset](https://vercel.com/docs/frameworks/frontend/vite). Set **Root Directory** to `filesure-cin-checker`, the folder containing `package.json`. Under [build settings](https://vercel.com/docs/builds/configure-a-build), use install command `npm ci`, build command `npm run build` and output directory `dist` relative to that folder. Use [Node.js 24.x](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions). For company lookup, add the server-only `DATA_GOV_IN_API_KEY` in [Vercel environment variables](https://vercel.com/docs/environment-variables/managing-environment-variables) before deploying. Keep `.env.local` out of Git. Format checks require no configuration.
3. Choose **Deploy**. Check the build log and confirm that the deployment uses the reviewed commit. Copy the assigned production domain from Vercel.
4. Open that address in a signed-out private window. Verify public access, local fonts, the expanded sample (11 results, 8 valid, 3 invalid, 3 needing review, 1 duplicate), Clear, mobile layout and network activity after page load. Confirm that **Company details** on sample line 1 sends only one CIN after confirmation, returns Reliance Industries Limited and exposes no API key. Resolve any protection or privacy issue before submission.
5. Record the verified URL, update the release checklist and publish the documentation update only with authorization. Check the public page again after any automatic redeployment.
