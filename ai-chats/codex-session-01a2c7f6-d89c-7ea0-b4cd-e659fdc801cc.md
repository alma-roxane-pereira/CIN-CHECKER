# Codex conversation

## User

Did we do everything mentioned in PRD

## Assistant

I’ll find the PRD, compare its requirements with the implementation, and run the available checks so I can tell you what’s complete and what’s still open.

## Activity

    $ Get-ChildItem -Force | Select-Object Name,Length,LastWriteTime; git status --short; rg --files -g '*PRD*' -g '*prd*' -g 'AGENTS.md' -g '*.md' -g '!node_modules' -g '!venv' | Select-Object -First 120
    
    warning: unable to access 'C:\Users\Alma/.config/git/ignore': Permission denied
    warning: unable to access 'C:\Users\Alma/.config/git/ignore': Permission denied
     M "filesure-cin-checker/ai-chats/CIN Checker Guidance.md"
    ?? "filesure-cin-checker/ai-chats/Build FileSure Replica.md"
    Name                 Length LastWriteTime
    ----                 ------ -------------
    .git                        30-12-2026 22:15:36
    filesure-cin-checker        30-12-2026 21:56:34
    .gitignore           329    30-12-2026 19:43:09
    README.md            3113   30-12-2026 21:59:31
    README.md
    filesure-cin-checker\README.md
    filesure-cin-checker\docs\validation-specification.md
    filesure-cin-checker\docs\test-plan.md
    filesure-cin-checker\docs\research.md
    filesure-cin-checker\docs\release-checklist.md
    filesure-cin-checker\docs\PRD.md
    filesure-cin-checker\docs\frontend-qa.md
    filesure-cin-checker\docs\design-reference.md
    filesure-cin-checker\docs\decisions\003-validation-uncertainty.md
    filesure-cin-checker\docs\decisions\002-deterministic-validation.md
    filesure-cin-checker\docs\decisions\001-client-side-architecture.md
    filesure-cin-checker\docs\assessment.md
    filesure-cin-checker\docs\architecture.md
    filesure-cin-checker\docs\approved-amendments.md
    filesure-cin-checker\AGENTS.md
    filesure-cin-checker\ai-chats\chat-links.md
    filesure-cin-checker\ai-chats\codex-session-01a2c6fa-d355-70c3-8ae0-5e2dcd07c5e9.md
    filesure-cin-checker\ai-chats\codex-session-01a2c6d3-7944-7282-8e53-647b20673439.md
    filesure-cin-checker\ai-chats\CIN Checker Guidance.md
    filesure-cin-checker\ai-chats\Build FileSure Replica.md
    
    
    ✓ • 1.33s

## Activity

    $ Set-Location filesure-cin-checker; Get-Content -Encoding UTF8 AGENTS.md,docs/PRD.md,docs/approved-amendments.md; Get-Content -Encoding UTF8 ../README.md
    # Repository instructions for Codex
    
    ## Current phase — local validation engine
    
    Read docs/assessment.md for FileSure requirements and docs/approved-amendments.md for the owner's decisions. Preserve the supplied PRD.md and assessment.md unchanged. The approved amendments supersede conflicting draft policies. Read the derived architecture, research, validation specification, test plan, ADRs and release checklist. The original WebP is historical.
    
    Local dependency installation, a minimal Vite shell and tested validation engine are authorized. Stop before full UI development. No commits, public pushes, deployment or publication without separate permission. Do not touch ai-chats. Raise new unresolved conflicts with the owner.
    
    ## Engineering constraints
    
    - Use React, strict TypeScript, Vite, plain CSS, Vitest and later Playwright for critical browser workflows.
    - Follow the approved strict reference checks and warning rules. Derive statuses from issues. No registry calls or automatic identifier repairs.
    - Pure, independently testable validation functions; typed local reference data with source notes. No UI/network dependencies in domain logic.
    - Preserve line numbers, leading zeros, duplicate rows, original text and blank-line alignment as specified. Never silently repair invalid identifiers or infer LLP state/year.
    - Distinguish format validation from registration verification; keep trust notice visible.
    - Mandatory features first. Do not add dependencies, state libraries, services or optional features without practical justification.
    - Privacy: no input telemetry, logs, persistent storage, URLs or network transmission. Render user text safely; secure exports if implemented.
    - Run relevant tests after implementation; report actual commands, results and blockers. Do not claim tests passed unless they ran successfully. Record benchmark environment and timing.
    - Keep changes focused and explain the trade-offs. Do not fabricate sources, legal rules, test outcomes, live URLs or chat histories.
    - Do not push, publish or deploy unless requested. Do not overwrite user-provided docs without approval.
    - Preserve genuine Codex session history for the mandatory `ai-chats/` submission. Never generate a substitute transcript or enter credentials into chats.
    # FileSure | CIN & LLPIN Checker
    
    **Product requirements · Draft for review · 30 December 2026 · Three-hour build**
    
    ## Problem and objective
    
    People checking a column of Indian company and LLP identifiers need to find mistakes without losing their place in the source document. In one paste, let them decode each entry, see which lines need correction and understand what requires a registry lookup.
    
    **Trust boundary.** Show this beside the results, including on mobile. “This checks identifier formats only. It does not confirm registration or current status with the Ministry of Corporate Affairs (MCA).”
    
    ## User stories
    
    - As a chartered accountant, I can match each result to its spreadsheet line, including repeated entries.
    - As a corporate lawyer, I can distinguish encoded company details from facts that require official records.
    - As a business owner, I can check one number on my phone and understand how to correct a typo.
    - As a compliance professional, I can review all problems on a line in one pass and continue through a large batch.
    
    ## Mandatory experience
    
    1. Open a public page without signing in. Show a labelled multiline input, “One CIN or LLPIN per line”, examples of both formats and a primary **Check identifiers** button. Keep the form visible on first load.
    2. Start with no results or errors. On empty or whitespace-only submission, focus the input and ask for at least one identifier. Editing input clears outdated results. **Clear** resets the page and returns focus to the input.
    3. Accept Windows and Unix line breaks. Ignore blank lines but retain original line numbers starting at 1. Trim surrounding whitespace and uppercase English letters. Preserve leading zeros, order and duplicates. Never split on commas, remove internal spaces or silently fix lookalike characters.
    4. Return one result per nonblank line. Show line number, identifier, format verdict, entity, listing, state or territory, incorporation year, company type and any issues. Show normalised values for accepted entries and preserve malformed text for comparison. Count every occurrence in the total.
    5. Keep independent rows usable when one fails. For malformed entries show the likely entity only when clear, otherwise **Unknown**. Withhold unreliable decoded values. For unidentifiable input, show both expected formats.
    
    ## Mandatory validation and assumptions
    
    **Verdict.** Use **Valid format** or **Invalid format** for structural checks. Add a prominent **Needs review** warning for an unfamiliar code or disputed meaning. A well-shaped unknown code passes syntax only. State which field is unresolved and suggest checking MCA. This separates the assignment’s binary format verdict from incomplete historical code coverage.
    
    | Field, positions counted from 1 | Required behaviour |
    |---|---|
    | CIN overall | Exactly 21 characters. Apply the field rules below using A–Z and 0–9 only. Entity is Company. |
    | Listing, 1 | L means listed, U means unlisted. Reject any other value. Do not infer listing from company type. |
    | Industry, 2–6 | Five digits. Preserve zeros. Do not reject a code merely because it is absent from a current industry catalogue. |
    | State, 7–8 | Two letters. Decode the research mapping, including PN → Maharashtra, TZ → Tamil Nadu, UR/UT → Uttarakhand and DD/DN for the merged territory. For JK flag possible Ladakh ambiguity. Never guess an unknown location. |
    | Year, 9–12 | Four digits. Reject 0000 and years beyond the current year in India as plausibility errors. No arbitrary minimum year. |
    | Type, 13–15 | Three letters. Decode PLC public limited, PTC private limited, OPC one person, GOI central government, SGC state government, NPL nonprofit, FTC foreign-linked private, GAP/GAT public/private association and ULL/ULT public/private unlimited liability. Flag FLC for review because published definitions conflict. |
    | Registration, 16–21 | Six digits. Retain leading zeros. Flag 000000 for review without assuming it was never issued. |
    | Domestic LLPIN | Three letters, ASCII hyphen at position 4, four digits. Recognise a missing hyphen and explain where it belongs. Flag suffix 0000 for review without rejecting solely on that basis. |
    
    For LLPINs display **LLP** as entity, **Not applicable** for CIN listing and company type, and **Not encoded** for state and year. Never interpret serial digits as a year. No documented checksum was found for either identifier.
    
    **Errors.** Give field, position, expected value and observed value where possible. Report every independent error and warning in position order. If length or separators shift field boundaries, give the reliable length or separator diagnosis first and suppress speculative field errors. For overlong lines show actual length and a bounded preview. Keep the original input editable.
    
    ## Mandatory quality requirements
    
    - **Desktop and phone.** Use a compact table on wide screens and labelled, stacked results on narrow screens. Keep identifiers legible, wrap long text and place errors beside the affected entry. Use restrained typography and text labels for status.
    - **Accessibility.** Use semantic controls, table headers, visible focus and a logical keyboard sequence. Announce the result count or empty-input error to screen readers. Meet 4.5:1 contrast for normal text. Never rely on colour alone.
    - **Performance.** Process the full batch locally. For long lists display 50 entries per page with accessible navigation, total count and visible range. Never silently truncate. If processing fails, preserve input and suggest a smaller batch.
    - **Privacy.** Keep entries in page memory only. Send no identifiers to servers, analytics, logs or URLs. Render input as plain text. Do not persist history.
    
    ## Acceptance checks
    
    All checks below are release targets. The batch size and timing are proposed engineering benchmarks, not FileSure limits.
    
    | Test | Pass condition |
    |---|---|
    | Mixed paste | Paste the four lines below, including the blank line. Exactly three results appear on lines 1, 3 and 4. Both CINs decode to listed public limited companies in Maharashtra, incorporated in 1973. The LLP shows no inferred year or state. |
    | Empty and reset | Whitespace alone yields one actionable prompt and zero rows. Clear removes all input and results. |
    | Multiple issues | X17A10MH1973PLC01978B reports exactly three errors at positions 1, 4 and 21. AAA1234 identifies the missing hyphen. |
    | Historical and uncertain | L99999MH1863PLC000002 passes. U60231TZ1978PTC000801 returns Tamil Nadu. L17110XX1973PLC019786 flags XX for review without assigning a state. |
    | Batch | In current desktop Chrome on a typical laptop, 10,000 standard-length lines show the first 50 and total within 2 seconds of checking. The last page ends at row 10,000. Record test hardware and timing. |
    | Usability | At 360 and 1440 CSS pixels, no page-level horizontal scrolling or clipped fields. At 200% zoom, all controls remain reachable. Complete check, navigation and reset by keyboard alone. |
    | Trust | Open the live link in a private window without login. Check and clear a batch with zero network requests triggered by either action. The MCA limitation remains visible with results. |
    
    **Mixed paste fixture**
    
    ```text
      l17110mh1973plc019786
    
    AAA-2020
    L17110MH1973PLC019786
    ```
    
    ## Optional enhancements
    
    Only after all mandatory acceptance checks pass, build these enhancements in priority order.
    
    | Feature | Priority | Scope and behaviour |
    |---|---|---|
    | Batch summary with clickable status filters | High | Show counts for **All**, **Valid**, **Invalid**, **Needs review** and **Duplicates** across the batch. Valid and Invalid reflect the format verdict. Review and duplicate flags can overlap either verdict. Reset to page 1 on filter change and announce the updated count to screen readers. |
    | Duplicate badges with original line references | High | Match normalised identifiers. Preserve order and totals. Label each repeat with its first occurrence, e.g. `Duplicate of line 1`. Count only repeats as duplicates. |
    | Load sample data | High | Populate the input in one click with the mixed-paste fixture and examples covering historical codes, a missing hyphen, FLC and JK. |
    | Safe CSV export | High | Export all pages of the active filter, or the full batch under All, using a local `Blob` with zero network requests. Escape CSV fields and prefix values starting with `=`, `+`, `-` or `@` with an apostrophe to reduce spreadsheet formula risk. |
    | Visual CIN/LLPIN breakdown | If time permits | Expand a row to see labelled segments such as `L · 17110 · MH · 1973 · PLC · 019786`. Identify faulty segments in text as well as colour. |
    | Copy cleaned column | If time permits | Copy normalised identifiers to the clipboard in one click for Excel or Google Sheets. Preserve original order and blank lines for spreadsheet alignment. |
    
    ## V2 roadmap (post-launch)
    
    Keep processing entirely in the browser. These features fall outside the three-hour build.
    
    - **CSV and Excel file uploads.** Support local drag-and-drop of `.csv` and `.xlsx` files, column selection and appended validation results.
    - **Hidden and lookalike character inspector.** Explain en dashes, non-breaking spaces and letters such as O in digit positions without silently correcting them.
    - **Jump-to-line navigation.** Add “Go to line #” and “Next error” controls across pages.
    
    ## Out of scope
    
    Live MCA verification or scraping, company names and financials, current legal status, foreign registration formats, industry-name lookup, automatic typo correction, accounts, databases, paid APIs and server-side processing. Deploy as a public static page on a free host.
    
    ## Research references
    
    - [Government ASI manual, CIN structure and ownership codes](https://delhiplanning.delhi.gov.in/sites/default/files/Planning/asi_instruction_manual_2015-16.pdf#page=24)
    - [FIU India reporting manual, format rules and conflicting ownership terminology](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=70)
    - [MCA historical LLP registration examples](https://www.mca.gov.in/Ministry/pdf/List%20of%20LLPs-2009.pdf)
    # Approved amendments · 30 December 2026
    
    [FileSure assessment](assessment.md) governs deliverables. Preserve the [supplied PRD](PRD.md) as a draft. These owner decisions supersede conflicting requirements in that draft and the original diagram. See [research](research.md) for evidence and the [validation specification](validation-specification.md) for operational detail.
    
    | Decision | Approved scope and reason |
    |---|---|
    | D1 | Fail unsupported state and classification codes under local rules to give a binary answer. Explain that historical coverage may be incomplete. No conclusion about issuance or fraud follows. |
    | D2 | Include evidence-backed contemporary and historical entries including LH, UR, PN, TZ, DD and DN. Preserve historical notes and avoid speculative aliases. The dictionary is incomplete. |
    | D3 | Reject 0000 and years after the current Kolkata year. Warn for 0001–1856. The 1857 record provides a comparison point only. Keep four digits. |
    | D4 | Warn for zero registration and LLP serials. No general prohibition established. |
    | D5 | Decode shared meanings. FLC means public limited with a subtype warning. Avoid claims about current ownership or status. |
    | D6 | Require the ASCII hyphen in the assessment's LLPIN form. Diagnose omissions and substitutions precisely. |
    | D7 | React, strict TypeScript, Vite, plain CSS, Vitest and Playwright for critical browser workflows. Icons optional. Keep dependencies small. |
    | D8 | Prioritize responsive batch checking, counts and pagination. Invalid-only filtering if time allows. Defer exports, clipboard, uploads and visual breakdown to protect QA and submission time. |
    | D9 | Keep the originals and document changes here for traceability. |
    | D10 | Local setup, dependency installation, shell and domain work only in this phase. No commit, push, deployment or publication. Preserve original AI conversations untouched. |
    | D11 | FIX-001 and FIX-003. Report displaced LLPIN hyphens with expected and observed positions. For a diagnosed shift, suppress unreliable fields and warnings. Keep independent errors on aligned rows. |
    | D12 | FIX-002. Report one identifier per line only when complete CIN or LLPIN structures cover the line, whether adjacent or separated by commas, semicolons or whitespace. Keep one original row. |
    | D13 | REF-001–005. Add CT, TS and OD alongside CG, TG and OR. Keep the JK ambiguity warning for all years. Retain existing mappings, including the weaker CG and UT entries. See [evidence R15–R19 and alias review](research.md#jurisdiction-review). |
    
    ## Subsequent approvals
    
    After the D10 engine phase, the owner approved the lavender React interface, sample loading, live nonblank count, separate review indicator, all four filters and responsive results. The [frontend verification](frontend-qa.md) is approved and product features are frozen. Local release preparation is authorized. Commits, pushes and deployment still require explicit authorization.
    
    The checker displays the registration limitation beside results. No backend, telemetry, input persistence, external lookup or runtime AI.
    # CIN & LLPIN Checker
    
    Check Indian company and LLP identifiers in batches, decode supported fields, see each identifier split into labelled segments, and locate errors by source line and character position. The application runs in the browser. It cannot verify issuance, registration or current status with the MCA.
    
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
    
    Open the address printed by Vite, select **Try sample**, then **Check identifiers**. The six lines produce four valid and two invalid results. One valid entry also needs review. The page below the checker explains the CIN and LLPIN formats, what a valid result does and does not prove, and which jurisdiction and company type codes are recognised.
    
    ## Verification
    
    In the application directory, run the following with Chrome or Playwright Chromium available for the browser check.
    
    ```sh
    npm test
    npm run typecheck
    npm run build
    npm run test:browser
    ```
    
    The frontend was rebuilt against FileSure's published design system in December 2026. The reference pages were opened in a real browser and their rendered tokens read directly, so the palette, type scale and spacing are the site's own values. See the [design reference](filesure-cin-checker/docs/design-reference.md) for the capture, the twelve page sections, two deliberate contrast divergences and the full verification log. **The validation engine was not touched**, and its tests pass unmodified.
    
    The latest local run passed 166 domain tests and the full browser regression script at 1440, 1024, 768, 390 and 360 CSS pixels. A sweep from 320 to 1920 found no page-level horizontal scrolling and no overflowing element. Contrast was measured across 73 distinct text styles with none below the WCAG AA threshold. Median time to show the first page for 10,000 CINs was about 71 ms for valid input and 81 to 94 ms for malformed input across two clean runs, modestly slower than the 55.6 ms and 68.1 ms recorded before each row gained a segment strip. The tested production preview made zero action-triggered requests and wrote no browser storage.
    
    These checks do not establish full WCAG compliance, physical phone behaviour or Firefox and Safari compatibility, and automated accessibility scanning has not been repeated since the redesign. See the [application guide](filesure-cin-checker/README.md) for the React and TypeScript architecture, research sources, AI-assisted workflow and limitations.
    ✓ • 138ms

## Activity

    $ Set-Location filesure-cin-checker; Get-Content -Encoding utf8 docs/assessment.md,docs/release-checklist.md,docs/test-plan.md,docs/validation-specification.md,docs/architecture.md,docs/decisions/*.md,package.json; rg --files src tests scripts; git log -4 --oneline; git remote -v
    # CIN checker
    
    Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.
    
    FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.
    
    **Use AI. We expect it.** Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.
    
    There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by **Saturday, 2 January at 11:59 pm India time**.
    
    ## The task: build a CIN checker
    
    Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:
    
    - Valid or not (and if not, exactly what is wrong)
    - Company or LLP
    - Listed or unlisted
    - State
    - Year of incorporation
    - Company type (public, private, one-person company, government company, …)
    
    Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).
    
    
    
    **How we assess the project.** AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:
    
    - How clear and pleasant it is to use, the first time, with no instructions
    - Layout, typography, spacing and colour
    - How it looks and works on a phone as well as on a laptop
    - What it shows when the input is empty, wrong, or very long
    
    ## What to send
    
    1. **Live link to the page.** It must open for anyone, without signing in.
    2. **Code repository.** A public GitHub link, with all your code pushed.
    3. **Your full AI chats.** Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, **and also save each chat as a Markdown file (.md)** in a folder named **ai-chats** in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
    4. **A video where you show us your project,** as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.
    
    **Without the AI chats and the video, the project is not reviewed.**
    
    ## What we look at
    
    - **Does it work?** We’ll paste in tricky numbers.
    - **Is it well designed?** Would a first-time visitor understand it and enjoy it?
    - **How do you prompt?** Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
    - **Do you understand what you built?** Can you explain it simply
    # Release and submission checklist
    
    **30 December 2026 · GO for the local build. Submission is pending.** Product features are frozen. Publication requires explicit authorization. The [assessment](assessment.md) deadline is **Saturday, 2 January 2027 at 11:59 pm IST**.
    
    **Public deployment URL pending.**
    
    ## Latest targeted verification
    
    - [x] Recorded the owner-reported second Claude Code evaluation (conditional GO, provisional 80–84/100), decisions and [current QA evidence](frontend-qa.md#11-targeted-corrections). D-01 remains unconfirmed. The published illustration and statutory definition supply no authoritative CIN-specific exclusion. Listing and type remain independent.
    - [x] Applied D-02, D-04, D-05 and D-07 through D-09. Verified unverified-field labels, Unicode and year explanations, the first-load MCA limitation, character counts, accessible summaries, labelled examples and FAQ help.
    - [x] 166/166 tests passed. Strict TypeScript, production build, Playwright and Git whitespace checks passed. Eight axe scans reported zero violations. Visually inspected desktop and mobile captures. Zero action-triggered requests were observed.
    - [x] The 10,000-row medians were 71.6 ms valid and 83.7 ms malformed. Both workloads passed the two-second target and all 200 pages.
    - [x] Kept duplicate detection and filter persistence out of the existing batch workflow. Export, dark mode and additional navigation remain outside the authorized scope.
    
    The clean installation and 154-test record below describe the earlier baseline.
    
    ## Local release evidence
    
    - [x] Complete local frontend, engine, tests, lockfile, Vite entry point, TypeScript configuration, fonts, licences and icon present. The [application guide](../README.md) covers setup, screenshots, policies and limitations.
    - [x] Preserved the [original assessment](assessment.md), [PRD](PRD.md) and all existing [chat files](../ai-chats/) during the targeted corrections.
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
    
    - [x] [GitHub repository](https://github.com/alma-roxane-pereira/CIN-CHECKER) verified public without authentication. At review, [main at 070d913](https://github.com/alma-roxane-pereira/CIN-CHECKER/commit/070d91360ad3bd1eb31b0540aeb4bb40b54f93eb) contained the engine phase only.
    - [ ] Confirm completeness of the ChatGPT exports in [ai-chats](../ai-chats/). A Markdown file named `CIN Checker Guidance.md` is present.
    - [ ] Confirm coverage of the two Codex session files and include any later sessions. The Claude Code implementation file is empty. The independent evaluation transcript could not be identified in this checkout. Preserve the original unedited export when available.
    - [ ] Match each ChatGPT and any Claude.ai conversation to its share link and Markdown file. The [index](../ai-chats/chat-links.md) contains one ChatGPT link. Its accessibility and coverage remain unverified. Open links signed out and check that each export contains the complete user prompts and replies.
    - [ ] Review original exports for secrets and unrelated private information before making them public. If sensitive material appears, stop and resolve the disclosure issue with the owner. Do not fabricate, summarize or silently edit the transcripts.
    - [ ] Publish the complete reviewed release to GitHub and verify it signed out.
    - [ ] Deploy and test a public production URL. Replace the pending text in both READMEs and this checklist with the actual URL after verification.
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
    git add -- filesure-cin-checker/public filesure-cin-checker/src filesure-cin-checker/tests
    git add -- filesure-cin-checker/ai-chats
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
    2. Select the [Vite preset](https://vercel.com/docs/frameworks/frontend/vite). Set **Root Directory** to `filesure-cin-checker`, the folder containing `package.json`. Under [build settings](https://vercel.com/docs/builds/configure-a-build), use install command `npm ci`, build command `npm run build` and output directory `dist` relative to that folder. Use [Node.js 24.x](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions). No environment variables are needed.
    3. Choose **Deploy**. Check the build log and confirm that the deployment uses the reviewed commit. Copy the assigned production domain from Vercel.
    4. Open that address in a signed-out private window. Verify public access, local fonts, the six-line sample (4 valid, 2 invalid, 1 review), Clear, mobile layout and network activity after page load. Resolve any protection or privacy issue before submission.
    5. Record the verified URL, update the release checklist and publish the documentation update only with authorization. Check the public page again after any automatic redeployment.
    # Test plan and acceptance criteria
    
    Local engine and production browser verification completed 30 December 2026. Public hosting checks remain open. Use synthetic data except for attributed examples.
    
    ## Unit and integration fixtures
    
    Expected status: V = Valid under supported rules, I = Invalid, R = Valid with review warning. Use a fixed current IST year of 2026 for year-sensitive fixtures. These follow the approved policy in [validation-specification.md](validation-specification.md).
    
    | ID | Input | Expected | Assertions |
    |---|---|---|---|
    | C01 | `L17110MH1973PLC019786` | V | Company; listed; Maharashtra; 1973; public limited; reg 019786 |
    | C02 | `U62011KA2020PTC123456` | V | Unlisted private; Karnataka; 2020 |
    | C03 | `U62011KA2020PLC123456` | V | Unlisted public company is not inherently invalid |
    | C04 | `U62011KA2020OPC123456` | V | One Person Company |
    | C05 | `X17110MH1973PLC019786` | I | LISTING_INVALID, position 1 |
    | C06 | `X17A10MH1973PLC01978B` | I | Exactly 3 errors, positions 1, 4, 21 |
    | C07 | `L17110MH1973PLC01978` | I | 20 characters; no speculative shifted fields |
    | C08 | `U62011ZZ2020PTC123456` | I | Unknown jurisdiction; no guessed state |
    | C09 | `U62011KA2020XYZ123456` | I | Unknown type; no guessed class |
    | C10 | `U62011KA2099PTC123456` | I | Future year; syntax passes |
    | C11 | `U62011KA0000PTC123456` | I | YEAR_ZERO |
    | C12 | `U62011KA2026PTC123456` | V | Current year accepted |
    | C13 | `U62011KA2020PTC000000` | R | All-zero registration warning |
    | C14 | `L99999MH1863PLC000002` | V | MCA historical R3; legacy industry and year |
    | C15 | `U00000WB1918PLC001406` | V | MCA historical R3; industry zeros |
    | C16 | `U74999RJ1857PLC000649` | V | MCA historical R3; no arbitrary minimum |
    | C17 | `U22211PN1872PTC000006` | V | MCA historical R3; Maharashtra under approved PN map |
    | C18 | `U60231TZ1978PTC000801` | V | Research R7/R8; Tamil Nadu |
    | C19 | `U62011KA2020FLC123456` | R | Public limited, subtype warning |
    | C20 | `U62011JK2020PTC123456` | R | Historical jurisdiction ambiguity |
    | C21 | `U62011KA2009OPC123456` | V | Do not assume year of incorporation equals date of conversion |
    | C22 | `U62011TG1900PTC000001` | V | Do not reject based on creation date of state |
    | C23 | `U62011KA0001PTC123456` | R | Preserve 0001 and warn under D3 |
    | C24 | `U62011KA20A0PTC123456` | I | Year digits invalid |
    | C25 | `U74999LH2021GOI011282` | V | [R11 Ladakh](https://cdnbbsr.s3waas.gov.in/s395192c98732387165bf8e396c0f2dad2/uploads/2023/09/20230927302296646.pdf) |
    | C26 | `U40109UR2001SGC025867` | V | [R12 Uttarakhand](https://cdnbbsr.s3waas.gov.in/s3cf05968255451bdefe3c5bc64d550517/uploads/2026/02/20260212487974534.pdf) |
    | C27 | `U40101DN2022GOI005707` | V | [R13 merged territory](https://sansad.in/getFile/loksabhaquestions/annex/1711/AU629.pdf?source=pqals) |
    | C28 | `U62011KA1856PTC123456` | R | Last early warning year |
    | C29 | `U62011ZZ2020XYZ123456` | I | Two independent domain errors |
    | C30 | `U62011ZZ2099FLC000000` | I | Domain errors and review warnings coexist |
    | L01 | `AAA-1234` | V | LLP; listing/type not applicable; state/year not encoded |
    | L02 | `AAA-0001` | V | Official historical R4; leading zeros |
    | L03 | `AAA-2020` | V | 2020 is a serial, not year |
    | L04 | `AAA-0000` | R | Zero serial warning |
    | L05 | `ZZZ-9999` | V | Shape valid, issuance unverified |
    | L06 | `AAA1234` | I | Specific missing hyphen error |
    | L07 | `AAA-12345` | I | Incorrect length |
    | L08 | `AA1-1234` | I | Prefix character error |
    | L09 | `AAA-12O4` | I | Serial character error; no automatic repair |
    | L10 | `AAA_1234` | I | Incorrect separator |
    | L11 | `AAA–1234` | I | Unicode en dash rejected |
    | L12 | `AAA-１２３４` | I | Full-width digits rejected |
    | L13 | `АAA-1234` | I | First letter Cyrillic U+0410, not Latin A |
    | U01 | `HELLO` | I | Unknown entity; both expected formats shown |
    | U02 | `12345678` | I | Unknown, not LLP solely by length |
    | U03 | `AAA-1234,BBB-1234` | I | One identifier per line; no comma splitting |
    | U04 | `U62011 KA2020PTC123456` | I | Internal whitespace not silently removed |
    | U05 | `<script>alert(1)</script>` | I | Plain text; no execution |
    
    Additional parameterized checks: all supported jurisdiction/type dictionary entries, all CIN segments with invalid characters, all lengths adjacent to 21/8, Unicode zero-width characters (U+200B), Unicode case-folding characters (e.g. U+017F), unavailable and unresolved fields, year rollover in IST. Never make all tests tautological by deriving expected values from the same mapping under test; include independent literal expected examples.
    
    ## Batch fixtures
    
    ```text
      l17110mh1973plc019786
    
    AAA-2020
    L17110MH1973PLC019786
    ```
    
    Expected: rows for source lines 1, 3, 4; all format-valid; line 4 repeats line 1 and counts as a separate occurrence. Mixed CRLF/LF and standalone CR should not alter line numbering. Additional fixtures: empty/whitespace-only; valid + malformed + valid; multiple repeated identical and case-normalized values; all invalid; unknown codes; 10,000 identifiers. Confirm no row is silently dropped, summary matches counts, and results are cleared on input edit.
    
    Use independent expected literals, including all company types. R11–R13 are historical observations only. Exercise valid and malformed 10,000-row batches separately. Domain timing excludes rendering.
    
    ## UI, security, accessibility and performance
    
    The [production QA report](frontend-qa.md) records 22/22 functional checks, 7/7 responsive and visual checks, eight automated accessibility scans with zero violations and zero action-triggered requests. The [Playwright script](../tests/browser.mjs) covers critical workflows including page boundaries 50/51 and edits from the final page. Public access (E01) still requires deployment. See the [release checklist](release-checklist.md) for the clean rerun and remaining checks.
    
    | ID | Procedure | Pass criterion |
    |---|---|---|
    | E01 | Open live app in private browser | Public, no auth; input, examples, check visible immediately |
    | E02 | Submit empty; then valid; then Clear | One actionable empty error; focus input; results and raw input reset |
    | E03 | Edit after checking | Previous results cleared |
    | E04 | Check mixed paste | Correct line numbers, decoded fields, messages and trust notice |
    | E05 | Test 360 and 1440 CSS px | No page-level horizontal scrolling/clipped controls; mobile stacked layout |
    | E06 | Browser zoom 200%, keyboard only | Check, navigate, clear reachable; focus visible |
    | E07 | Accessibility audit | Labels, headers, text status, live announcement, normal text contrast 4.5:1; record any limitations |
    | E08 | Check 10,000 standard-length lines | First 50 and total in ≤2s on documented laptop/Chrome; 200 pages, last row 10,000; no silent truncation |
    | E09 | Inspect network after app loads | Zero requests caused by Check/Clear; identifiers not logged or in URLs/storage |
    | E10 | Paste HTML/script or huge single line | No execution; bounded diagnostic preview; raw input remains editable |
    | E11 | Change filter while on page 2+ | Reset to page 1; announced count; correct range |
    | E14 | Reload page | No previous identifiers in app storage/history |
    
    Performance procedure: run a production build, record hardware, browser/version, exact fixture size, time from Check event to visible first page and total (not just pure function runtime), repeat at least three times and report measurements. If slower than target, profile validation vs rendering before considering worker or limits. Do not assert the target is met without results.
    
    ## Initial test execution record
    
    This historical record covers the initial shell. The remediation and integrated browser results supersede it for release decisions.
    
    | Check | Actual result | Evidence / command | Status |
    |---|---|---|---|
    | Strict TypeScript and production shell | No type errors, Vite transformed 26 modules | `npm.cmd run typecheck` and `npm.cmd run build` | Passed |
    | Domain and batch | 129 passed, 0 failed in two files | `npm.cmd test` | Passed |
    | Browser QA | TBD | Record viewport and test outputs | Not run |
    | Domain throughput | See below | In-memory Vite library build under Node | Measured |
    | Large batch UI (E08) | Pending interface | Chrome rendering | Not run |
    | Privacy/accessibility | TBD | Network observations and audit | Not run |
    | Public deployment | TBD | URL and private-window check | Not run |
    
    
    ## Local verification details
    
    The first test-first run stopped at a missing processBatch function. The initial implementation passed 110/112 checks. Two failures for a supplementary character plus a malformed serial exposed an overly strict LLP classifier. Added tests for misplaced separators then failed three cases (125/128 passed). After fixing classification and adding the shifted CIN case, all 129 passed.
    
    Windows x64 10.0.26300, Intel Core i7-12700H (20 logical processors), 31.7 GiB RAM, Node 24.9.0, npm 11.6.0, Vitest 4.1.12, TypeScript 5.9.3 and Vite 7.3.8. The React shell intentionally does not import the engine. For the separate domain benchmark, bundle src/domain/processBatch.ts in memory using Vite library mode (ES), import into Node and time only processBatch(input, 2026) with performance.now(). Each fixture repeats the single value 10,000 times with LF separators and no trailing LF. Warm up once per fixture, run five times, check totals outside the timed interval.
    
    | Fixture | Times in ms | Median in ms |
    |---|---|---|
    | L17110MH1973PLC019786 | 60.82, 56.11, 51.81, 48.72, 45.18 | 51.81 |
    | X17A10MH1973PLC01978B | 63.42, 60.23, 53.74, 57.09, 56.62 | 57.09 |
    
    These figures exclude page rendering and cannot establish E08.
    
    ## Targeted remediation
    
    30 December 2026. The original suite passed 129 tests before the changes. Added 28 independently specified cases and replaced the three negative CT, TS and OD expectations with published positive examples. Before changing production code, 20 of 154 tests failed (16 batch and four reference cases). The remaining 134 passed. A later focused test required the word “whitespace” as well as the code point. Both shift cases failed that assertion until the message was clarified.
    
    | Case | Reproduced behaviour | Required regression result |
    |---|---|---|
    | FIX-001 | `AB-10000` yielded serial 0000, two character errors and an incorrect warning. The old check required three letters and four digits after removing hyphens. | One separator error identifying actual position 3 and expected 4. No serial or review warning. Also cover a late hyphen, an intact substituted separator and aligned zero serials. |
    | FIX-002 | `AAA-1234BBB-5678` triggered a length error. The old check required a delimiter and accepted arbitrary trailing text, including `AAA-1234,B`. | One unchanged row and one `ONE_PER_LINE` issue for all four adjacent kind combinations and complete separated forms. Reject partial matches, junk after an 80-character prefix and unrelated strings as evidence of multiple identifiers. |
    | FIX-003 | `U6201KA2020 PTC123456` produced speculative errors at 6, 8 and 12. Only a shortened registration had a shift check. | One alignment error at 12 with U+0020. Also test a tab with FLC and zero registration, no decoded fields or warnings. Aligned `X17A10MH1973PLC01978B` retains errors at 1, 4 and 21. |
    | REF-001–003 | Four published examples failed the dictionary lookup. | CT 2010, TS 2023, TS 1998 and OD 2024 decode using the literal [R15–R18 examples](research.md). Preserve all four years. |
    | REF-004–005 | JK already warned without a date cutoff. | JK 1998 and R19's 2024 CIN both warn. Existing CG, UT, TG, OR and historical examples stay supported. LA and XX remain unresolved with position 7 diagnostics. |
    | Mixed batch | Misaligned zeros inflated the review count. | Mixed CRLF, CR and LF input retains both occurrences of `AB-10000`. Source lines 1, 3, 4, 5, 6, 7 and 8 yield 7 total, 2 valid, 5 invalid and 1 review. |
    
    Additional in-memory check under Node found one `ONE_PER_LINE` issue for 100,000 adjacent `AAA-1234` shapes on one line. Adding trailing junk prevented that diagnosis. Both previews stayed at 80 code points.
    
    Final verification from the project directory on 30 December 2026
    
    | Command | Result |
    |---|---|
    | `npm.cmd test` | 154 passed, 0 failed in two files (559 ms) |
    | `npm.cmd run typecheck` | Passed with no diagnostics |
    | `npm.cmd run build` | TypeScript passed again. Vite 7.3.8 built the existing shell in 743 ms, transforming 26 modules. |
    
    This run preceded frontend integration. The production interface now imports the engine.
    
    ### Before and after domain timing
    
    Same Windows, processor, Node and Vite environment as above. Used the same in-memory library build and 10,000-line fixtures, with one warm-up followed by nine timed runs per fixture on each revision. Checked total, invalid and review counts outside the timed region. Median milliseconds follow.
    
    | Repeated input | Before (070d913) | After | Difference |
    |---|---:|---:|---:|
    | `L17110MH1973PLC019786` | 48.87 | 48.35 | −0.52 |
    | `X17A10MH1973PLC01978B` | 51.91 | 50.85 | −1.06 |
    | `AAA-1234` | 23.03 | 24.05 | +1.02 |
    
    The LLPIN runs ranged from 19.10 to 26.60 ms before and 19.40 to 25.90 ms after. No material regression was observed in these fixtures. The subsequent [browser benchmark](frontend-qa.md) measured 55.6 ms for valid CINs and 68.1 ms for malformed CINs, each the median time to display totals and the first page of a 10,000-line batch.
    # Validation specification
    
    [Approved amendments](approved-amendments.md) govern this contract. [Research](research.md) distinguishes definitions from observed records.
    
    ## Input and classification
    
    Split CRLF, CR and LF. Keep one-based source lines, duplicates, raw text and order. Trim only ASCII space and horizontal tab at both ends. Ignore lines empty after this step. An empty batch has zero counts and the interface prompts for input. Uppercase ASCII a–z only. Never repair internal whitespace, Unicode lookalikes, separators or leading zeros.
    
    Count Unicode code points from one in the normalized candidate, including invisible characters. Show code points for non-ASCII and control characters. Bound previews to 80 code points and report actual length. Never split comma-separated identifiers.
    
    Prefer exact shapes. Diagnose multiple identifiers on one line. Classify near matches using aligned CIN segments or LLP prefix, separator and serial signatures. Length alone is insufficient. For CIN diagnostics use at least three matching aligned segments including a numeric and an alphabetic segment, or a strong listing/industry prefix or state-through-registration suffix. LLP diagnostics use combinations of prefix, separator and serial, including displaced hyphens. A correctly placed hyphen with at least two prefix letters and three serial digits is sufficient for a near match. Unknowns show both expected forms. For shifted boundaries give a length, separator or spacing diagnosis before attempting field decoding. For aligned input report independent problems in position order, with one diagnosis per bad character. Run domain checks only on structurally intact segments.
    
    ### Diagnosing layout before decoding
    
    - FIX-001. For an otherwise recognizable LLPIN with a displaced ASCII hyphen, report its actual position and the expected position 4. This includes an eight-character line with two letters and five digits such as `AB-10000`. Withhold the serial and any serial warning. A substituted separator at position 4 with intact boundaries still permits serial decoding.
    - FIX-002. Emit one structural `ONE_PER_LINE` issue only if two or more complete CIN or LLPIN shapes cover the entire normalized line. They can touch or have comma, semicolon or whitespace separators. Check structure only, including beyond the preview. Return one unknown row with its original text, no decoded fields and no individual verdicts. An incomplete suffix or unrelated text does not establish a second identifier.
    - FIX-003. A 21-character CIN candidate can have a misplaced separator and a shortened field. When the other groups fit, diagnose a four-digit industry with a later separator or a five-digit registration with an earlier separator. Report `CIN_ALIGNMENT` with the offending position and character. Identify whitespace explicitly. Withhold decoded fields and suppress downstream issues. A character substituted within an aligned field still receives its own positional error.
    
    ## Results
    
    - Structural issues cover unknown forms, layout and invalid characters. Domain issues cover unsupported codes and zero/future years. Both invalidate the row. Unsupported codes must explain incomplete historical coverage.
    - Warnings independently trigger review, including on invalid rows. Derive valid and needsReview from issues. Valid plus invalid equals total. Review overlaps both.
    - An absent or undefined field means unavailable because structure or value is unreliable. An unsupported code is unresolved. LLP listing and company type are not applicable. State and year are not encoded for LLP. Retain intact decoded fields. Kind determines entity (CIN company, LLPIN LLP, otherwise unknown).
    - Never imply registration, non-issuance, fraud or present legal status.
    
    ## CIN
    
    Exactly 21 ASCII characters. Use the [supported maps](research.md).
    
    | Positions | Requirement |
    |---|---|
    | 1 | L listed or U unlisted |
    | 2–6 | Five digits including 00000 and 99999 |
    | 7–8 | Two letters, supported jurisdiction. Keep historical DD/DN context and warn for JK at every year, including 2024. |
    | 9–12 | Four digits preserved as text. Reject 0000 and years after the supplied Asia/Kolkata year. Warn for 0001–1856. |
    | 13–15 | Three letters, supported classification. FLC decodes to public limited with a subtype warning. |
    | 16–21 | Six digits, warn on 000000 |
    
    Accept CG and CT for Chhattisgarh, TG and TS for Telangana, OR and OD for Odisha. Preserve the supplied code in the identifier. Never infer the current registered location from JK or reject a code because the year predates a jurisdiction change. [Research R15–R19](research.md#jurisdiction-review) records the evidence and limitations.
    
    No arbitrary hard minimum, checksum, industry catalogue or cross-field restrictions.
    
    ## Domestic LLPIN
    
    Exactly eight characters. Positions 1–3 are ASCII letters, 4 is U+002D and 5–8 are ASCII digits. Give an insertion message for a missing hyphen after the prefix and identify wrong separators. Warn on 0000. No issuance or series check. Never infer a date or jurisdiction from the serial.
    # Local checker architecture
    
    The static application uses React 19, strict TypeScript, Vite and plain CSS. The [approved scope](approved-amendments.md) governs implementation. The [original diagram](architecture.webp) is retained for provenance and includes deferred options.
    
    ## From paste to result
    
    1. [App](../src/App.tsx) keeps the editable text and last submitted batch in React state. The counter skips lines containing only ASCII spaces and tabs. Try sample fills the input. Editing or clearing dismisses the previous results.
    2. On submission, the caller reads [kolkataYear()](../src/utils/date.ts) once and calls [processBatch(text, year)](../src/domain/processBatch.ts). An empty batch returns focus to the input with an alert.
    3. The engine preserves raw lines, duplicates, order and one-based source positions. It normalizes, [classifies](../src/domain/classify.ts) and [validates](../src/domain/validateIdentifier.ts) using [local reference data](../src/domain/reference.ts). The domain has no React, DOM, clock or network dependency.
    4. Each row carries reliable fields and structured issues. `statusOf(row)` derives validity and review independently. The complete batch summary counts each nonblank occurrence once. A warning can overlap an error.
    5. [Results](../src/Results.tsx) filters before slicing up to 50 rows and resets pagination on a filter change. The whole-batch counts and MCA notice stay visible. Keyboard focus moves to the heading after submission and to the updated range after paging.
    6. [ResultsList](../src/ResultsList.tsx) selects a table at 960 CSS pixels and above or labelled cards below. Both render the same data, including state notes and all diagnostics. React renders identifiers as text. Long malformed lines have bounded previews.
    
    ## Operational limits
    
    The main thread processes the full batch in memory. Pagination bounds DOM work. Larger inputs still require more computation and memory. The app does not put identifiers in requests, URLs, analytics, logs or persistent storage. Vite builds static assets including self-hosted fonts. No server, API keys or registry access are needed.
    
    See the [setup and commands](../README.md#test-and-build), [test plan](test-plan.md), [production browser measurements](frontend-qa.md) and [release checklist](release-checklist.md).
    # ADR 001 — Static browser application
    
    Accepted under D7–D10. Use React, strict TypeScript, Vite, plain CSS and local data. Simple page state and 50-row pagination suit a paste-and-check tool. No backend, persistence, runtime AI or registry calls. This keeps inputs local and precludes confirmation of issuance. Defer workers until profiling warrants one. Vitest covers domain logic. Playwright covers critical UI flows. Public hosting requires separate approval.
    # ADR 002 — Deterministic validation
    
    Accepted. A single regex cannot explain multiple independent mistakes. Use pure TypeScript with an injected Kolkata year, immutable reference data, ASCII-only casing, original line numbers and code-point positions. Derive verdict and review state from structured issues. Preserve reliable fields and suppress shifted guesses. This makes historical, Unicode and rollover cases reproducible without React or browser APIs.
    # ADR 003 — Scope of validity
    
    Accepted under [D1–D6](../approved-amendments.md). The binary verdict reflects supported rules. An unsupported well-shaped code is a domain error with a historical coverage caveat. This may reject genuine identifiers beyond the reference set. The original warning-only approach would accept invented codes.
    
    Reject zero and future years. Warn on pre-1857 years, all-zero serials, historical JK ambiguity and disputed FLC subtype. Retain shared meanings and preserve industry codes including 00000 and 99999. Avoid speculative cross-field checks. Warnings can coexist with errors. Neither verdict establishes registry status.
    {
      "name": "filesure-cin-checker",
      "private": true,
      "version": "0.1.0",
      "type": "module",
      "scripts": {
        "dev": "vite",
        "test": "vitest run",
        "test:browser": "node tests/browser.mjs",
        "typecheck": "tsc --noEmit",
        "build": "npm run typecheck && vite build",
        "preview": "vite preview"
      },
      "dependencies": {
        "react": "^19.2.0",
        "react-dom": "^19.2.0"
      },
      "devDependencies": {
        "@types/react": "^19.2.0",
        "@types/react-dom": "^19.2.0",
        "playwright": "^1.56.1",
        "typescript": "~5.9.3",
        "vite": "^7.3.0",
        "vitest": "^4.0.0"
      }
    }
    rg: scripts: The system cannot find the file specified. (os error 2)
    tests\scan.mjs
    tests\cin.test.ts
    tests\browser.mjs
    tests\batch.test.ts
    src\main.tsx
    src\Icon.tsx
    src\utils\date.ts
    src\styles.css
    src\SiteHeader.tsx
    src\SiteFooter.tsx
    src\ResultsList.tsx
    src\Results.tsx
    src\App.tsx
    src\Anatomy.tsx
    src\Content.tsx
    src\domain\validateIdentifier.ts
    src\domain\reference.ts
    src\domain\processBatch.ts
    src\domain\classify.ts
    350478a Trigger Vercel deployment
    a89e0d0 Final
    bf2e2d3 Complete CIN checker
    ca0fa3f Frontend
    origin    https://github.com/alma-roxane-pereira/CIN-CHECKER.git (fetch)
    origin    https://github.com/alma-roxane-pereira/CIN-CHECKER.git (push)
    ✓ • 300ms

## Activity

    $ Set-Location filesure-cin-checker; Get-Content -Encoding utf8 src/App.tsx,src/Results.tsx,src/ResultsList.tsx,src/Anatomy.tsx; rg -n 'zoom|screenshot|writeFile|launch|preview|console|process.env' tests/browser.mjs; git branch -vv; rg -in 'vercel.app|github.io|netlify.app|pages.dev' .. -g '!ai-chats/**' -g '!**/ai-chats/**'; Get-ChildItem -Force -Name
    import { useRef, useState, type ClipboardEvent, type FormEvent } from 'react'
    import { processBatch } from './domain/processBatch'
    import { kolkataYear } from './utils/date'
    import { Icon } from './Icon'
    import { Results } from './Results'
    import { SiteHeader } from './SiteHeader'
    import { SiteFooter } from './SiteFooter'
    import { PreviewCard, WhatYouGet, HowItWorks, Faq, FormatGuide } from './Content'
    
    const sample = [
      'L17110MH1973PLC019786',
      'U74999LH2021GOI011282',
      'AAA-1234',
      'U62011ZZ2020PTC123456',
      'AAA-0000',
      'AB-10000',
    ].join('\n')
    
    const examples = [['CIN', 'L17110MH1973PLC019786'], ['LLPIN', 'AAA-1234']] as const
    
    // Facts about this tool's own reference data, not registry statistics.
    const stats = [
      ['21 + 8', 'Characters in a CIN and an LLPIN'],
      ['43', 'Jurisdiction codes, historical included'],
      ['12', 'Company type codes decoded'],
    ]
    
    // Count lines containing something besides ASCII spaces and tabs.
    // Unicode whitespace remains significant, just as it does in processBatch.
    function countEntries(text: string) {
      return text.match(/[^\r\n \t][^\r\n]*/g)?.length ?? 0
    }
    
    export default function App() {
      const [text, setText] = useState('')
      const [batch, setBatch] = useState<ReturnType<typeof processBatch> | null>(null)
      const [error, setError] = useState('')
      const input = useRef<HTMLTextAreaElement>(null)
      const count = countEntries(text)
    
      function edit(value: string) {
        setText(value)
        setBatch(null)
        setError('')
      }
    
      function replaceInput(value: string) {
        edit(value)
        input.current?.focus()
        input.current?.setSelectionRange(0, 0)
        if (input.current) input.current.scrollTop = 0
      }
    
      function appendExample(value: string) {
        const separator = text && !text.endsWith('\n') ? '\n' : ''
        edit(text + separator + value)
        input.current?.focus()
      }
    
      function pasteBatch(event: ClipboardEvent<HTMLTextAreaElement>) {
        // Chrome can process long multiline insertions one line at a time.
        // Apply large pastes in one edit, preserving the text outside the selection.
        const pasted = event.clipboardData.getData('text/plain')
        if (pasted.length < 4096 || !/[\r\n]/.test(pasted)) return
        event.preventDefault()
        const field = event.currentTarget
        field.setRangeText(pasted, field.selectionStart, field.selectionEnd, 'end')
        // setRangeText does not fire input. Let React track this edit so a later
        // deletion back to the pre-paste value is also recognized as a change.
        field.dispatchEvent(new Event('input', { bubbles: true }))
      }
    
      function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        try {
          const result = processBatch(text, kolkataYear())
          if (result.summary.total > 0) {
            setBatch(result)
            setError('')
            return
          }
          setError('Enter at least one CIN or LLPIN to check.')
        } catch {
          setError("We couldn't process this batch. Please try a smaller batch.")
        }
        setBatch(null)
        input.current?.focus()
      }
    
      return <>
        <SiteHeader />
        <main>
          <section className="intro" aria-labelledby="title">
            <div className="shell hero">
              <div className="hero-copy">
                <header>
                  <span className="eyebrow">
                    <span className="dot" aria-hidden="true" />
                    Free tool <span aria-hidden="true">·</span> No account required
                  </span>
                  <h1 id="title">Check a CIN or LLPIN, <span>free.</span></h1>
                  <p className="lede">
                    Paste a column of Indian company and LLP identifiers. Each one is checked
                    character by character and read out field by field, with the exact position
                    of anything that is wrong.
                  </p>
                </header>
    
                <form onSubmit={submit} autoComplete="off">
                  <div className="form-heading">
                    <div>
                      <label htmlFor="identifiers">Enter identifiers</label>
                      <p id="hint">One CIN or LLPIN per line</p>
                    </div>
                    <button type="button" className="sample" onClick={() => replaceInput(sample)}>
                      <Icon name="sample" /> Try sample
                    </button>
                  </div>
                  <textarea id="identifiers" ref={input} value={text} spellCheck={false} onPaste={pasteBatch}
                    autoCapitalize="off" autoCorrect="off" autoComplete="off"
                    aria-invalid={!!error} aria-describedby={error ? 'hint input-error' : 'hint'}
                    placeholder="Paste identifiers here…" onChange={event => edit(event.target.value)} />
                  {error && <p id="input-error" role="alert"><Icon name="error" />{error}</p>}
                  <div className="actions">
                    <output htmlFor="identifiers" aria-live="off">
                      <Icon name="list" /> {count.toLocaleString('en-IN')} {count === 1 ? 'identifier' : 'identifiers'}
                    </output>
                    <button type="button" className="clear" onClick={() => replaceInput('')}>
                      <Icon name="clear" /> Clear
                    </button>
                    <button type="submit" className="primary">Check identifiers <Icon name="arrow" /></button>
                  </div>
                </form>
    
                <div className="examples">
                  <span>Examples</span>
                  {examples.map(([kind, value]) =>
                    <button type="button" key={value} className="example" onClick={() => appendExample(value)}>
                      {kind} <code>{value}</code>
                    </button>
                  )}
                </div>
                <p className="privacy">
                  <Icon name="shield" /> Checked in your browser. No uploads, storage or logging. No MCA registry verification.
                </p>
              </div>
    
              <PreviewCard />
            </div>
    
            <div className="shell">
              <ul className="stats">
                {stats.map(([figure, label]) =>
                  <li key={label}><strong>{figure}</strong><span>{label}</span></li>
                )}
              </ul>
            </div>
          </section>
    
          {batch && <Results batch={batch} />}
    
          <WhatYouGet />
          <HowItWorks />
          <Faq />
          <FormatGuide />
        </main>
        <SiteFooter />
      </>
    }
    import { useEffect, useMemo, useRef, useState } from 'react'
    import { flushSync } from 'react-dom'
    import { type processBatch, statusOf } from './domain/processBatch'
    import { Icon } from './Icon'
    import { ResultsList } from './ResultsList'
    
    export type Batch = ReturnType<typeof processBatch>
    const pageSize = 50
    const filters = {
      total: 'All',
      valid: 'Valid',
      invalid: 'Invalid',
      needsReview: 'Needs review',
    }
    type Filter = keyof typeof filters
    const number = (value: number) => value.toLocaleString('en-IN')
    
    export function Results({ batch }: { batch: Batch }) {
      const [filter, setFilter] = useState<Filter>('total')
      const [page, setPage] = useState(1)
      const heading = useRef<HTMLHeadingElement>(null)
      const range = useRef<HTMLParagraphElement>(null)
      const { rows, summary } = batch
    
      useEffect(() => {
        setPage(1)
        setFilter('total')
        heading.current?.focus({ preventScroll: true })
        heading.current?.scrollIntoView({ block: 'start' })
      }, [batch])
    
      const matches = useMemo(() => filter === 'total' ? rows : rows.filter(row => {
        const status = statusOf(row)
        return filter === 'invalid' ? !status.valid : status[filter]
      }), [rows, filter])
    
      const pages = Math.ceil(matches.length / pageSize)
      const start = (page - 1) * pageSize
      const visible = matches.slice(start, start + pageSize)
    
      function changeFilter(next: Filter) {
        setFilter(next)
        setPage(1)
      }
    
      function changePage(next: number) {
        // Focus and scroll against the new range, including on a short final page.
        flushSync(() => setPage(next))
        range.current?.focus({ preventScroll: true })
        range.current?.scrollIntoView({ block: 'start' })
      }
    
      return <section className="results" aria-labelledby="results-heading">
        <div className="shell">
        <h2 id="results-heading" tabIndex={-1} ref={heading} aria-describedby="totals">Results</h2>
        <span id="totals" className="sr-only">
          {number(summary.total)} checked, {number(summary.valid)} valid, {number(summary.invalid)} invalid,{' '}
          {number(summary.needsReview)} {summary.needsReview === 1 ? 'needs' : 'need'} review.
        </span>
        <div className="filters" role="group" aria-label="Filter results">
          {(Object.keys(filters) as Filter[]).map(key =>
            <button type="button" key={key} aria-pressed={filter === key} onClick={() => changeFilter(key)}>
              {key !== 'total' && <Icon name={key === 'valid' ? 'check' : key === 'invalid' ? 'error' : 'warning'} />}
              {filters[key]} <strong>{number(summary[key])}</strong>
            </button>
          )}
        </div>
        {summary.needsReview > 0 && <p className="overlap">Needs review can include both valid and invalid identifiers.</p>}
        <div className="trust" role="note">
          <Icon name="info" />
          <div><strong>Format check only</strong>
            <p>This tool validates identifier formats and supported encoded values. It does not confirm issuance, registration or current status with the Ministry of Corporate Affairs (MCA). Historical reference coverage may be incomplete.</p>
          </div>
        </div>
    
        <p className="range" ref={range} tabIndex={-1} role="status" aria-atomic="true">
          {filters[filter]} · {matches.length
            ? 'Showing ' + number(start + 1) + '–' + number(start + visible.length) + ' of ' + number(matches.length)
            : 'No matching identifiers'}
        </p>
        {matches.length ? <ResultsList rows={visible} /> :
          <div className="no-matches">
            <p>No identifiers match this filter.</p>
            <button type="button" onClick={() => {
              changeFilter('total')
              heading.current?.focus()
            }}>Show all results</button>
          </div>}
        {pages > 1 && <nav className="pagination" aria-label="Result pages">
          <button aria-label="First page" disabled={page === 1} onClick={() => changePage(1)}><Icon name="first" /></button>
          <button disabled={page === 1} onClick={() => changePage(page - 1)}>Previous</button>
          <span>Page {page} of {pages}</span>
          <button disabled={page === pages} onClick={() => changePage(page + 1)}>Next</button>
          <button aria-label="Last page" disabled={page === pages} onClick={() => changePage(pages)}><Icon name="last" /></button>
        </nav>}
        </div>
      </section>
    }
    import { useSyncExternalStore } from 'react'
    import { statusOf } from './domain/processBatch'
    import { Anatomy, segmentsFor } from './Anatomy'
    import { Icon } from './Icon'
    import type { Batch } from './Results'
    
    type Row = Batch['rows'][number]
    const entities = { CIN: 'Company', LLPIN: 'LLP', UNKNOWN: 'Unknown' }
    const columns = ['Entity', 'Listing', 'State / Territory', 'Year', 'Company type']
    const narrow = window.matchMedia('(max-width: 959px)')
    function subscribe(change: () => void) {
      narrow.addEventListener('change', change)
      return () => narrow.removeEventListener('change', change)
    }
    
    function Identifier({ row }: { row: Row }) {
      const { industry, registration, serial } = row.fields
      const { valid } = statusOf(row)
      // Bound the raw preview too, including lines padded with thousands of tabs.
      const clipped = row.original.length > 80 && Array.from(row.original.slice(0, 162)).length > 80
      return <>
        <bdi className="identifier" dir="ltr">{valid ? row.normalized : clipped ? row.preview : row.original}</bdi>
        {!valid && clipped && <small>Normalized preview · {row.length} {row.length === 1 ? 'character' : 'characters'}</small>}
        {!valid && <small className="field-source">Readable fields from input only · Unverified</small>}
        {industry && <small>Industry <code>{industry}</code></small>}
        {registration && <small>Registration <code>{registration}</code></small>}
        {serial && <small>Serial <code>{serial}</code></small>}
      </>
    }
    
    function Status({ row }: { row: Row }) {
      const { valid, needsReview } = statusOf(row)
      const structural = row.issues.some(issue => issue.category === 'structural')
      return <div className="badges">
        <span className={valid ? 'success' : 'error'}>
          <Icon name={valid ? 'check' : 'error'} />
          {valid ? 'Valid format' : structural ? 'Invalid format' : 'Invalid under supported rules'}
        </span>
        {needsReview && <span className="warning"><Icon name="warning" /> Needs review</span>}
      </div>
    }
    
    function Issues({ row }: { row: Row }) {
      return <ul className="issues" aria-label={'Issues on line ' + row.lineNumber}>
        {row.issues.map((issue, index) => {
          const warning = issue.category === 'warning'
          return <li className={warning ? 'warning' : 'error'} key={index}>
            <Icon name={warning ? 'warning' : 'error'} />
            <span><strong>{warning ? 'Warning' : 'Error'}</strong> · {issue.message}</span>
          </li>
        })}
      </ul>
    }
    
    function anatomyFor(row: Row) {
      // A length or separator fault shifts every boundary after it, so the slices would
      // label the wrong characters. Show segments only when the boundaries are trustworthy.
      const shifted = row.issues.some(issue =>
        issue.category === 'structural' && (issue.field === 'identifier' || issue.field === 'separator'))
      if (shifted) return null
      const faulty = row.issues.map(issue => issue.position).filter((p): p is number => typeof p === 'number')
      return segmentsFor(row.normalized, row.kind, faulty)
    }
    
    function ResultRow({ row, mobile }: { row: Row, mobile: boolean }) {
      const { fields, lineNumber } = row
      const segments = anatomyFor(row)
      const details = [entities[row.kind], fields.listing, fields.state, fields.year, fields.companyType]
        .map((value, index) => ({
          label: columns[index],
          content: <>{value ?? 'Unavailable'}{index === 2 && fields.stateNote && <small>{fields.stateNote}</small>}</>,
        }))
    
      if (mobile) return <article className="result-card">
        <div className="card-title"><h3>Line {lineNumber}</h3><Status row={row} /></div>
        <Identifier row={row} />
        <dl>{details.map(({ label, content }) =>
          <div key={label}><dt>{label}</dt><dd>{content}</dd></div>
        )}</dl>
        {segments && <Anatomy segments={segments} lineNumber={lineNumber} />}
        {row.issues.length > 0 && <Issues row={row} />}
      </article>
    
      return <tbody>
        <tr>
          <th scope="row">{lineNumber}</th>
          <td><Identifier row={row} /></td>
          <td><Status row={row} /></td>
          {details.map(({ label, content }) => <td key={label}>{content}</td>)}
        </tr>
        {segments && <tr className="anatomy-row"><td colSpan={8}>
          <Anatomy segments={segments} lineNumber={lineNumber} />
        </td></tr>}
        {row.issues.length > 0 && <tr><td colSpan={8}><Issues row={row} /></td></tr>}
      </tbody>
    }
    
    export function ResultsList({ rows }: { rows: Row[] }) {
      const mobile = useSyncExternalStore(subscribe, () => narrow.matches)
      const entries = rows.map(row => <ResultRow key={row.lineNumber} row={row} mobile={mobile} />)
      if (mobile) return <div className="cards">{entries}</div>
      return <div className="table-wrapper">
        <table>
          <caption className="sr-only">Checked identifiers by source line</caption>
          <thead><tr>
            {['Line', 'Identifier', 'Status', ...columns].map(label => <th key={label} scope="col">{label}</th>)}
          </tr></thead>
          {entries}
        </table>
      </div>
    }
    // Presentation only. Segments are sliced from the already-validated text using the
    // same 1-based positions the domain reports, so this adds no parsing rules of its own.
    export interface Segment {
      label: string
      value: string
      from: number
      to: number
      faulty?: boolean
    }
    
    const CIN_PARTS: [string, number, number][] = [
      ['Listing', 1, 1], ['Industry', 2, 6], ['State', 7, 8],
      ['Year', 9, 12], ['Type', 13, 15], ['Number', 16, 21],
    ]
    const LLPIN_PARTS: [string, number, number][] = [
      ['Prefix', 1, 3], ['Separator', 4, 4], ['Serial', 5, 8],
    ]
    
    /** Returns segments only when the text is the exact length the shape requires,
     *  because a shifted boundary would label the wrong characters. */
    export function segmentsFor(text: string, kind: string, faultyPositions: number[] = []): Segment[] | null {
      const parts = kind === 'CIN' && text.length === 21 ? CIN_PARTS
        : kind === 'LLPIN' && text.length === 8 ? LLPIN_PARTS
          : null
      if (!parts) return null
      return parts.map(([label, from, to]) => ({
        label, from, to,
        value: text.slice(from - 1, to),
        faulty: faultyPositions.some(position => position >= from && position <= to),
      }))
    }
    
    export function Anatomy({ segments, lineNumber }: { segments: Segment[], lineNumber: number }) {
      return <ol className="anatomy" aria-label={'Identifier segments on line ' + lineNumber}>
        {segments.map(segment =>
          <li key={segment.label} className={segment.faulty ? 'faulty' : undefined}>
            <span className="seg-label">{segment.label}</span>
            <span className="seg-value">{segment.value}</span>
            <span className="seg-pos">
              {segment.from === segment.to ? segment.from : segment.from + '\u2013' + segment.to}
            </span>
            {segment.faulty && <span className="sr-only">has an error</span>}
          </li>
        )}
      </ol>
    }
    5:import { preview } from 'vite'
    12:const server = await preview({ preview: { host: '127.0.0.1', port: 4173, open: false } })
    16:  browser = await chromium.launch(existsSync(chromium.executablePath()) ? {} : { channel: 'chrome' })
    17:  console.log('Browser', browser.version())
    25:  page.on('console', m => { if (watching) errors.push('Unexpected console message: ' + m.type()) })
    38:  console.log('Initial local requests', staticFiles.join(', '))
    48:  const shot = name => page.screenshot({ path: 'test-results/' + name + '.png', fullPage: true })
    100:  console.log('Initial, focus order, keyboard submit, blank, Unicode and clear passed')
    167:    console.log(width + 'px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed')
    187:  console.log('Overlapping warnings, ordered issues, raw text, historical notes and empty filter passed')
    279:    console.log(width + 'px: release fixtures B–E and invisible suffixes passed')
    328:  console.log('Duplicates, source lines, 50/51, keyboard paging, filter reset and final-page edit passed')
    348:  console.log('Large paste followed by select-all and deletion cleared the submitted value')
    396:    console.log('10,000 ' + name + ' CINs: Check to settled first page in ms', times)
    417:    console.log(name + ': all 200 pages verified in order')
    430:  console.log('Unexpected or post-load requests:', requests)
    438:  console.log('No action requests, console output, page errors, URL changes or browser storage. Reload empty.')
    * main 350478a [origin/main] Trigger Vercel deployment
    ai-chats
    dist
    docs
    node_modules
    public
    src
    test-results
    tests
    .gitignore
    AGENTS.md
    index.html
    package-lock.json
    package.json
    README.md
    tsconfig.json
    ✓ • 310ms

## Activity

    $ Set-Location filesure-cin-checker; npm.cmd test; if ($LASTEXITCODE -eq 0) { npm.cmd run build }; if ($LASTEXITCODE -eq 0) { npm.cmd run test:browser }
    
    > filesure-cin-checker@0.1.0 test
    > vitest run
    
    
     RUN  v4.1.12 C:/Users/Alma/OneDrive/Desktop/CIN-CHECKER/filesure-cin-checker
    
    
     Test Files  2 passed (2)
          Tests  166 passed (166)
       Start at  22:50:51
       Duration  850ms (transform 237ms, setup 0ms, import 371ms, tests 150ms, environment 0ms)
    
    
    > filesure-cin-checker@0.1.0 build
    > npm run typecheck && vite build
    
    
    > filesure-cin-checker@0.1.0 typecheck
    > tsc --noEmit
    
    vite v7.3.8 building client environment for production...
    transforming...
    ✓ 42 modules transformed.
    rendering chunks...
    computing gzip size...
    dist/index.html                   0.92 kB │ gzip:  0.48 kB
    dist/assets/index-Cs1_sJf4.css   20.14 kB │ gzip:  4.77 kB
    dist/assets/index-RmZeTdrv.js   260.83 kB │ gzip: 82.29 kB
    ✓ built in 1.06s
    
    > filesure-cin-checker@0.1.0 test:browser
    > node tests/browser.mjs
    
    Browser 159.0.8154.113
    node:internal/modules/run_main:107
        triggerUncaughtException(
        ^
    
    page.goto: net::ERR_NETWORK_ACCESS_DENIED at http://127.0.0.1:4173/
    Call log:
      - navigating to "http://127.0.0.1:4173/", waiting until "networkidle"
    
        at C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\tests\browser.mjs:36:14 {
      name: 'Error'
    }
    
    Node.js v24.9.0
    ✗ (1) • 12.24s

## Activity

    Opened https://github.com/alma-roxane-pereira/CIN-CHECKER

## Activity

    $ Set-Location filesure-cin-checker; Get-Content -Encoding utf8 docs/research.md; rg -n -i 'zoom|200%|contrast|keyboard|redesign' docs/frontend-qa.md docs/design-reference.md; Get-Content -Encoding utf8 tests/scan.mjs | Select-Object -First 45; git log -2 --format="%h %ad %s" --stat | Select-Object -First 28
    # CIN / LLPIN domain research
    
    Prepared 30 December 2026. This is a research log and reference-data basis, not a comprehensive MCA codebook or registry verification. Sources distinguish observed records, published definitions and local product policies.
    
    ## Evidence register
    
    | ID | Source | Supports | Verification in this preparation |
    |---|---|---|---|
    | R1 | [MCA data documentation](https://www.mcacdm.nic.in/docs/metadata.pdf#page=1) | Six CIN segments, listing indicator, industry, state, year, type, registration number | Extracted text inspected; PDF image unavailable |
    | R2 | [Annual Survey of Industries 2024–25 manual, §3.3.3.1, PDF page 25](https://mahaces.maharashtra.gov.in/files/survey/ASI%20Manual%202024-25.pdf#page=25) | Government ownership code definitions | Text and rendered page inspected |
    | R3 | [MCA list of companies/LLPs registered up to 1980](https://www.mca.gov.in/Ministry/pdf/llpreg_1980.pdf) | Real old years, PN, industry 99999 and 00000 | Extracted rows inspected; PDF image unavailable |
    | R4 | [MCA LLP register for 2009](https://www.mca.gov.in/Ministry/pdf/List%20of%20LLPs-2009.pdf) | AAA-0001 and subsequent LLPINs; date is separate data | Extracted rows inspected; PDF image unavailable |
    | R5 | [CS Pratik K Shah CIN guide](https://learn.cspratik.com/docs/other-resources/state-codes-cin-format/) | Supplementary jurisdiction table, OPC, LLPIN format; conflicting FLC definition | Web page inspected; secondary source |
    | R6 | [RBI report, §VII.42](https://www.rbi.org.in/scripts/PublicationReportDetails.aspx?ID=542) | Historic CIN structure; NIC 2004 context | Extracted web text inspected; uses PUB for public as a description, not proof that PUB is an issued code |
    | R7 | [Tamil Nadu government job portal employer profile](https://www.tnprivatejobs.tn.gov.in/candidate/Home/employer_profile_single/2260120125827242) | U60231TZ1978PTC000801 and Coimbatore | Published profile excerpt inspected; not MCA master data |
    | R8 | [ARC Parcel Service company listing](https://www.indiafilings.com/search/arc-parcel-service-private-limited-cin-U60231TZ1978PTC000801) | Corroborates TZ and Tamil Nadu address | Secondary record excerpt inspected |
    | R9 | [Government ASI 2015–16 manual](https://delhiplanning.delhi.gov.in/sites/default/files/Planning/asi_instruction_manual_2015-16.pdf#page=24) | Original PRD reference | Retained for follow-up; not freshly inspected |
    | R10 | [FIU India reporting manual](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=70) | Reporting conventions and conflicting classifications | Reviewed pp. 70–71 |
    | R11 | [Ladakh SIDCO](https://cdnbbsr.s3waas.gov.in/s395192c98732387165bf8e396c0f2dad2/uploads/2023/09/20230927302296646.pdf) | LH · U74999LH2021GOI011282 | Owner-confirmed example |
    | R12 | [Uttarakhand Power Corporation](https://cdnbbsr.s3waas.gov.in/s3cf05968255451bdefe3c5bc64d550517/uploads/2026/02/20260212487974534.pdf) | UR · U40109UR2001SGC025867 | Owner-confirmed example |
    | R13 | [Lok Sabha annex](https://sansad.in/getFile/loksabhaquestions/annex/1711/AU629.pdf?source=pqals) | DN · U40101DN2022GOI005707 | Owner-confirmed example |
    | R14 | [SEEPZ material, p.107](https://seepz.gov.in/uploads/17891196956aa3cccfa0267_77th%20AUTHORITY%20AGENDA.pdf#page=107) | PN and Pune registered office | Corroborating corporate example |
    | R15 | [CGMSCL About page](https://www.cgmsc.gov.in/AboutCGMSC) and [CGMSCL tender, p. 1](https://cgmsc.gov.in/cgmscl/Upload/Tender%20Document%20CT%20Simulator%20264_compressed202604000001.pdf#page=1) | U85110CT2010SGC022089 · Chhattisgarh Medical Services Corporation | Strong first-party evidence. The About page was readable via its indexed excerpt. The corporation's tender text explicitly gives the CIN. |
    | R16 | [FileSure, Shriyai Wellness Services](https://www.filesure.in/company/shriyai-wellness-services-private-limited/U86100TS2023PTC178306) and [ZaubaCorp](https://www.zaubacorp.com/SHRIYAI-WELLNESS-SERVICES-PRIVATE-LIMITED-U86100TS2023PTC178306) | U86100TS2023PTC178306 · Hyderabad, Telangana | Secondary. FileSure's indexed text shows the CIN and Telangana registrar. Direct page access failed. ZaubaCorp also lists the CIN. |
    | R17 | [FileSure, Nord Anglia Education Infrastructure](https://www.filesure.in/company/nord-anglia-education-infrastructure-private-limited/U74900TS1998PTC174406) and [Tofler](https://www.tofler.in/nord-anglia-education-infrastructure-private-limited/company/U74900TS1998PTC174406) | U74900TS1998PTC174406 · Telangana address and 1998 incorporation | Corroborating secondary profiles. The year alone cannot rule out TS. |
    | R18 | [The Company Check, Sanjali Electricals](https://www.thecompanycheck.com/company/sanjali-electricals-private-limited/U35105OD2024PTC044956) and [IndiaCos](https://indiacos.com/company/sanjali-electricals-private-limited-u35105od2024ptc044956) | U35105OD2024PTC044956 · Bhubaneswar, Odisha | Moderate evidence. Both profiles pair the CIN with Odisha. The Company Check lists Cuttack as registrar and IndiaCos decodes OD as Odisha. No primary certificate located. |
    | R19 | [The Company Check, Lahmad Infra](https://www.thecompanycheck.com/company/lahmad-infra-private-limited/U46593JK2024PTC016378) and [ZaubaCorp, Leh listings](https://www.zaubacorp.com/companies-list/nic-city-DELHI/city-LEH/status-Active/age-B/paidupcapital-C/roc-ROC%20Jammu-company.html) | U46593JK2024PTC016378 · Leh, Ladakh and Jammu registrar | Secondary. Both associate the CIN with Leh. Their territory labels differ. |
    
    R1–R10 record the original research and review. R11–R14 extend the evidence on 30 December 2026. Published examples establish usage only. Government reporting instructions describe their own systems and may disagree. No source here certifies current registration or an exhaustive allowlist.
    
    ## Format evidence
    
    A CIN has 21 characters with positions 1 (L/U), 2–6 (digits), 7–8 (letters), 9–12 (year), 13–15 (letters), and 16–21 (digits). R1 and R6 support the segment interpretation. Domestic LLPINs use three letters, a hyphen and four digits; R4 provides examples, R5 describes the format. LLPIN does not encode state, incorporation year, or listing status. No checksum algorithm was established by the reviewed sources; this is not proof that none exists.
    
    Historical observations (R3, R4):
    
    | Identifier | Why it matters |
    |---|---|
    | `U74999RJ1857PLC000649` | Old incorporation year; no modern minimum-year restriction |
    | `L99999MH1863PLC000002` | 99999 industry is observed; leading zeros matter |
    | `U22211PN1872PTC000006` | PN is an observed jurisdiction code |
    | `U00000WB1918PLC001406` | 00000 industry is observed |
    | `AAA-0001` | Leading-zero LLP serial; first entry in 2009 list |
    
    These are historical observations, not statements about present registration or activity. A synthetic string passing all checks still needs registry lookup to confirm issuance.
    
    R10 describes seven alphanumeric characters for LLPIN. The assessment and R4 show the hyphenated presentation. Requiring the separator is D6 policy.
    
    ## Supported jurisdiction dictionary
    
    Common codes below are derived from R5, a secondary guide, not an authoritative exhaustive MCA allowlist. UT is supported from R5 as a weaker secondary mapping. Additional entries are attributed below.
    
    | Code | Display state/territory |
    |---|---|
    | AN | Andaman and Nicobar Islands |
    | AP | Andhra Pradesh |
    | AR | Arunachal Pradesh |
    | AS | Assam |
    | BR | Bihar |
    | CH | Chandigarh |
    | CG | Chhattisgarh |
    | DL | Delhi |
    | GA | Goa |
    | GJ | Gujarat |
    | HP | Himachal Pradesh |
    | HR | Haryana |
    | JH | Jharkhand |
    | KA | Karnataka |
    | KL | Kerala |
    | LD | Lakshadweep |
    | MH | Maharashtra |
    | ML | Meghalaya |
    | MN | Manipur |
    | MP | Madhya Pradesh |
    | MZ | Mizoram |
    | NL | Nagaland |
    | OR | Odisha (formerly Orissa) |
    | PB | Punjab |
    | PY | Puducherry |
    | RJ | Rajasthan |
    | SK | Sikkim |
    | TG | Telangana |
    | TN | Tamil Nadu |
    | TR | Tripura |
    | UP | Uttar Pradesh |
    | UT | Uttarakhand |
    | WB | West Bengal |
    
    | Code | Display | Evidence / limitation |
    |---|---|---|
    | PN | Maharashtra (Pune jurisdiction) | R3 and R14 |
    | TZ | Tamil Nadu (Coimbatore jurisdiction) | R7, R8 corroborate this mapping |
    | UR | Uttarakhand | R12 |
    | LH | Ladakh | R11 |
    | DD | Dadra and Nagar Haveli and Daman and Diu (historical Daman and Diu code) | R5 historical territory, modern display per D2 |
    | DN | Dadra and Nagar Haveli and Daman and Diu (historical Dadra and Nagar Haveli code) | R5 historical territory and R13 post-merger example |
    | JK | Jammu and Kashmir | R5 and R19. Warn about possible Ladakh ambiguity for every year. |
    | CT | Chhattisgarh | R15 |
    | TS | Telangana | R16 and R17 |
    | OD | Odisha | R18 |
    
    ## Jurisdiction review
    
    The 30 December 2026 remediation adds CT, TS and OD under D13. R15 is the corporation's own publication. R16–R19 are directory evidence that may share upstream data. No MCA certificate was independently verified. These observations support local decoding only.
    
    R5's CIN-specific table explicitly lists CG for Chhattisgarh and UT for Uttarakhand. Retain them as weaker secondary mappings. This review found no primary example for either. R15 and R12 support CT and UR respectively without establishing that alternatives are invalid. R5 also lists TG and OR. Keep PN, TZ, LH, DD and DN with their existing evidence and historical notes. No new mappings follow from generic postal or state abbreviations. LA remains unsupported.
    
    R19 shows why a cutoff based on incorporation year would be unreliable even for a 2024 CIN. Keep the JK label as the code's conventional meaning and warn at every year. Never deduce an exact current registered location from JK or automatically translate it to LH.
    
    ## Supported company type dictionary
    
    Use stable plain-language labels. R2 provides most meanings; R5 corroborates OPC and nonprofit wording. Avoid claiming a precise legal subtype or current ownership solely from the encoded category.
    
    | Code | Display | Evidence |
    |---|---|---|
    | PLC | Public limited company | R2 |
    | PTC | Private limited company | R2 |
    | OPC | One Person Company | R5; R1 recognizes OPC company class |
    | GOI | Central government company | R2 |
    | SGC | State government company | R2 |
    | NPL | Not-for-profit company | R2 historical Section 25; R5 nonprofit/Section 8 |
    | FTC | Foreign-linked private limited company incorporated in India | R2 |
    | GAP | Public association company | R2 and R10 differ on expansion |
    | GAT | Private association company | R2 and R10 differ on expansion |
    | ULL | Public unlimited-liability company | R2 |
    | ULT | Private unlimited-liability company | R2 |
    | FLC | Public limited company, subtype requires verification | R2 describes foreign linkage and R10 financial leasing. Both support public limited. |
    
    ## Interpretation and limits
    
    [Approved rules](approved-amendments.md) determine severity. Unsupported codes fail local checks even though historical coverage may be incomplete. R3 supports 1857 as an observation only. Earlier years and zero serials trigger warnings by policy. A blanket ban on old years, industry codes, conversions or listing/type combinations lacks support here. New dictionary entries need source evidence and an independent fixture. Never infer present ownership or legal status from the classification.
    
    The three diagnostic corrections rely on the segment shapes above and the reproduced cases in the [test plan](test-plan.md#targeted-remediation). Displaced hyphens, complete concatenated shapes and shifted CIN fields are local input diagnostics. They establish no additional registry rules.
    docs/design-reference.md:1:# Visual reference research and redesign rationale
    docs/design-reference.md:3:**30 December 2026 · frontend redesign of the CIN & LLPIN Checker**
    docs/design-reference.md:59:This redesign uses 1024 / 880 / 768 / 640 / 430 / 359, plus the pre-existing 960px
    docs/design-reference.md:116:| Button fills use `#864d94`, not `#a860b9` | White on `#a860b9` measures **4.17:1** — below AA for 14px text. `#864d94` is FileSure's own `--brand-hover` and reaches ~6:1, so contrast is met without leaving the palette. `#a860b9` is retained for accents, icons and the heading. |
    docs/design-reference.md:137:| Contrast | Playwright, alpha-composited | **0 failures** across 73 distinct text styles |
    docs/design-reference.md:138:| Keyboard | Playwright | Focus order correct; dropdown Escape restores focus; accordion toggles `aria-expanded` |
    docs/design-reference.md:140:| Engine parity | Playwright, 11 cases | Verdicts and messages identical to the pre-redesign baseline |
    docs/design-reference.md:149:6. Seven contrast failures. All fixed; re-measured at zero.
    docs/design-reference.md:166:- Contrast was measured programmatically with alpha compositing, not with a certified
    docs/frontend-qa.md:11:**Evidence** · [Desktop](qa/desktop.png) · [Mobile](qa/mobile.png) · [Detailed diagnostics](qa/invalid-result.png) · [200% zoom](qa/zoom-viewport.png) · [Regression script](../tests/browser.mjs)
    docs/frontend-qa.md:33:**Environment** · 30 December 2026 IST, Windows x64 10.0.26300, Intel Core i7-12700H (20 logical processors), 31.7 GiB RAM, Node 24.9.0, npm 11.6.0, Vitest 4.1.12, TypeScript 5.9.3, Vite 7.3.8, Playwright 1.56.1. The main browser was headless desktop Chrome 159.0.8154.113. Zoom used headless Chromium 151.0.7922.34 with its own disposable profile.
    docs/frontend-qa.md:50:The zoom, axe and rendered contrast checks were supplemental local probes, separate from the browser script. No scanner or zoom extension ships in the application. The [retained scan probe](../tests/scan.mjs) runs with `node tests/scan.mjs` from the application directory after building and preparing the isolated axe-core folder described below. It requires Chrome and the locked Playwright version's internal PNG utility. Inspect the printed violations and contrast results directly. The script reports findings without failing the process for each violation.
    docs/frontend-qa.md:169:| VIS-06 | 200% browser zoom | Pass. A local Chromium test extension used the tabs zoom API and read back 2.0. CSS viewport changed from 1418 × 846 to 709 × 423, device pixel ratio from 1 to 2. Check, filters, Next, Last and Clear worked. [Final page viewport](qa/zoom-viewport.png) shows record 51. |
    docs/frontend-qa.md:180:| A11Y-05 | Pass on sampled states after F-03 | Measured text contrast and keyboard outlines as described below. The badges have text, icons and colour. |
    docs/frontend-qa.md:181:| A11Y-06 | Pass in browser emulation | Minimum observed sample button height 44 CSS px at 360 and 1440. Native 200% browser zoom reflowed to cards. No physical touchscreen test. |
    docs/frontend-qa.md:182:| A11Y-07 | Pass after F-04, manual follow-up recorded | axe-core 4.11.1 reported zero violations across eight final scans. Its incomplete colour-contrast checks were followed up with rendered measurements. |
    docs/frontend-qa.md:186:For fixture A at all five widths, compared computed text foregrounds to background pixels within the text bounds on a separate full-page capture with text fill temporarily transparent. The minimum sampled ratio was 4.755:1 for normal text and 3.647:1 for large text. White on the primary action measured 6.00:1. The textarea keyboard outline now uses the same dark lavender against white. This sampled check and the automated scan do not establish full WCAG conformance.
    docs/frontend-qa.md:233:| F-02 Medium · stale range at keyboard focus | Check 51 copies of `AAA-1234`, Tab to Next and press Enter. Expected 51–51 of 51 at focus. The focus event read 1–50 of 51 before the text changed. | Page state had not committed when focus moved. Commit the page change with `flushSync` before focusing and scrolling. Chrome and Chromium focus listeners now read 51–51 of 51, including at 200% zoom. |
    docs/frontend-qa.md:234:| F-03 Medium · weak textarea focus | Tab to the textarea or submit empty and inspect focus. The 3px pale outline was approximately 1.13:1 on white. The invalid border stayed red in both states. Expected a clearly distinct keyboard indicator. | A textarea focus override masked the general indicator. Removing it restores the shared 2px dark lavender outline at 6.00:1 with the error border intact. Computed colour and keyboard focus checks passed. |
    docs/frontend-qa.md:274:| Supporting text | Examples identify CIN and LLPIN. Keyboard-accessible FAQ answers explain the four missing-field labels, structural and supported-rule failures, and independent review warnings. |
    docs/frontend-qa.md:283:- `npm.cmd run test:browser` passed at 1440, 1024, 768, 390 and 360 CSS pixels. Coverage included the six-line summary (4 valid, 2 invalid, 1 review), source order, duplicates, whitespace, paste and deletion, historical codes, diagnostics, empty states, filtering, stale edits, keyboard focus and pagination. Both result layouts passed the new FAQ, label and Unicode checks. The browser reported zero action-triggered requests, URL changes, console output, page errors or stored inputs.
    docs/frontend-qa.md:285:- `node tests/scan.mjs` reported zero axe violations in eight scans. Contrast required follow-up. Sampled minima across five widths were 4.618:1 for normal text and 3.417:1 for large text. The new field label rendered in #545454 on white. Chrome exposed the correct results heading description at 1440 and 360px. Screen-reader speech, physical devices and other browser engines remain unverified.
    import {chromium} from 'playwright'
    import { preview } from 'vite'
    import bundle from '../node_modules/playwright-core/lib/utilsBundle.js'
    const lum = ([r,g,b]) => [r,g,b].reduce((sum,byte,i) => {
      const x = byte/255
      return sum+[0.2126,0.7152,0.0722][i]*(x<=.04045? x/12.92 : ((x+.055)/1.055)**2.4)
    },0)
    async function contrast(p) {
      await p.mouse.move(0,0)
      await p.evaluate(async()=>{ await document.fonts.ready; window.scrollTo(0,0); await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))) })
      const rects=await p.evaluate(()=>{
        const items=[]
        const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
        let node
        while(node=walk.nextNode()){
          const el=node.parentElement
          if(!node.textContent.trim() || el.closest('.sr-only,script,style,textarea'))continue
          const range=new Range()
          range.selectNodeContents(node)
          const style=getComputedStyle(el)
          for(const {x,y,width,height} of range.getClientRects()){
            if(width>0 && height>0)items.push({x:x+scrollX,y:y+scrollY,width,height,large:parseFloat(style.fontSize)>=24,
               color:style.color.match(/\d+/g).map(Number),label:el.tagName+'.'+el.className})
          }
        }
        return items
      })
      const {width,data}=bundle.PNG.sync.read(await p.screenshot({fullPage:true,style:'*{-webkit-text-fill-color:transparent!important}'}))
      for(const r of rects){
        const fg=lum(r.color)
        r.ratio=22
        for(let x=Math.ceil(r.x);x<Math.floor(r.x+r.width);x++)for(let y=Math.ceil(r.y);y<Math.floor(r.y+r.height);y++){
          const pos=4*(x+width*y)
          const bg=lum(data.subarray(pos,pos+3))
          r.ratio=Math.min(r.ratio,(Math.max(fg,bg)+.05)/(Math.min(fg,bg)+.05))
        }
      }
      for(const large of [false,true]) {
        const sorted=rects.filter(r=>r.large===large).sort((a,b)=>a.ratio-b.ratio)
        console.log(large?'large':'normal',sorted.length,sorted[0].label,sorted[0].ratio.toFixed(3),'below',sorted.filter(r=>r.ratio<(large?3:4.5)).length)
        console.log(sorted.filter(r=>r.ratio<(large?3:4.5)).map(r=>[r.label,r.ratio.toFixed(2)]).slice(0,6))
      }
    }
    const server=await preview({preview:{host:'127.0.0.1',port:4187}})
    const b=await chromium.launch({channel:'chrome'})
    350478a Wed Dec 30 22:15:36 2026 +0530 Trigger Vercel deployment
    a89e0d0 Wed Dec 30 22:00:42 2026 +0530 Final
    
     README.md                                          |  10 +--
     filesure-cin-checker/README.md                     |  84 +++++++++++++++------
     filesure-cin-checker/docs/design-reference.md      |   8 +-
     filesure-cin-checker/docs/qa/check-form-1440.png   | Bin 93418 -> 220291 bytes
     filesure-cin-checker/docs/qa/check-form-360.png    | Bin 84708 -> 103855 bytes
     .../docs/qa/check-results-1440.png                 | Bin 144909 -> 240649 bytes
     filesure-cin-checker/docs/qa/check-results-360.png | Bin 166982 -> 326822 bytes
     filesure-cin-checker/docs/qa/desktop.png           | Bin 407993 -> 240649 bytes
     filesure-cin-checker/docs/qa/diagnostics-360.png   | Bin 296574 -> 331721 bytes
     filesure-cin-checker/docs/qa/empty-1440.png        | Bin 256907 -> 220291 bytes
     filesure-cin-checker/docs/qa/empty-360.png         | Bin 71609 -> 103855 bytes
     filesure-cin-checker/docs/qa/invalid-result.png    | Bin 457331 -> 236579 bytes
     filesure-cin-checker/docs/qa/mobile.png            | Bin 248044 -> 354576 bytes
     filesure-cin-checker/docs/qa/results-1024.png      | Bin 317431 -> 191315 bytes
     filesure-cin-checker/docs/qa/results-390.png       | Bin 260356 -> 354576 bytes
     filesure-cin-checker/docs/qa/results-768.png       | Bin 324774 -> 184694 bytes
     filesure-cin-checker/docs/qa/zoom-viewport.png     | Bin 60890 -> 160527 bytes
     17 files changed, 71 insertions(+), 31 deletions(-)
    ✓ • 366ms

## Activity

    $ Set-Location filesure-cin-checker; Invoke-RestMethod -Uri 'https://api.github.com/repos/alma-roxane-pereira/CIN-CHECKER/deployments' -TimeoutSec 10 | ForEach-Object { $_ | Select-Object -First 3 sha,environment,statuses_url }
    Invoke-RestMethod : Unable to connect to the remote server
    At line:2 char:36
    + ... in-checker; Invoke-RestMethod -Uri 'https://api.github.com/repos/alma ...
    +                 ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
        + CategoryInfo          : InvalidOperation: (System.Net.HttpWebRequest:HttpWebRequest) [Invoke-RestMethod], WebExc
       eption
        + FullyQualifiedErrorId : WebCmdletWebResponseException,Microsoft.PowerShell.Commands.InvokeRestMethodCommand
    
    ✗ (1) • 526ms

## Activity

    $ Set-Location filesure-cin-checker; Invoke-RestMethod -Uri 'https://api.github.com/repos/alma-roxane-pereira/CIN-CHECKER/deployments' -TimeoutSec 10 | ForEach-Object { $_ | Select-Object -First 3 sha,environment,statuses_url }
    ✓ • 780ms

## Assistant

All 166 unit tests passed, and the production build succeeded. I found an approved change to how unknown codes are handled. I’m checking the live site separately because the README still says the demo is pending, while the latest commit mentions a Vercel deployment.

## Activity

    $ Set-Location filesure-cin-checker; Get-Content -Encoding utf8 tests/scan.mjs | Select-Object -Skip 45; Get-Content -Encoding utf8 src/domain/validateIdentifier.ts; git status --short; rg -n 'zoom|200%|axe' README.md docs/design-reference.md
    try{
     const p=await b.newPage()
     await p.goto(server.resolvedUrls.local[0],{waitUntil:'networkidle'})
     await p.addScriptTag({path:'test-results/qa-tools/node_modules/axe-core/axe.min.js'})
     async function scan(state) {
       const result=await p.evaluate(async()=>{
         const r=await axe.run()
         return {axe:axe.version,pass:r.passes.length,review:r.incomplete.map(t=>t.id),violations:r.violations.map(x=>[x.id,x.nodes.length,x.nodes[0].target,x.nodes[0].failureSummary])}
       })
       console.log(state,JSON.stringify(result))
     }
     for (const width of [1440,360]){
       await p.setViewportSize({width,height:900})
       await p.click('.clear')
       await scan(width+' empty')
       await p.click('.primary')
       await scan(width+' error')
       await p.click('.sample')
       await p.click('.primary')
       await scan(width+' sample')
       await contrast(p)
       console.log('min control height',await p.evaluate(()=>Math.min(...[...document.querySelectorAll('button')].map(b=>b.getBoundingClientRect().height))))
       if(width===1440){
         console.log('rendered fg/bg',await p.evaluate(()=>['.primary','h1 span','.success','.error','.warning','#hint','textarea','.filters [aria-pressed=true]'].map(s=>{
           const el=document.querySelector(s);const style=getComputedStyle(el)
           return [s,style.fontSize,style.color,style.backgroundColor]
         })))
         const session=await p.context().newCDPSession(p)
         const {nodes}=await session.send('Accessibility.getFullAXTree')
         console.log('AX',nodes.filter(n=>n.name?.value==='Results'||n.name?.value==='Enter identifiers'||n.role.value==='table'||n.role.value==='status').map(n=>[n.role.value,n.name.value,n.description?.value,n.properties?.find(v=>v.name==='live')?.value.value]))
       }
       await p.fill('textarea','AAA-0000')
       await p.click('.primary')
       await p.click('.filters button:nth-child(3)')
       await scan(width+' no matches')
     }
     for(const width of [390,768,1024]) {
       await p.setViewportSize({width,height:900})
       await p.click('.sample')
       await p.click('.primary')
       console.log('contrast',width)
       await contrast(p)
     }
    }finally{await b.close();await server.close()}
    import { classify, displacedHyphen, type Kind } from './classify'
    import { companyTypes, jurisdictions, stateNotes } from './reference'
    
    interface Issue {
      category: 'structural' | 'domain' | 'warning'
      code: string
      field: keyof Fields | 'identifier' | 'prefix' | 'separator'
      position?: number
      message: string
    }
    
    // Missing fields are unreliable. Explicit labels distinguish other unavailable values.
    interface Fields {
      listing?: string
      industry?: string
      state?: string
      stateNote?: string
      year?: string
      companyType?: string
      registration?: string
      serial?: string
    }
    
    export interface Result {
      kind: Kind
      fields: Fields
      issues: Issue[]
    }
    
    const characterNames: Record<string, string> = {
      '\u00A0': 'non-breaking space',
      '\u202F': 'narrow non-breaking space',
      '\u200B': 'zero-width space',
      '\uFEFF': 'byte order mark (BOM)',
      '\u2010': 'Unicode hyphen',
      '\u2011': 'non-breaking hyphen',
      '\u2012': 'figure dash',
      '\u2013': 'en dash',
      '\u2014': 'em dash',
      '\u2015': 'horizontal bar',
      '\u2212': 'minus sign',
      '\uFF0D': 'full-width hyphen',
    }
    
    function observed(char: string) {
      if (/^[!-~]$/.test(char)) return '“' + char + '”'
      const point = 'U+' + char.codePointAt(0)!.toString(16).toUpperCase().padStart(4, '0')
      const name = characterNames[char] ?? (/^[０-９]$/.test(char) ? 'full-width digit ' + char
        : /\p{Dash}/u.test(char) ? 'Unicode dash' : undefined)
      return name ? name + ' (' + point + ')' : point
    }
    
    function receivedLength(length: number) {
      return 'Received ' + length + (length === 1 ? ' character.' : ' characters.')
    }
    
    // Require complete shapes across the whole line, including beyond the preview.
    const shape = /(?:[A-Z]{3}-\d{4}|[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6})/.source
    const multipleIdentifiers = new RegExp('^' + shape + '(?:[,;\\s]*' + shape + ')+$')
    
    export function validateIdentifier(chars: readonly string[], length: number, year: number, fullText?: string): Result {
      const text = chars.join('')
      const issues: Issue[] = []
      const fields: Fields = {}
      const issue = (category: Issue['category'], code: string, field: Issue['field'],
        message: string, position?: number) => {
        issues.push({ category, code, field, position, message })
      }
    
      if (length >= 16 && multipleIdentifiers.test(fullText ?? text)) {
        issue('structural', 'ONE_PER_LINE', 'identifier', 'Enter one identifier per line.')
        return {kind: 'UNKNOWN', fields, issues}
      }
      const kind = classify(chars)
      const result = {kind, fields, issues}
      const expected = kind === 'CIN' ? 21 : 8
      if (kind === 'LLPIN') {
        fields.listing = fields.companyType = 'Not applicable'
        fields.state = fields.year = 'Not encoded'
      }
    
      // Do not parse positional fields when a delimiter or a length error shifts them.
      if (kind === 'LLPIN' && /^[A-Z]{3}[0-9]{4}$/.test(text)) {
        issue('structural', 'LLPIN_MISSING_HYPHEN', 'separator',
          'Insert an ASCII hyphen (-) at position 4, after the three letters.', 4)
        return result
      }
      if (kind === 'LLPIN' && displacedHyphen(text)) {
        const actual = chars.findIndex((c, index) => c === '-' && index !== 3) + 1
        issue('structural', 'LLPIN_SEPARATOR', 'separator',
          'Use exactly one ASCII hyphen (-) at position 4. Found a misplaced hyphen at position ' +
          actual + '. ' + receivedLength(length), actual)
        return result
      }
      if (kind === 'UNKNOWN' || length !== expected) {
        const bad = chars.findIndex(c => !/^[!-~]$/.test(c))
        const unexpected = chars[bad]
        const extra = unexpected ? ' Unexpected ' + observed(unexpected) + ' at position ' + (bad + 1) + '.' : ''
        const hint = unexpected && /[\u00A0\u202F\u200B\uFEFF]/.test(unexpected)
          ? ' Remove the hidden character and check again.' : ''
        const format = kind === 'UNKNOWN' ? 'a 21-character CIN or an LLPIN such as AAA-1234'
          : (kind === 'LLPIN' ? 'an 8-character LLPIN' : 'a 21-character CIN')
        issue('structural', kind === 'UNKNOWN' ? 'UNKNOWN_FORMAT' : kind + '_LENGTH', 'identifier',
          'Expected ' + format + '. ' + receivedLength(length) + extra + hint, bad < 0 ? undefined : bad + 1)
        return result
      }
    
      // A separator outside a shortened numeric field can leave the total at 21.
      // Use the surrounding shape only for diagnosis, never for decoding.
      if (kind === 'CIN') {
        const gap = chars.findIndex(c => !/[A-Z0-9]/.test(c))
        if (gap >= 0) {
          const surrounding = chars.slice(0, gap).join('') + chars.slice(gap + 1).join('')
          const shortRegistration = gap < 15 && /^[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{5}$/.test(surrounding)
          const shortIndustry = gap >= 6 && /^[LU]\d{4}[A-Z]{2}\d{4}[A-Z]{3}\d{6}$/.test(surrounding)
          if (shortRegistration || shortIndustry) {
            const field = shortIndustry ? 'five-digit industry code' : 'six-digit registration number'
            const separator = chars[gap]!
            const description = /\s/.test(separator) ? 'whitespace ' + observed(separator) : observed(separator)
            issue('structural', 'CIN_ALIGNMENT', 'identifier',
              'Unexpected ' + description + ' at position ' + (gap + 1) +
              '. Check the field alignment and ' + field + '.', gap + 1)
            return result
          }
        }
      }
    
      // 1-based inclusive positions, traversed in the same order as the identifier.
      function segment(start: number, end: number, pattern: RegExp, field: Issue['field'],
        code: string, expectedChar: string) {
        const value = chars.slice(start - 1, end)
        let ok = true
        value.forEach((char, offset) => {
          if (pattern.test(char)) return
          ok = false
          const position = start + offset
          issue('structural', code, field, 'Position ' + position + ' (' + field +
            ') expected ' + expectedChar + ', received ' + observed(char) + '.', position)
        })
        return ok ? value.join('') : undefined
      }
    
      const letter = /[A-Z]/
      const digit = /[0-9]/
      if (kind === 'LLPIN') {
        segment(1, 3, letter, 'prefix', 'LLPIN_PREFIX', 'A–Z')
        segment(4, 4, /-/, 'separator', 'LLPIN_SEPARATOR', 'an ASCII hyphen (-)')
        fields.serial = segment(5, 8, digit, 'serial', 'LLPIN_SERIAL', '0–9')
        if (fields.serial === '0000') {
          issue('warning', 'LLPIN_SERIAL_ZERO', 'serial', 'Verify the all-zero LLPIN serial with MCA.', 5)
        }
        return result
      }
    
      function lookup(field: 'state' | 'companyType', code: string, position: number,
        dictionary: Readonly<Partial<Record<string, string>>>) {
        const value = dictionary[code]
        if (value) return value
        const state = field === 'state'
        issue('domain', state ? 'JURISDICTION_UNKNOWN' : 'TYPE_UNKNOWN', field,
          'Unsupported ' + (state ? 'jurisdiction' : 'company type') + ' code ' + code +
          ' at position ' + position + '. Invalid under supported rules. Historical coverage may be incomplete. Verify with MCA.', position)
        return 'Unresolved'
      }
    
      const listing = segment(1, 1, /[LU]/, 'listing', 'LISTING_INVALID', 'L or U')
      if (listing) fields.listing = listing === 'L' ? 'Listed' : 'Unlisted'
      fields.industry = segment(2, 6, digit, 'industry', 'INDUSTRY_DIGITS', '0–9')
      const state = segment(7, 8, letter, 'state', 'JURISDICTION_LETTERS', 'A–Z')
      if (state) {
        fields.state = lookup('state', state, 7, jurisdictions)
        fields.stateNote = stateNotes[state]
        if (state === 'JK') {
          issue('warning', 'JURISDICTION_AMBIGUOUS', 'state',
            'JK can also appear for Ladakh. Verify the current registered location with MCA.', 7)
        }
      }
    
      const encodedYear = segment(9, 12, digit, 'year', 'YEAR_DIGITS', '0–9')
      if (encodedYear === '0000') {
        issue('domain', 'YEAR_ZERO', 'year', 'Incorporation year 0000 is invalid.', 9)
      } else if (encodedYear && Number(encodedYear) > year) {
        issue('domain', 'YEAR_FUTURE', 'year', 'Year ' + encodedYear + ' exceeds the current Indian year ' + year + '.', 9)
      } else if (encodedYear) {
        fields.year = encodedYear
        if (Number(encodedYear) < 1857) {
          issue('warning', 'YEAR_EARLY', 'year',
            'Incorporation year ' + encodedYear + ' is unusually early. Check the year against MCA records.', 9)
        }
      }
    
      const type = segment(13, 15, letter, 'companyType', 'TYPE_LETTERS', 'A–Z')
      if (type) {
        fields.companyType = lookup('companyType', type, 13, companyTypes)
        if (type === 'FLC') {
          issue('warning', 'TYPE_AMBIGUOUS', 'companyType',
            'Published FLC meanings differ. Verify the public limited subtype with MCA.', 13)
        }
      }
      fields.registration = segment(16, 21, digit, 'registration', 'REGISTRATION_DIGITS', '0–9')
      if (fields.registration === '000000') {
        issue('warning', 'REGISTRATION_ZERO', 'registration', 'Verify the all-zero registration number with MCA.', 16)
      }
      return result
    }
    warning: unable to access 'C:\Users\Alma/.config/git/ignore': Permission denied
    warning: unable to access 'C:\Users\Alma/.config/git/ignore': Permission denied
     M "ai-chats/CIN Checker Guidance.md"
    ?? "ai-chats/Build FileSure Replica.md"
    README.md:47:[Empty input](docs/qa/empty-1440.png) · [Detailed errors](docs/qa/invalid-result.png) · [Tablet](docs/qa/results-768.png) · [Mobile cards](docs/qa/mobile.png) · [360px diagnostics](docs/qa/diagnostics-360.png) · [200% zoom](docs/qa/zoom-viewport.png)
    README.md:127:Earlier medians of 55.6 ms and 68.1 ms were recorded before the segment strip was added to each rendered row. Rendering each row's segments costs a modest amount; the figures above supersede them. The eight axe-core scans reported in the [QA report](docs/frontend-qa.md) covered the previous interface and **have not been re-run against the redesign**, because the scanner needs a separate dependency install. The contrast, keyboard and semantics rows above were measured directly instead.
    README.md:129:The [QA report](docs/frontend-qa.md) includes fixtures, corrections, screenshots and supplemental accessibility and zoom checks. Those supplemental probes are separate from the browser regression script. See the [test plan](docs/test-plan.md) for domain-only benchmarks, the [design reference](docs/design-reference.md) for the redesign verification log and the [release checklist](docs/release-checklist.md) for the clean rerun.
    README.md:144:The redesign repeated that pattern. Six regressions were found by running the build rather than reading it: header overflow at 390 pixels, a wrapping navigation label, overflow at 320–360 after that fix, segments mislabelled when a hyphen is displaced, a lookalike hyphen glyph shown in place of the real character, and seven contrast failures. Each was fixed and re-measured. One browser-test assertion was deliberately extended rather than relaxed, because adding navigation necessarily places header controls ahead of the form in the focus order; the [design reference](docs/design-reference.md) records that change and the reasoning.
    ✓ • 309ms

## Activity

    $ Set-Location filesure-cin-checker; npm.cmd run test:browser
    
    > filesure-cin-checker@0.1.0 test:browser
    > node tests/browser.mjs
    
    Browser 159.0.8154.113
    Initial local requests /, fonts/geist.woff2, fonts/geist-mono.woff2, assets/index-RmZeTdrv.js, assets/index-Cs1_sJf4.css, checker.svg
    Initial, focus order, keyboard submit, blank, Unicode and clear passed
    1440px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    1024px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    768px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    390px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    360px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    Overlapping warnings, ordered issues, raw text, historical notes and empty filter passed
    360px: release fixtures B–E and invisible suffixes passed
    1440px: release fixtures B–E and invisible suffixes passed
    Duplicates, source lines, 50/51, keyboard paging, filter reset and final-page edit passed
    Large paste followed by select-all and deletion cleared the submitted value
    10,000 valid CINs: Check to settled first page in ms [ 62.7, 68.5, 76 ]
    valid: all 200 pages verified in order
    10,000 malformed CINs: Check to settled first page in ms [ 76.5, 81.6, 76.6 ]
    malformed: all 200 pages verified in order
    Unexpected or post-load requests: 0
    No action requests, console output, page errors, URL changes or browser storage. Reload empty.
    ✓ • 23.47s

## Activity

    $ Set-Location filesure-cin-checker; Test-Path test-results/qa-tools/node_modules/axe-core/axe.min.js; Get-ChildItem -Name test-results | Select-Object -First 50; Get-Content -Encoding utf8 tests/browser.mjs | Select-Object -Last 32; Get-Content -Encoding utf8 src/domain/processBatch.ts
    True
    qa-tools
    zoom
    check-form-1440.png
    check-form-360.png
    check-results-1440.png
    check-results-360.png
    d.png
    diagnostics-1440.png
    diagnostics-360.png
    ds.png
    empty-1024.png
    empty-1440.png
    empty-360.png
    empty-390.png
    empty-768.png
    m.png
    ms.png
    probe.mjs
    results-1024.png
    results-1440.png
    results-360.png
    results-390.png
    results-768.png
    scan.mjs
    zoom-viewport.png
    zoom200.png
            }
            if (page < 200) button.click()
          }
          return line
        }, invalid ? 3 : 0)
        assert.equal(visited, 10000)
        console.log(name + ': all 200 pages verified in order')
      }
      await page.setViewportSize({width: 360, height: 800})
      await layout()
      await page.getByRole('button', { name: 'First page' }).click()
      assert.equal(await entries.first().locator('h3').innerText(), 'Line 1')
      const storage = () => page.evaluate(async () => [
        localStorage.length, sessionStorage.length, (await indexedDB.databases()).length,
        (await caches.keys()).length, (await navigator.serviceWorker.getRegistrations()).length,
        document.cookie.length,
      ])
      assert.deepEqual(await storage(), [0,0,0,0,0,0])
      assert.equal(page.url(), url)
      console.log('Unexpected or post-load requests:', requests)
      assert.equal(requests, 0)
      assert.deepEqual(errors, [])
      watching = false
      await page.reload({ waitUntil: 'networkidle' })
      await empty()
      assert.deepEqual(await storage(), [0,0,0,0,0,0])
      assert.deepEqual(errors, [])
      console.log('No action requests, console output, page errors, URL changes or browser storage. Reload empty.')
    } finally {
      await browser?.close()
      await server.close()
    }
    import { validateIdentifier, type Result } from './validateIdentifier'
    
    export function statusOf(row: Result) {
      return {
        valid: !row.issues.some(issue => issue.category !== 'warning'),
        needsReview: row.issues.some(issue => issue.category === 'warning'),
      }
    }
    
    function normalize(line: string): string {
      let start = 0
      let end = line.length
      while (start < end && (line[start] === ' ' || line[start] === '\t')) start++
      while (end > start && (line[end - 1] === ' ' || line[end - 1] === '\t')) end--
      return line.slice(start, end).replace(/[a-z]/g, letter => letter.toUpperCase())
    }
    
    function processLine(original: string, normalized: string, lineNumber: number, year: number) {
      // Bound the preview and positional checks while counting the full line.
      const characters: string[] = []
      let length = 0
      for (const char of normalized) {
        if (length < 80) characters.push(char)
        length++
      }
      const preview = characters.join('')
      return {
        lineNumber, original, normalized, length, preview,
        ...validateIdentifier(characters, length, year, normalized),
      }
    }
    
    export function processBatch(input: string, currentYear: number) {
      const rows: ReturnType<typeof processLine>[] = []
      let invalid = 0
      let needsReview = 0
      input.split(/\r\n?|\n/).forEach((original, index) => {
        const normalized = normalize(original)
        if (!normalized) return
        const row = processLine(original, normalized, index + 1, currentYear)
        rows.push(row)
        const status = statusOf(row)
        if (!status.valid) invalid++
        if (status.needsReview) needsReview++
      })
      const total = rows.length
      return { rows, summary: { total, valid: total - invalid, invalid, needsReview } }
    }
    ✓ • 212ms

## Activity

    $ Set-Location filesure-cin-checker; Get-ChildItem test-results/zoom -Name; Get-Content -Encoding utf8 test-results/probe.mjs | Select-Object -First 26; rg -n 'setZoom|launchPersistentContext' test-results/zoom -g '*.mjs' -g '*.js' -g '!node_modules' | Select-Object -First 12; git rev-parse HEAD; Get-Content -Encoding utf8 src/SiteHeader.tsx
    manifest.json
    zoom.js
    import { chromium } from 'playwright'
    import { preview } from 'vite'
    import path from 'node:path'
    import fs from 'node:fs'
    import assert from 'node:assert/strict'
    const server = await preview({preview:{host:'127.0.0.1',port:4190}})
    const url=server.resolvedUrls.local[0]
    const ext=path.resolve('test-results/zoom')
    const executablePath=path.join(process.env.LOCALAPPDATA,'ms-playwright','chromium-1234','chrome-win64','chrome.exe')
    const zoom=process.argv.includes('zoom')
    const context=await chromium.launchPersistentContext('',zoom?{executablePath,viewport:null,args:['--headless=new','--window-size=1440,1000','--disable-extensions-except='+ext,'--load-extension='+ext]}:{channel:'chrome',viewport:{width:1440,height:900}})
    try {
     const p=context.pages()[0]
     p.setDefaultTimeout(3500)
     const events=[]
     p.on('request', r=>events.push(r.url().replace(url,'')))
     await p.goto(url,{waitUntil:'networkidle'})
     console.log('Environment', context.browser().version(),events)
     const size=()=>p.evaluate(()=>[innerWidth,innerHeight,devicePixelRatio,document.documentElement.scrollWidth])
     if(zoom) {
       console.log('before',await size())
       const worker=context.serviceWorkers()[0]??await context.waitForEvent('serviceworker')
       console.log('zoom',await worker.evaluate(async()=>{
         const tab=(await chrome.tabs.query({active:true}))[0]
         await chrome.tabs.setZoom(tab.id,2)
         return chrome.tabs.getZoom(tab.id)
    350478a9b21f77142bf52cfeb18d907c23d97b03
    import { useEffect, useRef, useState } from 'react'
    import { Icon } from './Icon'
    
    const SITE = 'https://www.filesure.in'
    
    // Real destinations on the live site. The checker itself is this prototype,
    // so it is marked as current rather than linked away.
    const tools = [
      { name: 'Compliance Check', href: SITE + '/tools/compliance-check',
        note: 'Every mandatory MCA filing a company owes, year by year. Free.', icon: 'shield' as const },
      { name: 'XBRL Viewer', href: SITE + '/tools/xbrl-viewer',
        note: 'Open an MCA AOC-4 XBRL file as readable financial statements. Free.', icon: 'doc' as const },
    ]
    
    function Wordmark() {
      return <span className="wordmark">
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <rect x="2" y="3" width="4" height="8" rx="1" />
          <rect x="2" y="13" width="4" height="8" rx="1" />
          <rect x="8" y="3" width="4" height="4" rx="1" />
          <rect x="8" y="9" width="4" height="12" rx="1" />
        </svg>
        <span className="wordmark-text">FILESURE</span>
      </span>
    }
    
    export function SiteHeader() {
      const [open, setOpen] = useState(false)
      const wrap = useRef<HTMLDivElement>(null)
    
      useEffect(() => {
        if (!open) return
        const away = (event: MouseEvent) => {
          if (!wrap.current?.contains(event.target as Node)) setOpen(false)
        }
        const escape = (event: KeyboardEvent) => {
          if (event.key === 'Escape') {
            setOpen(false)
            wrap.current?.querySelector('button')?.focus()
          }
        }
        document.addEventListener('mousedown', away)
        document.addEventListener('keydown', escape)
        return () => {
          document.removeEventListener('mousedown', away)
          document.removeEventListener('keydown', escape)
        }
      }, [open])
    
      return <header className="site-header">
        <div className="header-inner">
          <a className="brand" href={SITE}><Wordmark /></a>
    
          <nav className="site-nav" aria-label="FileSure">
            <div className="menu-wrap" ref={wrap}>
              <button type="button" className="nav-link current" aria-expanded={open}
                onClick={() => setOpen(value => !value)}>
                Free Tools <Icon name="chevron" size={16} />
              </button>
              {open && <div className="menu">
                <span className="menu-current">
                  <span className="menu-icon"><Icon name="scan" size={16} /></span>
                  <span>
                    <strong>CIN &amp; LLPIN Checker <em>Prototype</em></strong>
                    <small>Decode and check identifier formats in a batch. You are here.</small>
                  </span>
                </span>
                {tools.map(tool =>
                  <a key={tool.name} href={tool.href} target="_blank" rel="noopener noreferrer"
                    onClick={() => setOpen(false)}>
                    <span className="menu-icon"><Icon name={tool.icon} size={16} /></span>
                    <span>
                      <strong>{tool.name} <Icon name="external" size={12} /></strong>
                      <small>{tool.note}</small>
                    </span>
                  </a>
                )}
              </div>}
            </div>
            <a className="nav-link hide-sm" href={SITE + '/pricing'} target="_blank" rel="noopener noreferrer">Pricing</a>
          </nav>
    
          <a className="header-cta" href={SITE} target="_blank" rel="noopener noreferrer">
            {/* "Open" is clipped visually on narrow screens but kept in the accessible name. */}
            <span className="cta-word">Open</span>FileSure <Icon name="external" size={14} />
          </a>
        </div>
      </header>
    }
    ✓ • 360ms

## Activity

    $ Set-Location filesure-cin-checker; node tests/scan.mjs
    1440 empty {"axe":"4.11.1","pass":42,"review":["color-contrast"],"violations":[]}
    1440 error {"axe":"4.11.1","pass":42,"review":["color-contrast"],"violations":[]}
    1440 sample {"axe":"4.11.1","pass":48,"review":["color-contrast"],"violations":[]}
    normal 322 SPAN.seg-pos 4.652 below 0
    []
    large 10 SPAN. 3.455 below 0
    []
    min control height 30.578125
    rendered fg/bg [
      [ '.primary', '14px', 'rgb(255, 255, 255)', 'rgb(134, 77, 148)' ],
      [ 'h1 span', '36px', 'rgb(168, 96, 185)', 'rgba(0, 0, 0, 0)' ],
      [ '.success', '12px', 'rgb(21, 128, 61)', 'rgb(236, 253, 243)' ],
      [ '.error', '12px', 'rgb(185, 28, 28)', 'rgb(254, 242, 242)' ],
      [ '.warning', '12px', 'rgb(167, 87, 7)', 'rgb(255, 246, 237)' ],
      [ '#hint', '13px', 'rgb(107, 110, 120)', 'rgba(0, 0, 0, 0)' ],
      [ 'textarea', '14px', 'rgb(25, 40, 57)', 'rgb(255, 255, 255)' ],
      [
        '.filters [aria-pressed=true]',
        '14px',
        'rgb(134, 77, 148)',
        'rgb(246, 239, 248)'
      ]
    ]
    AX [
      [ 'region', 'Results', undefined, undefined ],
      [
        'heading',
        'Results',
        '6 checked, 4 valid, 2 invalid, 1 needs review.',
        undefined
      ],
      [ 'status', '', undefined, 'polite' ],
      [
        'table',
        'Checked identifiers by source line',
        undefined,
        undefined
      ],
      [ 'StaticText', 'Results', undefined, undefined ],
      [
        'textbox',
        'Enter identifiers',
        'One CIN or LLPIN per line',
        undefined
      ],
      [ 'status', '', undefined, undefined ],
      [ 'InlineTextBox', 'Results', undefined, undefined ],
      [ 'StaticText', 'Enter identifiers', undefined, undefined ],
      [ 'InlineTextBox', 'Enter identifiers', undefined, undefined ]
    ]
    1440 no matches {"axe":"4.11.1","pass":44,"review":["color-contrast"],"violations":[]}
    360 empty {"axe":"4.11.1","pass":43,"review":["color-contrast"],"violations":[]}
    360 error {"axe":"4.11.1","pass":43,"review":["color-contrast"],"violations":[]}
    360 sample {"axe":"4.11.1","pass":44,"review":["color-contrast"],"violations":[]}
    normal 377 SPAN.seg-pos 4.652 below 0
    []
    large 12 SPAN. 3.440 below 0
    []
    min control height 30.578125
    360 no matches {"axe":"4.11.1","pass":44,"review":["color-contrast"],"violations":[]}
    contrast 390
    normal 372 SPAN. 4.618 below 0
    []
    large 12 SPAN. 3.417 below 0
    []
    contrast 768
    normal 346 SPAN.seg-pos 4.652 below 0
    []
    large 10 SPAN. 3.446 below 0
    []
    contrast 1024
    normal 341 SPAN.seg-pos 4.652 below 0
    []
    large 10 SPAN. 3.523 below 0
    []
    ✓ • 5.88s

## Activity

    $ Set-Location filesure-cin-checker; Get-Content test-results/zoom/*; Get-Content test-results/probe.mjs | Select-Object -Skip 26; Test-Path "$env:LOCALAPPDATA/ms-playwright/chromium-1234/chrome-win64/chrome.exe"
    {"manifest_version":3,"name":"Local 200 percent test","version":"1.0","background":{"service_worker":"zoom.js"},"host_permissions":["http://127.0.0.1/*"]}
    chrome.runtime.onInstalled.addListener(()=>{})
       }))
       await p.waitForTimeout(500)
       console.log('after',await size())
     }
     const input=p.locator('textarea')
     const press=key=>p.keyboard.press(key)
     const state=()=>p.evaluate(()=>[document.activeElement.tagName,document.activeElement.className,document.querySelector('textarea').value.length,document.querySelector('output').textContent,document.querySelector('.range')?.textContent])
     const focus=()=>input.evaluate(el=>{const s=getComputedStyle(el); return [s.borderColor,s.outline,s.backgroundColor,el.matches(':focus-visible')]})
     await press('Tab');await press('Tab')
     console.log('focus',await focus())
     await press('Tab');await press('Tab');await press('Enter')
     console.log('error focus',await focus())
     await p.click('.clear')
     await input.evaluate(el=>{
       const clipboardData=new DataTransfer()
       clipboardData.setData('text/plain','AAA-1000\n'.repeat(550))
       el.dispatchEvent(new ClipboardEvent('paste',{bubbles:true,cancelable:true,clipboardData}))
     })
     console.log('paste',await state())
     await press('Control+a')
     await press('Backspace')
     console.log('backspace',await state())
     await p.click('.primary')
     console.log('submit after delete',await state())
     await p.click('.clear')
     await input.fill(Array(51).fill('AAA-1234').join('\n'))
     await p.click('.primary')
     await p.waitForSelector('h2:focus')
     await p.evaluate(()=>{
       window.rangeFoci=[]
       document.querySelector('.range').addEventListener('focus',e=>window.rangeFoci.push(e.target.textContent))
     })
     for(let i=0;i<5;i++)await press('Tab')
     console.log('Next focus',await p.evaluate(()=>document.activeElement.outerHTML.slice(0,100)))
     await press('Enter')
     console.log('page after next',await state(),await p.evaluate(()=>window.rangeFoci))
     if(zoom) {
      await p.click('.filters button:nth-child(2)')
      await p.click('button[aria-label="Last page"]')
      assert.equal(await p.locator('h3').innerText(),'Line 51')
      console.log('zoom final page',await size())
      assert.equal(await p.evaluate(()=>innerWidth===document.documentElement.scrollWidth),true)
      const session=await context.newCDPSession(p)
      await p.evaluate(()=>window.scrollTo(0, document.documentElement.scrollHeight))
      const result=await session.send('Page.captureScreenshot',{format:'png',captureBeyondViewport:false})
      fs.writeFileSync('test-results/zoom-viewport.png',Buffer.from(result.data,'base64'))
      await p.click('.clear')
      console.log('clear',await state())
     }
    } finally { await context.close();await server.close() }
    True
    ✓ • 236ms

## Activity

    $ Set-Location filesure-cin-checker; $base='https://api.github.com/repos/alma-roxane-pereira/CIN-CHECKER'; $s=Invoke-RestMethod -Uri "$base/commits/main/status" -TimeoutSec 12; $s | Select-Object sha,total_count,state; $s.statuses | Select-Object context,state,description,target_url | Format-List; $d=Invoke-RestMethod -Uri "$base/deployments" -TimeoutSec 12; Write-Output "Deployments $($d.Count)"; $d | Select-Object -First 2 environment,sha,statuses_url
    
    sha                                      total_count state
    ---                                      ----------- -----
    350478a9b21f77142bf52cfeb18d907c23d97b03           1 success
    
    
    
    
    context     : Vercel
    state       : success
    description : Deployment has completed
    target_url  : https://vercel.com/cin-checker/cinchecker/H1MKJWyzL9dQ7L9GU7LNP8sk5yxT
    
    
    
    Deployments 0
    ✓ • 896ms

## Activity

    Opened https://cinchecker.vercel.app/

## Activity

    $ Set-Location filesure-cin-checker; $url='https://cinchecker.vercel.app/'; $response=Invoke-WebRequest -UseBasicParsing -Uri $url -TimeoutSec 12; $response.StatusCode; $response.Content.Substring(0,[Math]::Min(1050,$response.Content.Length))
    200
    <!doctype html>
    <html lang="en">
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>CIN Checker — validate Indian company and LLP numbers</title>
      <meta name="description" content="Paste Indian company (CIN) and LLP (LLPIN) numbers to check their format, decode the state, year and company type, and see exactly what is wrong. Runs entirely in your browser.">
      <meta name="color-scheme" content="light">
      <meta name="theme-color" content="#FBFBFA" media="(prefers-color-scheme: light)">
      <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 18 18'%3E%3Crect x='1' y='1' width='16' height='16' rx='3.5' fill='%230e4f4f'/%3E%3Cpath d='M5.5 9.2l2.3 2.3 4.7-5' fill='none' stroke='white' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E">
      <link rel="preconnect" href="https://fonts.googleapis.com">
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
      <link href="https://fonts.googleapis.com
    ✓ • 979ms

## Activity

    $ Set-Location filesure-cin-checker; Get-Content dist/index.html; $response=Invoke-WebRequest -UseBasicParsing -Uri 'https://cinchecker-cin-checker.vercel.app/' -TimeoutSec 12; $response.StatusCode; $response.BaseResponse.ResponseUri.Host; $response.Content.Substring(0,[Math]::Min(1050,$response.Content.Length))
    <!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>CIN &amp; LLPIN Checker | Free format checker</title>
        <meta name="description" content="Check Indian CIN and LLPIN identifiers in a batch. Decodes listing, state, year and company type, and reports the exact position of any error. Runs entirely in your browser." />
        <link rel="icon" href="/checker.svg" type="image/svg+xml" />
        <link rel="preload" href="/fonts/geist.woff2" as="font" type="font/woff2" crossorigin />
        <link rel="preload" href="/fonts/geist-mono.woff2" as="font" type="font/woff2" crossorigin />
        <script type="module" crossorigin src="/assets/index-RmZeTdrv.js"></script>
        <link rel="stylesheet" crossorigin href="/assets/index-Cs1_sJf4.css">
      </head>
      <body>
        <div id="root"></div>
    
      </body>
    </html>
    200
    vercel.com
    <!DOCTYPE html><html data-dpl-id="dpl_4f6KidPs2ZU94wsfLfJyoa2RW8TT" class="_3qk7PG_className nb-jMq_className _3qk7PG_variable nb-jMq_variable dash" lang="en-US"><head><meta charSet="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1"/><link rel="stylesheet" href="/_next/static/immutable/chunks/08kg9qup4vfzy.css" data-precedence="next"/><link rel="stylesheet" href="/_next/static/immutable/chunks/1vc_ozy8sdn14.css" data-precedence="next"/><link rel="stylesheet" href="/_next/static/immutable/chunks/285pxb1kukebi.css" data-precedence="next"/><link rel="stylesheet" href="/_next/static/immutable/chunks/2l838hxp6b3jv.css" data-precedence="next"/><link rel="stylesheet" href="/_next/static/immutable/chunks/2pj-imjkcn_my.css" data-precedence="next"/><link rel="preload" as="script" fetchPriority="low" href="/_next/static/immutable/chunks/2c_ev_dqnc5-7.js"/><script src="/_next/static/immutable/chunks/3xxf8m1bmachg.js" async=""></script><script src="/_next/static/immutable/chunks/1yi19dp-0e63d.js" async=""
    ✓ • 1.99s

## Assistant

What’s your public production URL for the checker? GitHub reports a successful Vercel deployment, but the README has no link and the team address redirects to Vercel. I can verify the signed-out flow with the public URL.

## Activity

    $ Set-Location filesure-cin-checker; @'
        import { chromium } from 'playwright'
        import { preview } from 'vite'
        import path from 'node:path'
        import assert from 'node:assert/strict'
        const server=await preview({preview:{host:'127.0.0.1',port:4190}})
        const ext=path.resolve('test-results/zoom')
        const executablePath=path.join(process.env.LOCALAPPDATA,'ms-playwright','chromium-1234','chrome-win64','chrome.exe')
        const ctx=await chromium.launchPersistentContext('',{executablePath,viewport:null,args:['--headless=new','--window-size=1440,1000','--disable-extensions-except='+ext,'--load-extension='+ext]})
        try {
         const p=ctx.pages()[0]
         p.setDefaultTimeout(4000)
         await p.goto(server.resolvedUrls.local[0],{waitUntil:'networkidle'})
         const w=ctx.serviceWorkers()[0]??await ctx.waitForEvent('serviceworker')
         const zoom=await w.evaluate(async()=>{const [tab]=await chrome.tabs.query({active:true});await chrome.tabs.setZoom(tab.id,2);return chrome.tabs.getZoom(tab.id)})
         assert.equal(zoom,2)
         await p.waitForTimeout(400)
         const key=k=>p.keyboard.press(k)
         const go=async(s,back=false)=>{for(let i=0;i<25;i++){if(await p.locator(s+':focus').count())return;await key(back?'Shift+Tab':'Tab')}throw new Error('failed focus '+s)}
         await go('textarea')
         await key('Control+a')
         await p.keyboard.insertText(Array(51).fill('AAA-1234').join('\n'))
         await go('.primary')
         await key('Enter')
         await p.waitForSelector('#results-heading:focus')
         await go('.pagination button:nth-child(4)')
         await key('Enter')
         await p.waitForSelector('.range:focus')
         console.log('zoom',zoom,'range',await p.locator('.range').innerText(),'dimensions',await p.evaluate(()=>[innerWidth,document.documentElement.scrollWidth]))
         assert.equal(await p.locator('.result-card h3').innerText(),'Line 51')
         assert.equal(await p.evaluate(()=>innerWidth===document.documentElement.scrollWidth),true)
         await go('.clear',true)
         await key('Enter')
         await p.waitForSelector('textarea:focus')
         assert.equal(await p.locator('textarea').inputValue(),'')
         console.log('keyboard reset passed')
         await p.locator('textarea').fill('AAA-0000\nU62011JK2020FLC123456')
         await p.click('.primary')
         console.log('Review row accessible text',await p.locator('.result-card').first().ariaSnapshot())
        }finally{await ctx.close();await server.close()}
        '@ | node --input-type=module
    zoom 2 range All · Showing 51–51 of 51 dimensions [ 709, 709 ]
    keyboard reset passed
    Review row accessible text - article:
      - heading "Line 1" [level=3]
      - text: Valid format Needs review AAA-0000 Serial
      - code: "0000"
      - term: Entity
      - definition: LLP
      - term: Listing
      - definition: Not applicable
      - term: State / Territory
      - definition: Not encoded
      - term: Year
      - definition: Not encoded
      - term: Company type
      - definition: Not applicable
      - list "Identifier segments on line 1":
        - listitem: Prefix AAA 1–3
        - listitem: Separator - 4
        - listitem: Serial 0000 5–8 has an error
      - list "Issues on line 1":
        - listitem:
          - strong: Warning
          - text: · Verify the all-zero LLPIN serial with MCA.
    ✓ • 5.89s

## Assistant

The browser tests passed at all five screen widths and at 200% zoom. I also found a specific accessibility issue. For `AAA-0000`, the visible verdict correctly says “Valid format” and “Needs review,” but the segment label tells screen readers the serial “has an error.”

## Activity

    $ Set-Location filesure-cin-checker; rg -n 'faulty|has an error|row.issues.map|const filters|const sample' src/ResultsList.tsx src/Anatomy.tsx src/Results.tsx src/App.tsx; rg -n 'AAA-2020|X17A10MH1973PLC01978B|AAA1234|L99999MH1863PLC000002|U60231TZ1978PTC000801|L17110XX1973PLC019786' tests; rg -n 'vercel|demo pending|deployment' README.md ../README.md; git diff --stat -- . ':!ai-chats'; git status --short --branch
    src/App.tsx:10:const sample = [
    src/Results.tsx:9:const filters = {
    src/Anatomy.tsx:8:  faulty?: boolean
    src/Anatomy.tsx:21:export function segmentsFor(text: string, kind: string, faultyPositions: number[] = []): Segment[] | null {
    src/Anatomy.tsx:29:    faulty: faultyPositions.some(position => position >= from && position <= to),
    src/Anatomy.tsx:36:      <li key={segment.label} className={segment.faulty ? 'faulty' : undefined}>
    src/Anatomy.tsx:42:        {segment.faulty && <span className="sr-only">has an error</span>}
    src/ResultsList.tsx:45:    {row.issues.map((issue, index) => {
    src/ResultsList.tsx:61:  const faulty = row.issues.map(issue => issue.position).filter((p): p is number => typeof p === 'number')
    src/ResultsList.tsx:62:  return segmentsFor(row.normalized, row.kind, faulty)
    tests\browser.mjs:170:  await input.fill('U62011ZZ2099FLC000000\n\nX17A10MH1973PLC01978B\n  abc-12o4\t\nU22211PN1872PTC000006')
    tests\browser.mjs:221:    await submitLines(['  l17110mh1973plc019786', '', 'AAA-2020', 'L17110MH1973PLC019786'], [3,3,0,0])
    tests\browser.mjs:223:      ['L17110MH1973PLC019786', 'AAA-2020', 'L17110MH1973PLC019786'])
    tests\browser.mjs:232:    await submitLines(['U12345ZZ9999XYZ123456', 'X17A10MH1973PLC01978B', 'U62011ZZ2099FLC000000',
    tests\browser.mjs:260:      'U46593JK2024PTC016378','L99999MH1863PLC000002','U00000WB1918PLC001406'], [9,9,0,1])
    tests\browser.mjs:355:    ['malformed', Array(10000).fill('X17A10MH1973PLC01978B').join('\n'), 10000],
    tests\cin.test.ts:54:  ['U60231TZ1978PTC000801','Tamil Nadu'],
    tests\cin.test.ts:56:  ['L99999MH1863PLC000002','Maharashtra'],
    tests\cin.test.ts:100:  const row = check('X17A10MH1973PLC01978B')
    tests\batch.test.ts:47:it.each(['AAA-1234','AAA-0001','AAA-2020','ZZZ-9999','lll-1234'])(
    tests\batch.test.ts:61:  ['AAA1234','LLPIN_MISSING_HYPHEN',4], ['AAA_1234','LLPIN_SEPARATOR',4],
    tests\batch.test.ts:104:  const result = batch('  l17110mh1973plc019786\t\r\n\nAAA-2020\rL17110MH1973PLC019786\n')
    tests\batch.test.ts:125:it.each(['AAA-0001','X17A10MH1973PLC01978B'])('checks 10,000 copies of %s', input => {
    tests\batch.test.ts:219:  const result = batch('AB-10000\r\n\nAAA-0000\rU6201KA2020 PTC123456\nAAA-1234BBB-5678\nAB-10000\nX17A10MH1973PLC01978B\nAAA-1234')
    ../README.md:5:**Public demo pending** · [Application guide and validation policies](filesure-cin-checker/README.md) · [Design reference and redesign notes](filesure-cin-checker/docs/design-reference.md) · [QA report](filesure-cin-checker/docs/frontend-qa.md) · [Release checklist](filesure-cin-checker/docs/release-checklist.md)
    README.md:5:**Public deployment pending** · [GitHub repository](https://github.com/alma-roxane-pereira/CIN-CHECKER) · [Design reference](docs/design-reference.md) · [QA evidence](docs/frontend-qa.md) · [Release checklist](docs/release-checklist.md)
    warning: unable to access 'C:\Users\Alma/.config/git/ignore': Permission denied
    warning: unable to access 'C:\Users\Alma/.config/git/ignore': Permission denied
    ## main...origin/main
     M "ai-chats/CIN Checker Guidance.md"
    ?? "ai-chats/Build FileSure Replica.md"
    ✓ • 670ms

## Assistant

**Almost. The core product is complete, but a few items remain before we can call it 100% done.**

I audited the implementation against the [original PRD](filesure-cin-checker/docs/PRD.md) and [approved amendments](filesure-cin-checker/docs/approved-amendments.md).

### Mandatory requirements

| Requirement | Status |
|---|---|
| CIN and LLPIN validation | ✅ Complete |
| State, year, listing and company type decoding | ✅ Complete |
| Multiple errors with exact character positions | ✅ Complete |
| Historical codes and review warnings | ✅ Complete |
| Preserve duplicates, leading zeros and line numbers | ✅ Complete |
| Empty input, Clear and stale result handling | ✅ Complete |
| Responsive desktop and mobile layout | ✅ Complete |
| Pagination and 10,000-row performance | ✅ Complete |
| Privacy and MCA disclaimer | ✅ Complete |
| Accessibility and keyboard navigation | ⚠️ One minor issue |
| Public deployment without login | ⚠️ Verification pending |

### Optional enhancements

| Feature | Status |
|---|---|
| Summary counts and status filters | ✅ Complete except duplicate filter |
| Sample data | ✅ Implemented with different examples |
| Visual identifier breakdown | ✅ Complete |
| Duplicate badges and first-line references | ❌ Deferred |
| CSV export | ❌ Deferred |
| Copy cleaned column | ❌ Deferred |

The V2 features were intentionally excluded from this release.

### Fresh test results

I reran the checks just now.

- **166/166 unit tests passed**
- TypeScript and production build passed
- Browser tests passed across five screen sizes
- 200% zoom and keyboard navigation passed
- Eight automated accessibility scans reported zero violations
- 10,000 valid identifiers processed in **68.5 ms** median
- 10,000 malformed identifiers processed in **76.6 ms** median
- Zero action-triggered network requests or browser storage

### What remains before submission

1. **Fix one accessibility issue.** Screen readers describe warning-only segments as errors, even when the identifier is valid.
2. **Verify the production URL.** GitHub reports a successful [Vercel deployment](https://vercel.com/cin-checker/cinchecker/H1MKJWyzL9dQ7L9GU7LNP8sk5yxT), but both READMEs still say deployment pending.
3. **Finalize AI chat exports.** Two local chat files have changes that haven't been committed.
4. **Confirm the mandatory demonstration video** and submission links.

One intentional difference from the original PRD is that unsupported state and company type codes are classified as invalid under supported rules, following approved amendment D1.

**My recommendation:** Finish the four release items above. The optional enhancements can remain deferred for the FileSure assessment. The core checker already meets the functional requirements.

## User

https://cinchecker-eight.vercel.app/

## Assistant

I’ll open that URL in a fresh, signed-out browser and check the desktop and mobile workflows, including whether Check or Clear triggers any network requests.

## Activity

    Opened https://cinchecker-eight.vercel.app/

## Activity

    $ Set-Location filesure-cin-checker; Get-Content tests/browser.mjs -Encoding utf8 | Select-Object -First 100; Get-Content tests/browser.mjs -Encoding utf8 | Select-Object -Skip 207 -First 27
    // Run npm run build first. Smoke-test the production bundle on loopback only.
    import assert from 'node:assert/strict'
    import { existsSync } from 'node:fs'
    import { chromium } from 'playwright'
    import { preview } from 'vite'
    
    const sample = [
      'L17110MH1973PLC019786', 'U74999LH2021GOI011282', 'AAA-1234',
      'U62011ZZ2020PTC123456', 'AAA-0000', 'AB-10000',
    ].join('\n')
    const trust = 'This tool validates identifier formats and supported encoded values. It does not confirm issuance, registration or current status with the Ministry of Corporate Affairs (MCA). Historical reference coverage may be incomplete.'
    const server = await preview({ preview: { host: '127.0.0.1', port: 4173, open: false } })
    const url = server.resolvedUrls.local[0]
    let browser
    try {
      browser = await chromium.launch(existsSync(chromium.executablePath()) ? {} : { channel: 'chrome' })
      console.log('Browser', browser.version())
      const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
      page.setDefaultTimeout(5000)
      const errors = []
      const staticFiles = []
      let requests = 0
      let watching = false
      page.on('pageerror', e => errors.push(e.message))
      page.on('console', m => { if (watching) errors.push('Unexpected console message: ' + m.type()) })
      page.on('websocket', () => errors.push('Unexpected websocket'))
      page.on('dialog', async dialog => {
        errors.push('Unexpected dialog')
        await dialog.dismiss()
      })
      page.on('request', r => {
        if (watching || !r.url().startsWith(url)) requests++
        else staticFiles.push(r.url().slice(url.length) || '/')
      })
    
      await page.goto(url, { waitUntil: 'networkidle' })
      await page.evaluate(() => document.fonts.ready)
      console.log('Initial local requests', staticFiles.join(', '))
      watching = true
      const input = page.getByLabel('Enter identifiers')
      const check = page.getByRole('button', { name: 'Check identifiers' })
      const clear = page.getByRole('button', { name: 'Clear' })
      const load = page.getByRole('button', { name: 'Try sample' })
      const entries = page.locator('tbody, .result-card')
      const filters = page.locator('.filters button')
      const counts = () => page.locator('.filters strong').allTextContents()
      const countText = () => page.locator('output').innerText()
      const shot = name => page.screenshot({ path: 'test-results/' + name + '.png', fullPage: true })
      const focused = locator => locator.evaluate(el => el === document.activeElement)
      const visibleFocus = locator => locator.evaluate(el =>
        el === document.activeElement && el.matches(':focus-visible') && parseFloat(getComputedStyle(el).outlineWidth) >= 2)
      const layout = async () => {
        const overflow = await page.evaluate(() => {
          const nodes = document.querySelectorAll('html, form, button, td, th, .result-card, .identifier, .trust')
          return [...nodes].filter(el => el.scrollWidth > el.clientWidth + 1).map(el => el.tagName + '.' + el.className)
        })
        assert.deepEqual(overflow, [])
      }
      const empty = async () => {
        assert.equal(await entries.count(), 0)
        assert.equal(await page.locator('.results').count(), 0)
        assert.equal(await input.inputValue(), '')
        assert.equal(await countText(), '0 identifiers')
        assert.equal(await page.getByRole('alert').count(), 0)
      }
    
      await empty()
      // Site navigation precedes the form, so the header controls come first in the
      // focus order, then the form controls. Every one must show a visible ring.
      const banner = page.getByRole('banner')
      const header = [
        banner.getByRole('link', { name: 'FILESURE', exact: true }),
        banner.getByRole('button', { name: 'Free Tools' }),
        banner.getByRole('link', { name: 'Pricing' }),
        banner.getByRole('link', { name: 'Open FileSure' }),
      ]
      for (const control of [...header, load, input, clear, check]) {
        await page.keyboard.press('Tab')
        assert(await visibleFocus(control))
      }
      await page.keyboard.press('Enter')
      assert(await focused(input))
      assert.match(await page.getByRole('alert').innerText(), /at least one/)
      assert.equal(await input.getAttribute('aria-describedby'), 'hint input-error')
      assert.equal(await input.evaluate(el => getComputedStyle(el).outlineColor), 'rgb(134, 77, 148)')
      await page.keyboard.press('Enter')
      assert.equal(await input.inputValue(), '\n')
      assert.equal(await page.getByRole('alert').count(), 0)
      await input.fill(' \t \n\n\t')
      await check.click()
      assert(await focused(input))
      assert.equal(await page.getByRole('alert').count(), 1)
      await input.fill('\u00a0\n \t\n\u200b\n\t')
      assert.equal(await countText(), '2 identifiers')
      await check.click()
      assert.equal(await entries.count(), 2)
      await clear.click()
      assert(await focused(input))
      await empty()
      console.log('Initial, focus order, keyboard submit, blank, Unicode and clear passed')
        await submitLines(['L01631KA2010PTC096843','U74999RJ1856PLC000649','?', 'AAA–1234', 'AAA-１２３４'], [5,2,3,1])
        assert.match((await messages(1))[0], /1856.*unusually early.*MCA/)
        assert.match((await messages(2))[0], /Received 1 character\./)
        assert.match((await messages(3))[0], /ASCII hyphen.*en dash/)
        assert.match((await messages(4))[0], /0–9.*full-width digit/)
        await layout()
        const help = page.getByRole('button', {name: /Why do some fields/})
        await help.focus()
        await page.keyboard.press('Enter')
        assert.equal(await help.getAttribute('aria-expanded'), 'true')
        assert.match(await page.locator('.accordion-panel:visible').innerText(), /Unavailable.*Unresolved[\s\S]*Not encoded.*Not applicable/)
        await page.keyboard.press('Space')
        assert.equal(await help.getAttribute('aria-expanded'), 'false')
        await submitLines(['  l17110mh1973plc019786', '', 'AAA-2020', 'L17110MH1973PLC019786'], [3,3,0,0])
        assert.deepEqual(await page.locator('.identifier').allInnerTexts(),
          ['L17110MH1973PLC019786', 'AAA-2020', 'L17110MH1973PLC019786'])
        assert.deepEqual(await page.locator('tbody th, .card-title h3').evaluateAll(
          nodes => nodes.map(el => Number(el.textContent.replace('Line ', '')))), [1,3,4])
        assert.match(await entries.nth(1).innerText(), /Serial 2020/)
        assert.equal((await entries.nth(1).innerText()).match(/Not encoded/g)?.length, 2)
        await load.click()
        assert.equal(await entries.count(), 0)
        assert.equal(await input.inputValue(), sample)
    
        await submitLines(['U12345ZZ9999XYZ123456', 'X17A10MH1973PLC01978B', 'U62011ZZ2099FLC000000',
          'AAA-1234BBB-5678', 'U6201KA2020 PTC123456'], [5,0,5,1])
        const domain = await entries.first().innerText()
    ✓ • 188ms

## Activity

    $ Set-Location filesure-cin-checker; @'
        import {chromium} from 'playwright'
        import assert from 'node:assert/strict'
        import {readFileSync} from 'node:fs'
        const url='https://cinchecker-eight.vercel.app/'
        const b=await chromium.launch({channel:'chrome'})
        try{
        for(const width of [1440,360]){
         const ctx=await b.newContext({viewport:{width,height:850},isMobile:width===360,hasTouch:width===360})
         const p=await ctx.newPage()
         const errors=[],actions=[],files=[]
         let ready=false
         p.on('pageerror',e=>errors.push(e.message))
         ctx.on('request',r=>{if(ready)actions.push(r.method());else files.push(new URL(r.url()).pathname)})
         p.on('websocket',()=>actions.push('socket'))
         const response=await p.goto(url,{waitUntil:'networkidle',timeout:20000})
         console.log(width,response.status(),p.url(),await p.title(),files)
         assert.equal(response.status(),200)
         assert.equal(p.url(),url)
         await p.evaluate(()=>document.fonts.ready)
         for(const f of files.filter(f=>f.startsWith('/assets/'))) console.log(f,'local match',readFileSync('dist'+f).equals(await (await ctx.request.get(new URL(f,url).href)).body()))
         ready=true
         p.setDefaultTimeout(5000)
         const input=p.locator('#identifiers')
         const rows=p.locator('tbody,.result-card')
         const check=()=>p.locator('button.primary').click()
         const clear=async()=>{await p.locator('button.clear').click();assert.equal(await input.inputValue(),'');assert.equal(await rows.count(),0);assert(await input.evaluate(e=>e===document.activeElement))}
         await input.waitFor()
         assert.equal(await rows.count(),0)
         await check()
         assert.match(await p.getByRole('alert').innerText(),/at least one/)
         await p.locator('button.sample').click()
         await check()
         assert.deepEqual(await p.locator('.filters strong').allTextContents(),['6','4','2','1'])
         assert(await p.locator('.trust').isVisible())
         assert.match(await p.locator('.trust').innerText(),/does not confirm issuance, registration or current status.*MCA/)
         assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
         await clear()
         await input.fill('  l17110mh1973plc019786\n\nAAA-2020\nL17110MH1973PLC019786')
         await check()
         assert.deepEqual(await p.locator('tbody th,.card-title h3').evaluateAll(ns=>ns.map(n=>parseInt(n.textContent.replace('Line ','')))),[1,3,4])
         for(const i of [0,2]) {const t=await rows.nth(i).innerText();for (const detail of ['Maharashtra','1973','Listed','Public limited company'])assert(t.includes(detail),t)}
         assert.equal((await rows.nth(1).innerText()).match(/Not encoded/g).length,2)
         await clear()
         await p.waitForTimeout(650)
         const stored=await p.evaluate(async()=>[localStorage.length, sessionStorage.length,(await indexedDB.databases()).length,(await caches.keys()).length,document.cookie.length])
         console.log({width,actions,errors,stored})
         assert.deepEqual(actions,[])
         assert.deepEqual(errors,[])
         assert(stored.every(v=>v===0))
         assert.equal(p.url(),url)
         await ctx.close()
        }
        }finally{await b.close()}
        '@ | node --input-type=module
    1440 200 https://cinchecker-eight.vercel.app/ CIN & LLPIN Checker | Free format checker [
      '/',
      '/fonts/geist.woff2',
      '/fonts/geist-mono.woff2',
      '/assets/index-RmZeTdrv.js',
      '/assets/index-Cs1_sJf4.css',
      '/checker.svg'
    ]
    /assets/index-RmZeTdrv.js local match true
    /assets/index-Cs1_sJf4.css local match true
    { width: 1440, actions: [], errors: [], stored: [ 0, 0, 0, 0, 0 ] }
    360 200 https://cinchecker-eight.vercel.app/ CIN & LLPIN Checker | Free format checker [
      '/',
      '/fonts/geist.woff2',
      '/fonts/geist-mono.woff2',
      '/assets/index-RmZeTdrv.js',
      '/assets/index-Cs1_sJf4.css',
      '/checker.svg'
    ]
    /assets/index-RmZeTdrv.js local match true
    /assets/index-Cs1_sJf4.css local match true
    { width: 360, actions: [], errors: [], stored: [ 0, 0, 0, 0, 0 ] }
    ✓ • 9.11s

## Assistant

✅ **[Live website verified](https://cinchecker-eight.vercel.app/)**

I tested the deployed website in fresh, signed-out Chrome sessions.

| Check | Result |
|---|---|
| Public access without login | ✅ |
| Matches the local production build | ✅ |
| Desktop and mobile layouts | ✅ |
| PRD mixed-paste example | ✅ |
| Validation, sample data and Clear | ✅ |
| MCA disclaimer | ✅ |
| Zero action-triggered network requests | ✅ |
| Zero browser storage | ✅ |

**Deployment is complete.**

The remaining submission tasks are updating the README with the live URL, addressing the minor accessibility issue, finalizing AI chat exports and confirming the demonstration video.

The optional PRD enhancements remain deferred.

## User

So PRD is not done ryt

## Assistant

Correct. **The full original PRD is not 100% complete.**

**Remaining features**
- Duplicate detection badges and filter
- CSV export
- Copy cleaned column
- Exact PRD sample dataset
- Minor accessibility correction

**Completed**
- Core CIN and LLPIN validation
- All required decoded fields
- Responsive UI, pagination and filters
- Performance and privacy requirements
- Public deployment

The missing features are mostly optional under the original PRD and were subsequently deferred through approved amendments.

**FileSure's core functional requirements are met. The complete original PRD still has outstanding items.**

## User

Let's work on the accessibility issue. What is the error?

## Assistant

I’ll trace how the segment labels handle warnings, then fix the wording and test what screen readers receive for both warnings and errors.

## Activity

    $ Set-Location filesure-cin-checker; git status --short; Get-Content src/Anatomy.tsx -Encoding utf8; rg -n -C 4 'faulty|\.anatomy ' src/styles.css; rg -n -C 3 'anatomy|faulty|AAA-0000|submitLines' tests/browser.mjs; rg -n 'segmentsFor\(|faulty|has an error' src tests
    warning: unable to access 'C:\Users\Alma/.config/git/ignore': Permission denied
    warning: unable to access 'C:\Users\Alma/.config/git/ignore': Permission denied
     M "ai-chats/CIN Checker Guidance.md"
    ?? "ai-chats/Build FileSure Replica.md"
    // Presentation only. Segments are sliced from the already-validated text using the
    // same 1-based positions the domain reports, so this adds no parsing rules of its own.
    export interface Segment {
      label: string
      value: string
      from: number
      to: number
      faulty?: boolean
    }
    
    const CIN_PARTS: [string, number, number][] = [
      ['Listing', 1, 1], ['Industry', 2, 6], ['State', 7, 8],
      ['Year', 9, 12], ['Type', 13, 15], ['Number', 16, 21],
    ]
    const LLPIN_PARTS: [string, number, number][] = [
      ['Prefix', 1, 3], ['Separator', 4, 4], ['Serial', 5, 8],
    ]
    
    /** Returns segments only when the text is the exact length the shape requires,
     *  because a shifted boundary would label the wrong characters. */
    export function segmentsFor(text: string, kind: string, faultyPositions: number[] = []): Segment[] | null {
      const parts = kind === 'CIN' && text.length === 21 ? CIN_PARTS
        : kind === 'LLPIN' && text.length === 8 ? LLPIN_PARTS
          : null
      if (!parts) return null
      return parts.map(([label, from, to]) => ({
        label, from, to,
        value: text.slice(from - 1, to),
        faulty: faultyPositions.some(position => position >= from && position <= to),
      }))
    }
    
    export function Anatomy({ segments, lineNumber }: { segments: Segment[], lineNumber: number }) {
      return <ol className="anatomy" aria-label={'Identifier segments on line ' + lineNumber}>
        {segments.map(segment =>
          <li key={segment.label} className={segment.faulty ? 'faulty' : undefined}>
            <span className="seg-label">{segment.label}</span>
            <span className="seg-value">{segment.value}</span>
            <span className="seg-pos">
              {segment.from === segment.to ? segment.from : segment.from + '\u2013' + segment.to}
            </span>
            {segment.faulty && <span className="sr-only">has an error</span>}
          </li>
        )}
      </ol>
    }
    439-  font-weight: 500;
    440-  color: var(--ink);
    441-  word-break: break-all;
    442-}
    443:.preview .anatomy { margin-top: 12px; }
    444-.preview-fields {
    445-  margin-top: 16px;
    446-  border-top: 1px solid var(--border);
    447-}
    --
    476-.stats span { font-size: 12px; color: var(--muted); }
    477-
    478-/* ---------------------------------------------------------------- anatomy */
    479-
    480:.anatomy {
    481-  display: flex;
    482-  flex-wrap: wrap;
    483-  gap: 6px;
    484-}
    485:.anatomy li {
    486-  display: grid;
    487-  grid-template-columns: auto auto;
    488-  grid-template-areas: 'label pos' 'value value';
    489-  gap: 0 8px;
    --
    491-  border: 1px solid var(--border);
    492-  border-radius: var(--r-control);
    493-  background: var(--surface-2);
    494-}
    495:.anatomy .seg-label {
    496-  grid-area: label;
    497-  font-size: 10px;
    498-  font-weight: 600;
    499-  letter-spacing: 0.06em;
    500-  text-transform: uppercase;
    501-  color: var(--muted);
    502-}
    503:.anatomy .seg-pos {
    504-  grid-area: pos;
    505-  font-size: 10px;
    506-  color: var(--muted);
    507-  font-family: var(--mono);
    508-}
    509:.anatomy .seg-value {
    510-  grid-area: value;
    511-  font-family: var(--mono);
    512-  font-size: 13px;
    513-  font-weight: 500;
    514-  color: var(--ink);
    515-}
    516:.anatomy li.faulty {
    517-  background: var(--error-bg);
    518-  border-color: var(--error-line);
    519-}
    520:.anatomy li.faulty .seg-value,
    521:.anatomy li.faulty .seg-label { color: var(--error); }
    522-.anatomy-row td { padding-top: 0 !important; }
    523-
    524-/* ---------------------------------------------------------------- results */
    525-
    --
    686-}
    687-.result-card dt { font-size: 12px; font-weight: 400; color: var(--muted); }
    688-.result-card dd { margin: 0; font-size: 13px; color: var(--ink); text-align: right; }
    689-.result-card dd small { font-size: 11px; }
    690:.result-card .anatomy { margin-top: 12px; }
    691-.result-card .issues { margin-top: 12px; }
    692-
    693-.no-matches {
    694-  padding: 32px 20px;
    --
    959-  .hide-sm { display: none; }
    960-  .header-inner { gap: 12px; height: 56px; }
    961-  .header-cta { padding: 8px 12px; font-size: 13px; }
    962-  .wordmark { font-size: 17px; }
    963:  .anatomy li { flex: 1 1 auto; }
    964-}
    965-
    966-@media (max-width: 430px) {
    967-  .cta-word {
    --
    1002-}
    1003-
    1004-@media (forced-colors: active) {
    1005-  .filters button[aria-pressed='true'] { border: 2px solid Highlight; }
    1006:  .badges span, .issues li, .trust, .anatomy li, .feature, .accordion-item { border: 1px solid CanvasText; }
    1007-  .intro::before { display: none; }
    1008-}
    6-
    7-const sample = [
    8-  'L17110MH1973PLC019786', 'U74999LH2021GOI011282', 'AAA-1234',
    9:  'U62011ZZ2020PTC123456', 'AAA-0000', 'AB-10000',
    10-].join('\n')
    11-const trust = 'This tool validates identifier formats and supported encoded values. It does not confirm issuance, registration or current status with the Ministry of Corporate Affairs (MCA). Historical reference coverage may be incomplete.'
    12-const server = await preview({ preview: { host: '127.0.0.1', port: 4173, open: false } })
    --
    187-  console.log('Overlapping warnings, ordered issues, raw text, historical notes and empty filter passed')
    188-
    189-  // Exercise the independent release fixtures on both result layouts.
    190:  const submitLines = async (lines, expected) => {
    191-    await input.fill(lines.join('\n'))
    192-    assert.equal(await entries.count(), 0)
    193-    await check.click()
    --
    205-    await check.click()
    206-    assert.deepEqual(await counts(), ['2','1','1','0'])
    207-    assert.match((await messages(0))[0], /non-breaking space \(U\+00A0\) at position 9/)
    208:    await submitLines(['L01631KA2010PTC096843','U74999RJ1856PLC000649','?', 'AAA–1234', 'AAA-１２３４'], [5,2,3,1])
    209-    assert.match((await messages(1))[0], /1856.*unusually early.*MCA/)
    210-    assert.match((await messages(2))[0], /Received 1 character\./)
    211-    assert.match((await messages(3))[0], /ASCII hyphen.*en dash/)
    --
    218-    assert.match(await page.locator('.accordion-panel:visible').innerText(), /Unavailable.*Unresolved[\s\S]*Not encoded.*Not applicable/)
    219-    await page.keyboard.press('Space')
    220-    assert.equal(await help.getAttribute('aria-expanded'), 'false')
    221:    await submitLines(['  l17110mh1973plc019786', '', 'AAA-2020', 'L17110MH1973PLC019786'], [3,3,0,0])
    222-    assert.deepEqual(await page.locator('.identifier').allInnerTexts(),
    223-      ['L17110MH1973PLC019786', 'AAA-2020', 'L17110MH1973PLC019786'])
    224-    assert.deepEqual(await page.locator('tbody th, .card-title h3').evaluateAll(
    --
    229-    assert.equal(await entries.count(), 0)
    230-    assert.equal(await input.inputValue(), sample)
    231-
    232:    await submitLines(['U12345ZZ9999XYZ123456', 'X17A10MH1973PLC01978B', 'U62011ZZ2099FLC000000',
    233-      'AAA-1234BBB-5678', 'U6201KA2020 PTC123456'], [5,0,5,1])
    234-    const domain = await entries.first().innerText()
    235-    for (const label of ['Company','Unlisted','Industry 12345','Registration 123456','Invalid under supported rules','Unavailable']) {
    --
    255-    await page.getByRole('button', {name: 'Show all results'}).click()
    256-    assert.equal(await entries.count(), 5)
    257-
    258:    await submitLines(['U85110CT2010SGC022089','U86100TS2023PTC178306','U35105OD2024PTC044956',
    259-      'U74999LH2021GOI011282','U40109UR2001SGC025867','U40101DN2022GOI005707',
    260-      'U46593JK2024PTC016378','L99999MH1863PLC000002','U00000WB1918PLC001406'], [9,9,0,1])
    261-    const states = ['Chhattisgarh','Telangana','Odisha','Ladakh','Uttarakhand',
    --
    267-    assert.match(await entries.last().innerText(), /Industry 00000/)
    268-
    269-    const unicode = ['AA😀-12O4','AAA–1234','АAA-1234','AAA-１２３４','AAſ-1234','<script>alert(1)</script>']
    270:    await submitLines(unicode, [6,0,6,0])
    271-    assert.deepEqual(await page.locator('.identifier').allTextContents(), unicode)
    272-    assert.match((await messages(0)).join(' '), /Position 3.*U\+1F600.*Position 7/)
    273-    for (const [i,code] of ['2013','0410','FF11','017F'].entries()) {
    274-      assert((await messages(i+1))[0].includes('U+'+code))
    275-    }
    276-    assert.equal(await entries.locator('script').count(), 0)
    277:    await submitLines(['AAA-1234\u200b','AAA-1234\u00a0','AAA-1234\ufeff'], [3,0,3,0])
    278-    for (const [i,code] of ['200B','00A0','FEFF'].entries()) assert((await messages(i))[0].includes('U+'+code))
    279-    console.log(width + 'px: release fixtures B–E and invisible suffixes passed')
    280-  }
    src\ResultsList.tsx:61:  const faulty = row.issues.map(issue => issue.position).filter((p): p is number => typeof p === 'number')
    src\ResultsList.tsx:62:  return segmentsFor(row.normalized, row.kind, faulty)
    src\Anatomy.tsx:8:  faulty?: boolean
    src\Anatomy.tsx:21:export function segmentsFor(text: string, kind: string, faultyPositions: number[] = []): Segment[] | null {
    src\Anatomy.tsx:29:    faulty: faultyPositions.some(position => position >= from && position <= to),
    src\Anatomy.tsx:36:      <li key={segment.label} className={segment.faulty ? 'faulty' : undefined}>
    src\Anatomy.tsx:42:        {segment.faulty && <span className="sr-only">has an error</span>}
    src\Content.tsx:14:  const segments = segmentsFor(row.normalized, row.kind) ?? []
    src\styles.css:516:.anatomy li.faulty {
    src\styles.css:520:.anatomy li.faulty .seg-value,
    src\styles.css:521:.anatomy li.faulty .seg-label { color: var(--error); }
    ✓ • 219ms

## Assistant

For `AAA-0000`, the checker correctly shows “Valid format” and “Needs review.” But the serial is highlighted red, and its screen-reader text says “has an error.” The segment display drops the distinction between warnings and errors. I’ll keep that distinction and leave the validation rules unchanged.

## Activity

    $ Set-Location filesure-cin-checker; rg -n 'warning|warn-|--error|\.error|\.sr-only|\.seg-' src/styles.css; Get-Content -Encoding utf8 tests/browser.mjs | Select-Object -Skip 100 -First 61; Get-Content -Encoding utf8 src/Content.tsx | Select-Object -First 32; Get-Content tsconfig.json
    30:  /* rust accent, used for section eyebrows and warnings */
    57:  --error: #b91c1c;
    58:  --error-bg: #fef2f2;
    59:  --error-line: #fecaca;
    60:  --warning: var(--rust-500);
    61:  --warning-bg: var(--rust-tint);
    62:  --warning-line: var(--rust-300);
    92:.sr-only {
    346:  background: var(--error-bg);
    347:  border: 1px solid var(--error-line);
    348:  color: var(--error);
    495:.anatomy .seg-label {
    503:.anatomy .seg-pos {
    509:.anatomy .seg-value {
    517:  background: var(--error-bg);
    518:  border-color: var(--error-line);
    520:.anatomy li.faulty .seg-value,
    521:.anatomy li.faulty .seg-label { color: var(--error); }
    558:.filters button:nth-child(3) svg { color: var(--error); }
    559:.filters button:nth-child(4) svg { color: var(--warning); }
    641:.badges .error { background: var(--error-bg); color: var(--error); }
    642:.badges .warning { background: var(--warning-bg); color: var(--warning); }
    653:.issues li.error { background: var(--error-bg); color: var(--error); }
    654:.issues li.warning { background: var(--warning-bg); color: var(--warning); }
    
      for (const [width, height] of [[1440,900], [1024,768], [768,1024], [390,844], [360,800]]) {
        await page.setViewportSize({ width, height })
        await page.evaluate(() => { document.activeElement.blur(); window.scrollTo(0, 0) })
        await layout()
        assert(await check.evaluate(el => el.getBoundingClientRect().bottom <= innerHeight))
        assert.match(await page.locator('.privacy').innerText(), /No MCA registry verification/)
        assert(await page.locator('.privacy').isVisible())
        assert.deepEqual(await page.locator('.example').allTextContents(), ['CIN ' + sample.split('\n')[0], 'LLPIN AAA-1234'])
        await shot('empty-' + width)
        await load.click()
        assert.equal(await input.inputValue(), sample)
        assert.equal(await countText(), '6 identifiers')
        assert.equal(await entries.count(), 0)
        await check.click()
        await page.locator('#results-heading:focus').waitFor()
        assert.equal(await entries.count(), 6)
        assert.equal(await page.locator('table').count(), width >= 960 ? 1 : 0)
        assert.equal(await page.locator('.trust p').innerText(), trust)
        assert.equal(await page.getByRole('complementary').count(), 0)
        assert.equal(await page.locator('thead th[scope=col]').count(), width >= 960 ? 8 : 0)
        assert.equal(await page.locator('article dt').count(), width >= 960 ? 0 : 30)
        assert.deepEqual(await counts(), ['6', '4', '2', '1'])
        assert.equal(await entries.locator('.field-source').count(), 2)
        for (const i of [3, 5]) {
          assert.match(await entries.nth(i).locator('.field-source').innerText(), /fields from input only.*Unverified/)
        }
        assert.equal(await page.locator('#totals').textContent(), '6 checked, 4 valid, 2 invalid, 1 needs review.')
        assert.match(await entries.first().innerText(), /019786/)
        assert.match(await entries.nth(1).innerText(), /Ladakh/)
        assert.match(await entries.nth(2).innerText(), /Not encoded/)
        assert.equal((await entries.nth(2).innerText()).match(/Not applicable/g)?.length, 2)
        assert.equal((await entries.nth(2).innerText()).match(/Not encoded/g)?.length, 2)
        assert.match(await entries.nth(2).innerText(), /Valid format/)
        assert.match(await entries.nth(3).innerText(), /Invalid under supported rules/)
        assert.match(await entries.nth(4).innerText(), /Needs review/)
        assert.match(await entries.nth(5).innerText(), /Invalid format/)
        assert.equal(await entries.nth(5).locator('.warning').count(), 0)
        assert.match(await entries.nth(5).innerText(), /position 4.*position 3/)
        assert.doesNotMatch(await entries.nth(5).innerText(), /Serial/)
        await layout()
        await shot('results-' + width)
        await page.keyboard.press('Tab')
        assert(await visibleFocus(filters.first()))
        await page.keyboard.press('Tab')
        await page.keyboard.press('Space')
        assert.equal(await entries.count(), 4)
        for (const [i, lines] of [[1, [1,2,3,5]], [2, [4,6]], [3, [5]], [0, [1,2,3,4,5,6]]]) {
          await filters.nth(i).click()
          assert.equal(await filters.nth(i).getAttribute('aria-pressed'), 'true')
          assert.deepEqual(await counts(), ['6', '4', '2', '1'])
          const displayed = await page.locator('tbody th, .card-title h3').allInnerTexts()
          assert.deepEqual(displayed.map(v => Number(v.replace('Line ', ''))), lines)
        }
        await input.fill('x'.repeat(100000) + '\n<script>window.testInjected=true</script>')
        assert.equal(await entries.count(), 0)
        await check.click()
        assert.equal(await entries.count(), 2)
        assert.equal((await page.locator('.identifier').first().innerText()).length, 80)
        assert.match(await entries.first().innerText(), /100000/)
        assert.equal((await input.inputValue()).split('\n')[0].length, 100000)
    import { useId, useMemo, useState, type ReactNode } from 'react'
    import { processBatch } from './domain/processBatch'
    import { kolkataYear } from './utils/date'
    import { Anatomy, segmentsFor } from './Anatomy'
    import { Icon } from './Icon'
    
    /* ------------------------------------------------------------------ preview */
    
    const PREVIEW = 'L17110MH1973PLC019786'
    
    /** The preview is produced by the real engine, so nothing here is hand-written data. */
    export function PreviewCard() {
      const row = useMemo(() => processBatch(PREVIEW, kolkataYear()).rows[0]!, [])
      const segments = segmentsFor(row.normalized, row.kind) ?? []
      const { listing, state, year, companyType, industry, registration } = row.fields
    
      return <div className="preview" role="group" aria-labelledby="preview-title">
        <p className="caps" id="preview-title">What you get back</p>
    
        <p className="preview-id"><code>{row.normalized}</code></p>
        <Anatomy segments={segments} lineNumber={row.lineNumber} />
    
        <dl className="preview-fields">
          <div><dt>Entity</dt><dd>Company</dd></div>
          <div><dt>Listing</dt><dd>{listing}</dd></div>
          <div><dt>State</dt><dd>{state}</dd></div>
          <div><dt>Year</dt><dd>{year}</dd></div>
          <div><dt>Type</dt><dd>{companyType}</dd></div>
          <div><dt>Industry</dt><dd><code>{industry}</code></dd></div>
          <div><dt>Registration</dt><dd><code>{registration}</code></dd></div>
        </dl>
    
    {
      "compilerOptions": {
        "target": "ES2022",
        "module": "ESNext",
        "moduleResolution": "Bundler",
        "jsx": "react-jsx",
        "strict": true,
        "noUncheckedIndexedAccess": true,
        "noUnusedLocals": true,
        "noUnusedParameters": true,
        "verbatimModuleSyntax": true,
        "skipLibCheck": true,
        "noEmit": true
      },
      "include": ["src", "tests"]
    }
    ✓ • 230ms

## Activity

    $ Set-Location filesure-cin-checker; Get-Content tests/browser.mjs -Encoding utf8 | Select-Object -Skip 168 -First 27; rg -n '\.warning|\.error' tests/browser.mjs; Get-Content src/styles.css | Select-Object -Skip 478 -First 45
    
      await input.fill('U62011ZZ2099FLC000000\n\nX17A10MH1973PLC01978B\n  abc-12o4\t\nU22211PN1872PTC000006')
      await check.click()
      assert.deepEqual(await counts(), ['4','1','3','1'])
      assert.equal(await entries.first().locator('.issues li').count(), 4)
      assert.equal(await entries.first().locator('.badges span').count(), 2)
      assert.equal(await entries.nth(1).locator('.issues li').count(), 3)
      assert.equal(await entries.nth(2).locator('.identifier').textContent(), '  abc-12o4\t')
      assert.match(await entries.last().innerText(), /Pune jurisdiction/)
      await filters.last().click()
      assert.equal(await entries.count(), 1)
      assert.match(await entries.first().innerText(), /Invalid under supported rules/)
      await input.fill('AAA-1234')
      await check.click()
      await filters.nth(2).click()
      assert.equal(await entries.count(), 0)
      await page.getByRole('button', { name: 'Show all results' }).click()
      assert.equal(await entries.count(), 1)
      console.log('Overlapping warnings, ordered issues, raw text, historical notes and empty filter passed')
    
      // Exercise the independent release fixtures on both result layouts.
      const submitLines = async (lines, expected) => {
        await input.fill(lines.join('\n'))
        assert.equal(await entries.count(), 0)
        await check.click()
        await page.locator('#results-heading:focus').waitFor()
        assert.deepEqual(await counts(), expected.map(String))
    138:    assert.equal(await entries.nth(5).locator('.warning').count(), 0)
    408:              row.querySelectorAll('.issues .error').length !== errorCount) {
    
    .anatomy {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .anatomy li {
      display: grid;
      grid-template-columns: auto auto;
      grid-template-areas: 'label pos' 'value value';
      gap: 0 8px;
      padding: 5px 9px;
      border: 1px solid var(--border);
      border-radius: var(--r-control);
      background: var(--surface-2);
    }
    .anatomy .seg-label {
      grid-area: label;
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--muted);
    }
    .anatomy .seg-pos {
      grid-area: pos;
      font-size: 10px;
      color: var(--muted);
      font-family: var(--mono);
    }
    .anatomy .seg-value {
      grid-area: value;
      font-family: var(--mono);
      font-size: 13px;
      font-weight: 500;
      color: var(--ink);
    }
    .anatomy li.faulty {
      background: var(--error-bg);
      border-color: var(--error-line);
    }
    .anatomy li.faulty .seg-value,
    .anatomy li.faulty .seg-label { color: var(--error); }
    .anatomy-row td { padding-top: 0 !important; }
    
    ✓ • 184ms

## Activity

    file changes: Completed · 1 changes
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\tests\browser.mjs
    @@ -136,2 +136,6 @@
         assert.match(await entries.nth(4).innerText(), /Needs review/)
    +    const zeroSerial = await entries.nth(4).locator('.anatomy').ariaSnapshot()
    +    assert.match(zeroSerial, /Serial.*Needs review/i)
    +    assert.doesNotMatch(zeroSerial, /error/i)
    +    assert.doesNotMatch(await entries.nth(2).locator('.anatomy').ariaSnapshot(), /needs review|error/i)
         assert.match(await entries.nth(5).innerText(), /Invalid format/)
    @@ -233,2 +237,8 @@
           'AAA-1234BBB-5678', 'U6201KA2020 PTC123456'], [5,0,5,1])
    +    const mixed = await entries.nth(2).locator('.anatomy').ariaSnapshot()
    +    assert.match(mixed, /State.*Error/i)
    +    assert.match(mixed, /Year.*Error/i)
    +    assert.match(mixed, /Type.*Needs review/i)
    +    assert.match(mixed, /Number.*Needs review/i)
    +    assert.match(await entries.nth(1).locator('.anatomy').ariaSnapshot(), /Industry.*Error/i)
         const domain = await entries.first().innerText()

## Activity

    $ Set-Location filesure-cin-checker; npm.cmd run test:browser
    
    > filesure-cin-checker@0.1.0 test:browser
    > node tests/browser.mjs
    
    Browser 159.0.8154.113
    Initial local requests /, fonts/geist.woff2, fonts/geist-mono.woff2, assets/index-RmZeTdrv.js, assets/index-Cs1_sJf4.css, checker.svg
    Initial, focus order, keyboard submit, blank, Unicode and clear passed
    node:internal/modules/run_main:107
        triggerUncaughtException(
        ^
    
    AssertionError [ERR_ASSERTION]: The input did not match the regular expression /Serial.*Needs review/i. Input:
    
    '- list "Identifier segments on line 5":\n' +
      '  - listitem: Prefix AAA 1–3\n' +
      '  - listitem: Separator - 4\n' +
      '  - listitem: Serial 0000 5–8 has an error'
    
        at file:///C:/Users/Alma/OneDrive/Desktop/CIN-CHECKER/filesure-cin-checker/tests/browser.mjs:138:12 {
      generatedMessage: true,
      code: 'ERR_ASSERTION',
      actual: '- list "Identifier segments on line 5":\n' +
        '  - listitem: Prefix AAA 1–3\n' +
        '  - listitem: Separator - 4\n' +
        '  - listitem: Serial 0000 5–8 has an error',
      expected: /Serial.*Needs review/i,
      operator: 'match',
      diff: 'simple'
    }
    
    Node.js v24.9.0
    ✗ (1) • 3.13s

## Activity

    file changes: Completed · 3 changes
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\src\Anatomy.tsx
    @@ -1 +1,3 @@
    +import type { Result } from './domain/validateIdentifier'
    +
     // Presentation only. Segments are sliced from the already-validated text using the
    @@ -7,3 +9,3 @@
       to: number
    -  faulty?: boolean
    +  severity?: 'warning' | 'error'
     }
    @@ -20,3 +22,3 @@
      *  because a shifted boundary would label the wrong characters. */
    -export function segmentsFor(text: string, kind: string, faultyPositions: number[] = []): Segment[] | null {
    +export function segmentsFor(text: string, kind: string, issues: Result['issues'] = []): Segment[] | null {
       const parts = kind === 'CIN' && text.length === 21 ? CIN_PARTS
    @@ -25,9 +27,15 @@
       if (!parts) return null
    -  return parts.map(([label, from, to]) => ({
    -    label, from, to,
    -    value: text.slice(from - 1, to),
    -    faulty: faultyPositions.some(position => position >= from && position <= to),
    -  }))
    +  return parts.map(([label, from, to]) => {
    +    let severity: Segment['severity']
    +    for (const { position, category } of issues) {
    +      if (position === undefined || position < from || position > to) continue
    +      severity = category === 'warning' ? 'warning' : 'error'
    +      if (severity === 'error') break
    +    }
    +    return { label, from, to, value: text.slice(from - 1, to), severity }
    +  })
     }
     
    +const statusLabels = { warning: 'Needs review', error: 'Error' }
    +
     export function Anatomy({ segments, lineNumber }: { segments: Segment[], lineNumber: number }) {
    @@ -35,4 +43,6 @@
         {segments.map(segment =>
    -      <li key={segment.label} className={segment.faulty ? 'faulty' : undefined}>
    -        <span className="seg-label">{segment.label}</span>
    +      <li key={segment.label} className={segment.severity}>
    +        <span className="seg-label">
    +          {segment.label}{segment.severity && ' · ' + statusLabels[segment.severity]}
    +        </span>
             <span className="seg-value">{segment.value}</span>
    @@ -41,3 +51,2 @@
             </span>
    -        {segment.faulty && <span className="sr-only">has an error</span>}
           </li>
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\src\ResultsList.tsx
    @@ -60,4 +60,3 @@
       if (shifted) return null
    -  const faulty = row.issues.map(issue => issue.position).filter((p): p is number => typeof p === 'number')
    -  return segmentsFor(row.normalized, row.kind, faulty)
    +  return segmentsFor(row.normalized, row.kind, row.issues)
     }
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\src\styles.css
    @@ -515,3 +515,4 @@
     }
    -.anatomy li.faulty {
    +.anatomy li.error {
    +  color: var(--error);
       background: var(--error-bg);
    @@ -519,4 +520,8 @@
     }
    -.anatomy li.faulty .seg-value,
    -.anatomy li.faulty .seg-label { color: var(--error); }
    +.anatomy li.warning {
    +  color: var(--warning);
    +  background: var(--warning-bg);
    +  border-color: var(--warning-line);
    +}
    +.anatomy li:is(.error, .warning) :is(.seg-value, .seg-label) { color: inherit; }
     .anatomy-row td { padding-top: 0 !important; }

## Activity

    $ Set-Location filesure-cin-checker; npm.cmd run build; if ($LASTEXITCODE -eq 0) {npm.cmd test}; git diff --check -- src tests
    
    > filesure-cin-checker@0.1.0 build
    > npm run typecheck && vite build
    
    
    > filesure-cin-checker@0.1.0 typecheck
    > tsc --noEmit
    
    vite v7.3.8 building client environment for production...
    transforming...
    ✓ 42 modules transformed.
    rendering chunks...
    computing gzip size...
    dist/index.html                   0.92 kB │ gzip:  0.48 kB
    dist/assets/index-bjcjNxh7.css   20.25 kB │ gzip:  4.80 kB
    dist/assets/index-C_Lq-HKl.js   260.87 kB │ gzip: 82.32 kB
    ✓ built in 831ms
    
    > filesure-cin-checker@0.1.0 test
    > vitest run
    
    
     RUN  v4.1.12 C:/Users/Alma/OneDrive/Desktop/CIN-CHECKER/filesure-cin-checker
    
    
     Test Files  2 passed (2)
          Tests  166 passed (166)
       Start at  23:00:59
       Duration  507ms (transform 200ms, setup 0ms, import 313ms, tests 143ms, environment 0ms)
    
    ✓ • 5.08s

## Assistant

The new test reproduced the exact phrase “Serial 0000 5–8 has an error” before the fix. The updated display gives each affected segment a visible “Needs review” or “Error” label. The build and all 166 unit tests passed. I’m checking the new labels in Chrome and testing their contrast.

## Activity

    $ Set-Location filesure-cin-checker; git diff --stat -- src tests; git diff -- src/Anatomy.tsx; git status --short
     filesure-cin-checker/src/Anatomy.tsx     | 29 +++++++++++++++++++----------
     filesure-cin-checker/src/ResultsList.tsx |  3 +--
     filesure-cin-checker/src/styles.css      | 11 ++++++++---
     filesure-cin-checker/tests/browser.mjs   | 10 ++++++++++
     4 files changed, 38 insertions(+), 15 deletions(-)
    diff --git a/filesure-cin-checker/src/Anatomy.tsx b/filesure-cin-checker/src/Anatomy.tsx
    index 8ec55ef..de5f3c2 100644
    --- a/filesure-cin-checker/src/Anatomy.tsx
    +++ b/filesure-cin-checker/src/Anatomy.tsx
    @@ -1,3 +1,5 @@
    +import type { Result } from './domain/validateIdentifier'
    +
     // Presentation only. Segments are sliced from the already-validated text using the
     // same 1-based positions the domain reports, so this adds no parsing rules of its own.
     export interface Segment {
    @@ -5,7 +7,7 @@ export interface Segment {
       value: string
       from: number
       to: number
    -  faulty?: boolean
    +  severity?: 'warning' | 'error'
     }
    
     const CIN_PARTS: [string, number, number][] = [
    @@ -18,28 +20,35 @@ const LLPIN_PARTS: [string, number, number][] = [
    
     /** Returns segments only when the text is the exact length the shape requires,
      *  because a shifted boundary would label the wrong characters. */
    -export function segmentsFor(text: string, kind: string, faultyPositions: number[] = []): Segment[] | null {
    +export function segmentsFor(text: string, kind: string, issues: Result['issues'] = []): Segment[] | null {
       const parts = kind === 'CIN' && text.length === 21 ? CIN_PARTS
         : kind === 'LLPIN' && text.length === 8 ? LLPIN_PARTS
           : null
       if (!parts) return null
    -  return parts.map(([label, from, to]) => ({
    -    label, from, to,
    -    value: text.slice(from - 1, to),
    -    faulty: faultyPositions.some(position => position >= from && position <= to),
    -  }))
    +  return parts.map(([label, from, to]) => {
    +    let severity: Segment['severity']
    +    for (const { position, category } of issues) {
    +      if (position === undefined || position < from || position > to) continue
    +      severity = category === 'warning' ? 'warning' : 'error'
    +      if (severity === 'error') break
    +    }
    +    return { label, from, to, value: text.slice(from - 1, to), severity }
    +  })
     }
    
    +const statusLabels = { warning: 'Needs review', error: 'Error' }
    +
     export function Anatomy({ segments, lineNumber }: { segments: Segment[], lineNumber: number }) {
       return <ol className="anatomy" aria-label={'Identifier segments on line ' + lineNumber}>
         {segments.map(segment =>
    -      <li key={segment.label} className={segment.faulty ? 'faulty' : undefined}>
    -        <span className="seg-label">{segment.label}</span>
    +      <li key={segment.label} className={segment.severity}>
    +        <span className="seg-label">
    +          {segment.label}{segment.severity && ' · ' + statusLabels[segment.severity]}
    +        </span>
             <span className="seg-value">{segment.value}</span>
             <span className="seg-pos">
               {segment.from === segment.to ? segment.from : segment.from + '\u2013' + segment.to}
             </span>
    -        {segment.faulty && <span className="sr-only">has an error</span>}
           </li>
         )}
       </ol>
    warning: unable to access 'C:\Users\Alma/.config/git/ignore': Permission denied
    warning: unable to access 'C:\Users\Alma/.config/git/ignore': Permission denied
     M "ai-chats/CIN Checker Guidance.md"
     M src/Anatomy.tsx
     M src/ResultsList.tsx
     M src/styles.css
     M tests/browser.mjs
    ?? "ai-chats/Build FileSure Replica.md"
    ✓ • 389ms

## Activity

    $ Set-Location filesure-cin-checker; node tests/scan.mjs
    1440 empty {"axe":"4.11.1","pass":42,"review":["color-contrast"],"violations":[]}
    1440 error {"axe":"4.11.1","pass":42,"review":["color-contrast"],"violations":[]}
    1440 sample {"axe":"4.11.1","pass":48,"review":["color-contrast"],"violations":[]}
    normal 324 SPAN.seg-pos 4.652 below 0
    []
    large 10 SPAN. 3.455 below 0
    []
    min control height 30.578125
    rendered fg/bg [
      [ '.primary', '14px', 'rgb(255, 255, 255)', 'rgb(134, 77, 148)' ],
      [ 'h1 span', '36px', 'rgb(168, 96, 185)', 'rgba(0, 0, 0, 0)' ],
      [ '.success', '12px', 'rgb(21, 128, 61)', 'rgb(236, 253, 243)' ],
      [ '.error', '12px', 'rgb(185, 28, 28)', 'rgb(254, 242, 242)' ],
      [ '.warning', '12px', 'rgb(167, 87, 7)', 'rgb(255, 246, 237)' ],
      [ '#hint', '13px', 'rgb(107, 110, 120)', 'rgba(0, 0, 0, 0)' ],
      [ 'textarea', '14px', 'rgb(25, 40, 57)', 'rgb(255, 255, 255)' ],
      [
        '.filters [aria-pressed=true]',
        '14px',
        'rgb(134, 77, 148)',
        'rgb(246, 239, 248)'
      ]
    ]
    AX [
      [ 'region', 'Results', undefined, undefined ],
      [
        'heading',
        'Results',
        '6 checked, 4 valid, 2 invalid, 1 needs review.',
        undefined
      ],
      [ 'status', '', undefined, 'polite' ],
      [
        'table',
        'Checked identifiers by source line',
        undefined,
        undefined
      ],
      [ 'StaticText', 'Results', undefined, undefined ],
      [
        'textbox',
        'Enter identifiers',
        'One CIN or LLPIN per line',
        undefined
      ],
      [ 'status', '', undefined, undefined ],
      [ 'InlineTextBox', 'Results', undefined, undefined ],
      [ 'StaticText', 'Enter identifiers', undefined, undefined ],
      [ 'InlineTextBox', 'Enter identifiers', undefined, undefined ]
    ]
    1440 no matches {"axe":"4.11.1","pass":44,"review":["color-contrast"],"violations":[]}
    360 empty {"axe":"4.11.1","pass":43,"review":["color-contrast"],"violations":[]}
    360 error {"axe":"4.11.1","pass":43,"review":["color-contrast"],"violations":[]}
    360 sample {"axe":"4.11.1","pass":44,"review":["color-contrast"],"violations":[]}
    normal 379 SPAN.seg-pos 4.652 below 0
    []
    large 12 SPAN. 3.440 below 0
    []
    min control height 30.578125
    360 no matches {"axe":"4.11.1","pass":44,"review":["color-contrast"],"violations":[]}
    contrast 390
    normal 374 SPAN. 4.618 below 0
    []
    large 12 SPAN. 3.417 below 0
    []
    contrast 768
    normal 348 SPAN.seg-pos 4.652 below 0
    []
    large 10 SPAN. 3.446 below 0
    []
    contrast 1024
    normal 343 SPAN.seg-pos 4.652 below 0
    []
    large 10 SPAN. 3.523 below 0
    []
    ✓ • 6.83s

## Activity

    $ Set-Location filesure-cin-checker; npm.cmd run test:browser
    
    > filesure-cin-checker@0.1.0 test:browser
    > node tests/browser.mjs
    
    Browser 159.0.8154.113
    Initial local requests /, fonts/geist.woff2, fonts/geist-mono.woff2, assets/index-C_Lq-HKl.js, assets/index-bjcjNxh7.css, checker.svg
    Initial, focus order, keyboard submit, blank, Unicode and clear passed
    1440px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    1024px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    768px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    390px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    360px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    Overlapping warnings, ordered issues, raw text, historical notes and empty filter passed
    360px: release fixtures B–E and invisible suffixes passed
    1440px: release fixtures B–E and invisible suffixes passed
    Duplicates, source lines, 50/51, keyboard paging, filter reset and final-page edit passed
    Large paste followed by select-all and deletion cleared the submitted value
    10,000 valid CINs: Check to settled first page in ms [ 86.6, 66.3, 70.5 ]
    valid: all 200 pages verified in order
    10,000 malformed CINs: Check to settled first page in ms [ 92.1, 73.9, 68.7 ]
    malformed: all 200 pages verified in order
    Unexpected or post-load requests: 0
    No action requests, console output, page errors, URL changes or browser storage. Reload empty.
    ✓ • 25.04s

## Assistant

The accessibility issue was **warnings being incorrectly presented as errors to screen-reader users.**

For example, `AAA-0000` is structurally valid but needs review.

| | Before | After |
|---|---|---|
| Verdict | Valid format | Valid format |
| Serial highlight | 🔴 Red | 🟠 Amber |
| Screen-reader text | Has an error | Needs review |

**I've fixed it locally.** Genuine errors still appear in red, and warnings have their own visible text labels.

Verification passed:
- All 166 unit tests
- Desktop and mobile browser tests
- Eight automated accessibility scans with zero violations
- New regression tests for warning and error labels

The validation logic remains unchanged. The fix hasn't been deployed to Vercel yet.

## User

Lets build the remaining features

## Assistant

I’ll build the remaining PRD enhancements, including duplicate tracking, filtered CSV export, copying a cleaned column, and the expanded sample. I’ll also check how they work alongside the local accessibility fix.

## Activity

    $ Set-Location filesure-cin-checker; git status --short; Get-Content -Encoding utf8 src/Results.tsx,src/App.tsx,src/domain/processBatch.ts; Get-Content -Encoding utf8 tests/browser.mjs | Select-Object -Skip 180; rg -n -i 'sample|duplicate|export|clipboard|copy|filters|six|4 valid|2 invalid' src README.md ../README.md tests/*.ts; Get-Content src/styles.css | Select-Object -Skip 530 -First 90
    warning: unable to access 'C:\Users\Alma/.config/git/ignore': Permission denied
    warning: unable to access 'C:\Users\Alma/.config/git/ignore': Permission denied
     M "ai-chats/CIN Checker Guidance.md"
     M src/Anatomy.tsx
     M src/ResultsList.tsx
     M src/styles.css
     M tests/browser.mjs
    ?? "ai-chats/Build FileSure Replica.md"
    import { useEffect, useMemo, useRef, useState } from 'react'
    import { flushSync } from 'react-dom'
    import { type processBatch, statusOf } from './domain/processBatch'
    import { Icon } from './Icon'
    import { ResultsList } from './ResultsList'
    
    export type Batch = ReturnType<typeof processBatch>
    const pageSize = 50
    const filters = {
      total: 'All',
      valid: 'Valid',
      invalid: 'Invalid',
      needsReview: 'Needs review',
    }
    type Filter = keyof typeof filters
    const number = (value: number) => value.toLocaleString('en-IN')
    
    export function Results({ batch }: { batch: Batch }) {
      const [filter, setFilter] = useState<Filter>('total')
      const [page, setPage] = useState(1)
      const heading = useRef<HTMLHeadingElement>(null)
      const range = useRef<HTMLParagraphElement>(null)
      const { rows, summary } = batch
    
      useEffect(() => {
        setPage(1)
        setFilter('total')
        heading.current?.focus({ preventScroll: true })
        heading.current?.scrollIntoView({ block: 'start' })
      }, [batch])
    
      const matches = useMemo(() => filter === 'total' ? rows : rows.filter(row => {
        const status = statusOf(row)
        return filter === 'invalid' ? !status.valid : status[filter]
      }), [rows, filter])
    
      const pages = Math.ceil(matches.length / pageSize)
      const start = (page - 1) * pageSize
      const visible = matches.slice(start, start + pageSize)
    
      function changeFilter(next: Filter) {
        setFilter(next)
        setPage(1)
      }
    
      function changePage(next: number) {
        // Focus and scroll against the new range, including on a short final page.
        flushSync(() => setPage(next))
        range.current?.focus({ preventScroll: true })
        range.current?.scrollIntoView({ block: 'start' })
      }
    
      return <section className="results" aria-labelledby="results-heading">
        <div className="shell">
        <h2 id="results-heading" tabIndex={-1} ref={heading} aria-describedby="totals">Results</h2>
        <span id="totals" className="sr-only">
          {number(summary.total)} checked, {number(summary.valid)} valid, {number(summary.invalid)} invalid,{' '}
          {number(summary.needsReview)} {summary.needsReview === 1 ? 'needs' : 'need'} review.
        </span>
        <div className="filters" role="group" aria-label="Filter results">
          {(Object.keys(filters) as Filter[]).map(key =>
            <button type="button" key={key} aria-pressed={filter === key} onClick={() => changeFilter(key)}>
              {key !== 'total' && <Icon name={key === 'valid' ? 'check' : key === 'invalid' ? 'error' : 'warning'} />}
              {filters[key]} <strong>{number(summary[key])}</strong>
            </button>
          )}
        </div>
        {summary.needsReview > 0 && <p className="overlap">Needs review can include both valid and invalid identifiers.</p>}
        <div className="trust" role="note">
          <Icon name="info" />
          <div><strong>Format check only</strong>
            <p>This tool validates identifier formats and supported encoded values. It does not confirm issuance, registration or current status with the Ministry of Corporate Affairs (MCA). Historical reference coverage may be incomplete.</p>
          </div>
        </div>
    
        <p className="range" ref={range} tabIndex={-1} role="status" aria-atomic="true">
          {filters[filter]} · {matches.length
            ? 'Showing ' + number(start + 1) + '–' + number(start + visible.length) + ' of ' + number(matches.length)
            : 'No matching identifiers'}
        </p>
        {matches.length ? <ResultsList rows={visible} /> :
          <div className="no-matches">
            <p>No identifiers match this filter.</p>
            <button type="button" onClick={() => {
              changeFilter('total')
              heading.current?.focus()
            }}>Show all results</button>
          </div>}
        {pages > 1 && <nav className="pagination" aria-label="Result pages">
          <button aria-label="First page" disabled={page === 1} onClick={() => changePage(1)}><Icon name="first" /></button>
          <button disabled={page === 1} onClick={() => changePage(page - 1)}>Previous</button>
          <span>Page {page} of {pages}</span>
          <button disabled={page === pages} onClick={() => changePage(page + 1)}>Next</button>
          <button aria-label="Last page" disabled={page === pages} onClick={() => changePage(pages)}><Icon name="last" /></button>
        </nav>}
        </div>
      </section>
    }
    import { useRef, useState, type ClipboardEvent, type FormEvent } from 'react'
    import { processBatch } from './domain/processBatch'
    import { kolkataYear } from './utils/date'
    import { Icon } from './Icon'
    import { Results } from './Results'
    import { SiteHeader } from './SiteHeader'
    import { SiteFooter } from './SiteFooter'
    import { PreviewCard, WhatYouGet, HowItWorks, Faq, FormatGuide } from './Content'
    
    const sample = [
      'L17110MH1973PLC019786',
      'U74999LH2021GOI011282',
      'AAA-1234',
      'U62011ZZ2020PTC123456',
      'AAA-0000',
      'AB-10000',
    ].join('\n')
    
    const examples = [['CIN', 'L17110MH1973PLC019786'], ['LLPIN', 'AAA-1234']] as const
    
    // Facts about this tool's own reference data, not registry statistics.
    const stats = [
      ['21 + 8', 'Characters in a CIN and an LLPIN'],
      ['43', 'Jurisdiction codes, historical included'],
      ['12', 'Company type codes decoded'],
    ]
    
    // Count lines containing something besides ASCII spaces and tabs.
    // Unicode whitespace remains significant, just as it does in processBatch.
    function countEntries(text: string) {
      return text.match(/[^\r\n \t][^\r\n]*/g)?.length ?? 0
    }
    
    export default function App() {
      const [text, setText] = useState('')
      const [batch, setBatch] = useState<ReturnType<typeof processBatch> | null>(null)
      const [error, setError] = useState('')
      const input = useRef<HTMLTextAreaElement>(null)
      const count = countEntries(text)
    
      function edit(value: string) {
        setText(value)
        setBatch(null)
        setError('')
      }
    
      function replaceInput(value: string) {
        edit(value)
        input.current?.focus()
        input.current?.setSelectionRange(0, 0)
        if (input.current) input.current.scrollTop = 0
      }
    
      function appendExample(value: string) {
        const separator = text && !text.endsWith('\n') ? '\n' : ''
        edit(text + separator + value)
        input.current?.focus()
      }
    
      function pasteBatch(event: ClipboardEvent<HTMLTextAreaElement>) {
        // Chrome can process long multiline insertions one line at a time.
        // Apply large pastes in one edit, preserving the text outside the selection.
        const pasted = event.clipboardData.getData('text/plain')
        if (pasted.length < 4096 || !/[\r\n]/.test(pasted)) return
        event.preventDefault()
        const field = event.currentTarget
        field.setRangeText(pasted, field.selectionStart, field.selectionEnd, 'end')
        // setRangeText does not fire input. Let React track this edit so a later
        // deletion back to the pre-paste value is also recognized as a change.
        field.dispatchEvent(new Event('input', { bubbles: true }))
      }
    
      function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        try {
          const result = processBatch(text, kolkataYear())
          if (result.summary.total > 0) {
            setBatch(result)
            setError('')
            return
          }
          setError('Enter at least one CIN or LLPIN to check.')
        } catch {
          setError("We couldn't process this batch. Please try a smaller batch.")
        }
        setBatch(null)
        input.current?.focus()
      }
    
      return <>
        <SiteHeader />
        <main>
          <section className="intro" aria-labelledby="title">
            <div className="shell hero">
              <div className="hero-copy">
                <header>
                  <span className="eyebrow">
                    <span className="dot" aria-hidden="true" />
                    Free tool <span aria-hidden="true">·</span> No account required
                  </span>
                  <h1 id="title">Check a CIN or LLPIN, <span>free.</span></h1>
                  <p className="lede">
                    Paste a column of Indian company and LLP identifiers. Each one is checked
                    character by character and read out field by field, with the exact position
                    of anything that is wrong.
                  </p>
                </header>
    
                <form onSubmit={submit} autoComplete="off">
                  <div className="form-heading">
                    <div>
                      <label htmlFor="identifiers">Enter identifiers</label>
                      <p id="hint">One CIN or LLPIN per line</p>
                    </div>
                    <button type="button" className="sample" onClick={() => replaceInput(sample)}>
                      <Icon name="sample" /> Try sample
                    </button>
                  </div>
                  <textarea id="identifiers" ref={input} value={text} spellCheck={false} onPaste={pasteBatch}
                    autoCapitalize="off" autoCorrect="off" autoComplete="off"
                    aria-invalid={!!error} aria-describedby={error ? 'hint input-error' : 'hint'}
                    placeholder="Paste identifiers here…" onChange={event => edit(event.target.value)} />
                  {error && <p id="input-error" role="alert"><Icon name="error" />{error}</p>}
                  <div className="actions">
                    <output htmlFor="identifiers" aria-live="off">
                      <Icon name="list" /> {count.toLocaleString('en-IN')} {count === 1 ? 'identifier' : 'identifiers'}
                    </output>
                    <button type="button" className="clear" onClick={() => replaceInput('')}>
                      <Icon name="clear" /> Clear
                    </button>
                    <button type="submit" className="primary">Check identifiers <Icon name="arrow" /></button>
                  </div>
                </form>
    
                <div className="examples">
                  <span>Examples</span>
                  {examples.map(([kind, value]) =>
                    <button type="button" key={value} className="example" onClick={() => appendExample(value)}>
                      {kind} <code>{value}</code>
                    </button>
                  )}
                </div>
                <p className="privacy">
                  <Icon name="shield" /> Checked in your browser. No uploads, storage or logging. No MCA registry verification.
                </p>
              </div>
    
              <PreviewCard />
            </div>
    
            <div className="shell">
              <ul className="stats">
                {stats.map(([figure, label]) =>
                  <li key={label}><strong>{figure}</strong><span>{label}</span></li>
                )}
              </ul>
            </div>
          </section>
    
          {batch && <Results batch={batch} />}
    
          <WhatYouGet />
          <HowItWorks />
          <Faq />
          <FormatGuide />
        </main>
        <SiteFooter />
      </>
    }
    import { validateIdentifier, type Result } from './validateIdentifier'
    
    export function statusOf(row: Result) {
      return {
        valid: !row.issues.some(issue => issue.category !== 'warning'),
        needsReview: row.issues.some(issue => issue.category === 'warning'),
      }
    }
    
    function normalize(line: string): string {
      let start = 0
      let end = line.length
      while (start < end && (line[start] === ' ' || line[start] === '\t')) start++
      while (end > start && (line[end - 1] === ' ' || line[end - 1] === '\t')) end--
      return line.slice(start, end).replace(/[a-z]/g, letter => letter.toUpperCase())
    }
    
    function processLine(original: string, normalized: string, lineNumber: number, year: number) {
      // Bound the preview and positional checks while counting the full line.
      const characters: string[] = []
      let length = 0
      for (const char of normalized) {
        if (length < 80) characters.push(char)
        length++
      }
      const preview = characters.join('')
      return {
        lineNumber, original, normalized, length, preview,
        ...validateIdentifier(characters, length, year, normalized),
      }
    }
    
    export function processBatch(input: string, currentYear: number) {
      const rows: ReturnType<typeof processLine>[] = []
      let invalid = 0
      let needsReview = 0
      input.split(/\r\n?|\n/).forEach((original, index) => {
        const normalized = normalize(original)
        if (!normalized) return
        const row = processLine(original, normalized, index + 1, currentYear)
        rows.push(row)
        const status = statusOf(row)
        if (!status.valid) invalid++
        if (status.needsReview) needsReview++
      })
      const total = rows.length
      return { rows, summary: { total, valid: total - invalid, invalid, needsReview } }
    }
      assert.match(await entries.last().innerText(), /Pune jurisdiction/)
      await filters.last().click()
      assert.equal(await entries.count(), 1)
      assert.match(await entries.first().innerText(), /Invalid under supported rules/)
      await input.fill('AAA-1234')
      await check.click()
      await filters.nth(2).click()
      assert.equal(await entries.count(), 0)
      await page.getByRole('button', { name: 'Show all results' }).click()
      assert.equal(await entries.count(), 1)
      console.log('Overlapping warnings, ordered issues, raw text, historical notes and empty filter passed')
    
      // Exercise the independent release fixtures on both result layouts.
      const submitLines = async (lines, expected) => {
        await input.fill(lines.join('\n'))
        assert.equal(await entries.count(), 0)
        await check.click()
        await page.locator('#results-heading:focus').waitFor()
        assert.deepEqual(await counts(), expected.map(String))
        assert.equal(await entries.count(), expected[0])
        await layout()
      }
      const messages = index => entries.nth(index).locator('.issues li').allTextContents()
      for (const width of [360, 1440]) {
        await page.setViewportSize({width, height: 900})
        await input.fill('AAA-1234\u00a0')
        await page.getByRole('button', { name: 'LLPIN AAA-1234' }).click()
        assert.equal(await input.inputValue(), 'AAA-1234\u00a0\nAAA-1234')
        await check.click()
        assert.deepEqual(await counts(), ['2','1','1','0'])
        assert.match((await messages(0))[0], /non-breaking space \(U\+00A0\) at position 9/)
        await submitLines(['L01631KA2010PTC096843','U74999RJ1856PLC000649','?', 'AAA–1234', 'AAA-１２３４'], [5,2,3,1])
        assert.match((await messages(1))[0], /1856.*unusually early.*MCA/)
        assert.match((await messages(2))[0], /Received 1 character\./)
        assert.match((await messages(3))[0], /ASCII hyphen.*en dash/)
        assert.match((await messages(4))[0], /0–9.*full-width digit/)
        await layout()
        const help = page.getByRole('button', {name: /Why do some fields/})
        await help.focus()
        await page.keyboard.press('Enter')
        assert.equal(await help.getAttribute('aria-expanded'), 'true')
        assert.match(await page.locator('.accordion-panel:visible').innerText(), /Unavailable.*Unresolved[\s\S]*Not encoded.*Not applicable/)
        await page.keyboard.press('Space')
        assert.equal(await help.getAttribute('aria-expanded'), 'false')
        await submitLines(['  l17110mh1973plc019786', '', 'AAA-2020', 'L17110MH1973PLC019786'], [3,3,0,0])
        assert.deepEqual(await page.locator('.identifier').allInnerTexts(),
          ['L17110MH1973PLC019786', 'AAA-2020', 'L17110MH1973PLC019786'])
        assert.deepEqual(await page.locator('tbody th, .card-title h3').evaluateAll(
          nodes => nodes.map(el => Number(el.textContent.replace('Line ', '')))), [1,3,4])
        assert.match(await entries.nth(1).innerText(), /Serial 2020/)
        assert.equal((await entries.nth(1).innerText()).match(/Not encoded/g)?.length, 2)
        await load.click()
        assert.equal(await entries.count(), 0)
        assert.equal(await input.inputValue(), sample)
    
        await submitLines(['U12345ZZ9999XYZ123456', 'X17A10MH1973PLC01978B', 'U62011ZZ2099FLC000000',
          'AAA-1234BBB-5678', 'U6201KA2020 PTC123456'], [5,0,5,1])
        const mixed = await entries.nth(2).locator('.anatomy').ariaSnapshot()
        assert.match(mixed, /State.*Error/i)
        assert.match(mixed, /Year.*Error/i)
        assert.match(mixed, /Type.*Needs review/i)
        assert.match(mixed, /Number.*Needs review/i)
        assert.match(await entries.nth(1).locator('.anatomy').ariaSnapshot(), /Industry.*Error/i)
        const domain = await entries.first().innerText()
        for (const label of ['Company','Unlisted','Industry 12345','Registration 123456','Invalid under supported rules','Unavailable']) {
          assert(domain.includes(label), label)
        }
        assert.equal(domain.match(/Unresolved/g)?.length, 2)
        assert.equal((await messages(0)).length, 3)
        assert.match((await messages(0)).join(' '), /ZZ at position 7.*9999 exceeds.*XYZ at position 13/)
        assert.deepEqual((await messages(1)).map(s => Number(/Position (\d+)/.exec(s)[1])), [1,4,21])
        assert.match(await entries.nth(1).innerText(), /Maharashtra\s+(Year\s+)?1973/)
        assert.equal((await messages(2)).length, 4)
        assert.match((await messages(2)).join(' '), /Error.*ZZ.*Error.*2099.*Warning.*FLC.*Warning.*all-zero/)
        assert.equal((await messages(3)).length, 1)
        assert.match((await messages(3))[0], /one identifier per line/i)
        assert.equal((await messages(4)).length, 1)
        assert.match((await messages(4))[0], /whitespace U\+0020 at position 12.*alignment/)
        assert.equal((await entries.nth(4).innerText()).match(/Unavailable/g)?.length, 4)
        await shot('diagnostics-' + width)
        await filters.nth(1).click()
        assert.equal(await entries.count(), 0)
        assert.match(await page.locator('.no-matches').innerText(), /No identifiers match/)
        assert.deepEqual(await counts(), ['5','0','5','1'])
        await page.getByRole('button', {name: 'Show all results'}).click()
        assert.equal(await entries.count(), 5)
    
        await submitLines(['U85110CT2010SGC022089','U86100TS2023PTC178306','U35105OD2024PTC044956',
          'U74999LH2021GOI011282','U40109UR2001SGC025867','U40101DN2022GOI005707',
          'U46593JK2024PTC016378','L99999MH1863PLC000002','U00000WB1918PLC001406'], [9,9,0,1])
        const states = ['Chhattisgarh','Telangana','Odisha','Ladakh','Uttarakhand',
          'Dadra and Nagar Haveli and Daman and Diu','Jammu and Kashmir','Maharashtra','West Bengal']
        for (const [i,state] of states.entries()) assert((await entries.nth(i).innerText()).includes(state))
        assert.match(await entries.nth(5).innerText(), /Historical Dadra and Nagar Haveli/)
        assert.match((await messages(6))[0], /JK.*Ladakh.*registered location/)
        assert.match(await entries.nth(7).innerText(), /Registration 000002/)
        assert.match(await entries.last().innerText(), /Industry 00000/)
    
        const unicode = ['AA😀-12O4','AAA–1234','АAA-1234','AAA-１２３４','AAſ-1234','<script>alert(1)</script>']
        await submitLines(unicode, [6,0,6,0])
        assert.deepEqual(await page.locator('.identifier').allTextContents(), unicode)
        assert.match((await messages(0)).join(' '), /Position 3.*U\+1F600.*Position 7/)
        for (const [i,code] of ['2013','0410','FF11','017F'].entries()) {
          assert((await messages(i+1))[0].includes('U+'+code))
        }
        assert.equal(await entries.locator('script').count(), 0)
        await submitLines(['AAA-1234\u200b','AAA-1234\u00a0','AAA-1234\ufeff'], [3,0,3,0])
        for (const [i,code] of ['200B','00A0','FEFF'].entries()) assert((await messages(i))[0].includes('U+'+code))
        console.log(width + 'px: release fixtures B–E and invisible suffixes passed')
      }
    
      await page.setViewportSize({ width: 1440, height: 900 })
      await input.fill(Array(50).fill('AAA-1234').join('\n'))
      await check.click()
      assert.equal(await entries.count(), 50)
      assert.equal(await page.locator('.pagination').count(), 0)
      await input.fill(Array(51).fill('AAA-1234').join('\n'))
      await check.click()
      await page.locator('#results-heading:focus').waitFor()
      await page.locator('.range').evaluate(el => {
        el.addEventListener('focus', () => { el.dataset.atFocus = el.textContent })
      })
      for (const control of [...await filters.all(), page.getByRole('button', {name:'Next'})]) {
        await page.keyboard.press('Tab')
        assert(await visibleFocus(control))
      }
      await page.keyboard.press('Enter')
      assert.equal(await page.locator('.range').getAttribute('data-at-focus'), 'All · Showing 51–51 of 51')
      assert.equal(await entries.count(), 1)
      assert.equal(await entries.first().locator('th').innerText(), '51')
      await filters.nth(1).click()
      assert.equal(await page.locator('.range').innerText(), 'Valid · Showing 1–50 of 51')
      assert.equal(await entries.first().locator('th').innerText(), '1')
      await input.fill(['', ...Array(50).fill('aaa-0001'), 'AB-10000'].join('\n'))
      await check.click()
      assert.equal(await entries.count(), 50)
      assert.equal(await entries.first().locator('th').innerText(), '2')
      const next = page.getByRole('button', { name: 'Next' })
      const previous = page.getByRole('button', { name: 'Previous' })
      assert(await previous.isDisabled())
      await next.focus()
      await page.keyboard.press('Enter')
      assert.equal(await entries.count(), 1)
      assert.equal(await entries.first().locator('th').innerText(), '52')
      assert(await next.isDisabled())
      assert(await focused(page.locator('.range')))
      await filters.nth(1).click()
      assert.equal(await entries.count(), 50)
      assert.equal(await next.count(), 0)
      await filters.first().click()
      await next.click()
      await previous.click()
      assert.equal(await entries.count(), 50)
      await next.click()
      await input.fill('AAA-1234')
      assert.equal(await entries.count(), 0)
      assert.equal(await next.count(), 0)
      console.log('Duplicates, source lines, 50/51, keyboard paging, filter reset and final-page edit passed')
    
      // Dispatch a plain-text paste without touching the operating system clipboard.
      const paste = value => input.evaluate((el, value) => {
        const clipboardData = new DataTransfer()
        clipboardData.setData('text/plain', value)
        el.dispatchEvent(new ClipboardEvent('paste', { clipboardData, bubbles: true, cancelable: true }))
      }, value)
      const large = Array(10000).fill('L17110MH1973PLC019786').join('\n')
      await clear.click()
      await paste('AAA-1000\n'.repeat(550))
      assert.equal(await countText(), '550 identifiers')
      await page.keyboard.press('ControlOrMeta+a')
      await page.keyboard.press('Backspace')
      assert.equal(await input.inputValue(), '')
      assert.equal(await countText(), '0 identifiers')
      await check.click()
      assert.equal(await entries.count(), 0)
      assert.equal(await input.inputValue(), '')
      assert(await focused(input))
      console.log('Large paste followed by select-all and deletion cleared the submitted value')
      await input.fill('before\nreplace\nafter')
      await input.evaluate(el => el.setSelectionRange(7, 14))
      await paste(large.slice(0, 5500).replaceAll('\n', '\r\n'))
      assert.equal(await input.inputValue(), 'before\n' + large.slice(0, 5500) + '\nafter')
      for (const [name, data, invalid] of [
        ['valid', large, 0],
        ['malformed', Array(10000).fill('X17A10MH1973PLC01978B').join('\n'), 10000],
      ]) {
        const times = []
        for (let trial = 0; trial <= 3; trial++) {
          await clear.click()
          await empty()
          assert(await focused(input))
          await paste(data)
          assert.equal(await countText(), '10,000 identifiers')
          // Include the results commit, focus transfer, first layout and a subsequent
          // frame with the summary and first row in the viewport. Exclude paste time.
          const ms = await check.evaluate(button => new Promise((resolve, reject) => {
            const start = performance.now()
            button.click()
            let settled = false
            function measure() {
              const onScreen = el => el && el.getBoundingClientRect().top >= 0 &&
                el.getBoundingClientRect().bottom <= innerHeight && el.checkVisibility()
              const ready = document.querySelectorAll('tbody').length === 50 &&
                document.querySelector('.filters strong')?.textContent === '10,000' &&
                onScreen(document.querySelector('.filters')) && onScreen(document.querySelector('tbody'))
              if (ready && settled) return resolve(performance.now() - start)
              if (performance.now() - start > 5000) return reject(Error('Results did not settle'))
              settled = ready
              requestAnimationFrame(measure)
            }
            requestAnimationFrame(measure)
          }))
          if (trial > 0) times.push(Number(ms.toFixed(1)))
          assert.deepEqual(await counts(), invalid ? ['10,000','0','10,000','0'] : ['10,000','10,000','0','0'])
          assert.equal(await page.locator('#totals').textContent(), invalid
            ? '10,000 checked, 0 valid, 10,000 invalid, 0 need review.'
            : '10,000 checked, 10,000 valid, 0 invalid, 0 need review.')
          assert.equal(await entries.count(), 50)
          assert.equal(await page.locator('.pagination span').innerText(), 'Page 1 of 200')
          assert.equal(await entries.locator('.issues li').count(), invalid ? 150 : 0)
          await page.getByRole('button', { name: 'Last page' }).click()
          assert.equal(await entries.last().locator('th').innerText(), '10000')
          assert.equal(await entries.count(), 50)
          assert.equal(await entries.locator('.issues li').count(), invalid ? 150 : 0)
        }
        console.log('10,000 ' + name + ' CINs: Check to settled first page in ms', times)
        assert(Math.max(...times) < 2000)
        // Untimed traversal catches any missing rows or mismatched issues on interior pages.
        await page.getByRole('button', { name: 'First page' }).click()
        const visited = await next.evaluate(async (button, errorCount) => {
          let line = 0
          for (let page = 1; page <= 200; page++) {
            await new Promise(resolve => requestAnimationFrame(resolve))
            const rows = document.querySelectorAll('tbody')
            if (rows.length !== 50) throw Error('Unexpected row count on page ' + page)
            for (const row of rows) {
              if (Number(row.querySelector('th').textContent) !== ++line ||
                  row.querySelectorAll('.issues .error').length !== errorCount) {
                throw Error('Incorrect row or issue count at line ' + line)
              }
            }
            if (page < 200) button.click()
          }
          return line
        }, invalid ? 3 : 0)
        assert.equal(visited, 10000)
        console.log(name + ': all 200 pages verified in order')
      }
      await page.setViewportSize({width: 360, height: 800})
      await layout()
      await page.getByRole('button', { name: 'First page' }).click()
      assert.equal(await entries.first().locator('h3').innerText(), 'Line 1')
      const storage = () => page.evaluate(async () => [
        localStorage.length, sessionStorage.length, (await indexedDB.databases()).length,
        (await caches.keys()).length, (await navigator.serviceWorker.getRegistrations()).length,
        document.cookie.length,
      ])
      assert.deepEqual(await storage(), [0,0,0,0,0,0])
      assert.equal(page.url(), url)
      console.log('Unexpected or post-load requests:', requests)
      assert.equal(requests, 0)
      assert.deepEqual(errors, [])
      watching = false
      await page.reload({ waitUntil: 'networkidle' })
      await empty()
      assert.deepEqual(await storage(), [0,0,0,0,0,0])
      assert.deepEqual(errors, [])
      console.log('No action requests, console output, page errors, URL changes or browser storage. Reload empty.')
    } finally {
      await browser?.close()
      await server.close()
    }
    rg: tests/*.ts: The filename, directory name, or volume label syntax is incorrect. (os error 123)
    ../README.md:21:Open the address printed by Vite, select **Try sample**, then **Check identifiers**. The six lines produce four valid and two invalid results. One valid entry also needs review. The page below the checker explains the CIN and LLPIN formats, what a valid result does and does not prove, and which jurisdiction and company type codes are recognised.
    README.md:23:1. Paste a batch, select **Try sample**, or select an example chip to append one identifier. The counter updates as you type. Validation starts only when you select **Check identifiers**.
    README.md:24:2. Inspect the sample's six results. Four pass, two fail and one passing LLPIN also needs review. The unsupported jurisdiction `ZZ` and the misplaced hyphen in `AB-10000` have different explanations.
    README.md:36:| Results | Totals, four filters, the MCA trust notice, the table or cards, segments and diagnostics, and pagination. |
    README.md:37:| What you get | Six capabilities, including historical code coverage and how uncertainty is reported. |
    README.md:39:| Questions | Six-item accordion. The first answers the question that matters most: a valid result is not proof of registration. |
    README.md:68:- **Input** — CRLF, CR and LF separate lines. Only outer ASCII spaces and tabs are trimmed. Blank lines are skipped. ASCII letters are uppercased for checking. Source numbers, duplicates and leading zeros are preserved. Multiple identifiers on one line stay together and receive a diagnostic when complete shapes are recognized.
    README.md:69:- **CIN** — 21 characters encode listing (`L` or `U`), five industry digits, two jurisdiction letters, four year digits, three company-type letters and six registration digits. The year must be nonzero and no later than the current year in India. Unsupported reference codes fail under local rules.
    README.md:144:The redesign repeated that pattern. Six regressions were found by running the build rather than reading it: header overflow at 390 pixels, a wrapping navigation label, overflow at 320–360 after that fix, segments mislabelled when a hyphen is displaced, a lookalike hyphen glyph shown in place of the real character, and seven contrast failures. Each was fixed and re-measured. One browser-test assertion was deliberately extended rather than relaxed, because adding navigation necessarily places header controls ahead of the form in the focus order; the [design reference](docs/design-reference.md) records that change and the reasoning.
    src\App.tsx:1:import { useRef, useState, type ClipboardEvent, type FormEvent } from 'react'
    src\App.tsx:10:const sample = [
    src\App.tsx:34:export default function App() {
    src\App.tsx:60:  function pasteBatch(event: ClipboardEvent<HTMLTextAreaElement>) {
    src\App.tsx:63:    const pasted = event.clipboardData.getData('text/plain')
    src\App.tsx:95:          <div className="hero-copy">
    src\App.tsx:115:                <button type="button" className="sample" onClick={() => replaceInput(sample)}>
    src\App.tsx:116:                  <Icon name="sample" /> Try sample
    src\utils\date.ts:1:// The application samples this clock once per check, outside the domain.
    src\utils\date.ts:6:export function kolkataYear(instant = new Date()): number {
    src\Anatomy.tsx:5:export interface Segment {
    src\Anatomy.tsx:23:export function segmentsFor(text: string, kind: string, issues: Result['issues'] = []): Segment[] | null {
    src\Anatomy.tsx:41:export function Anatomy({ segments, lineNumber }: { segments: Segment[], lineNumber: number }) {
    src\Content.tsx:12:export function PreviewCard() {
    src\Content.tsx:52:    body: 'Not just “invalid”. The exact position, what was expected there and what was found instead — including invisible characters that survive a copy and paste.',
    src\Content.tsx:68:export function WhatYouGet() {
    src\Content.tsx:74:        A CIN carries six pieces of information and an LLPIN three. This reads them out, checks
    src\Content.tsx:98:export function HowItWorks() {
    src\Content.tsx:173:      <p>Usually an invisible character that came along with a copy and paste — a non-breaking space
    src\Content.tsx:194:export function Faq() {
    src\Content.tsx:210:      <p>Issued to every company registered with the Registrar of Companies. Six fields, fixed width,
    src\Content.tsx:218:        <div><dt>Positions 16–21 — Number</dt><dd>Six-digit registration number. Leading zeros are significant.</dd></div>
    src\Content.tsx:252:export function FormatGuide() {
    src\SiteHeader.tsx:27:export function SiteHeader() {
    src\SiteFooter.tsx:30:export function SiteFooter() {
    src\styles.css:263:.hero-copy > header { margin-bottom: 24px; }
    src\styles.css:371:.sample, .clear {
    src\styles.css:382:.sample:hover, .clear:hover { background: var(--surface-2); color: var(--ink); }
    src\styles.css:383:.sample { background: var(--surface-2); }
    src\styles.css:538:.filters {
    src\styles.css:544:.filters button {
    src\styles.css:555:.filters button:hover { background: var(--surface-2); }
    src\styles.css:556:.filters button[aria-pressed='true'] {
    src\styles.css:561:.filters strong { font-weight: 600; color: inherit; }
    src\styles.css:562:.filters button:nth-child(2) svg { color: var(--success); }
    src\styles.css:563:.filters button:nth-child(3) svg { color: var(--error); }
    src\styles.css:564:.filters button:nth-child(4) svg { color: var(--warning); }
    src\styles.css:1010:  .filters button[aria-pressed='true'] { border: 2px solid Highlight; }
    src\domain\processBatch.ts:3:export function statusOf(row: Result) {
    src\domain\processBatch.ts:33:export function processBatch(input: string, currentYear: number) {
    src\Results.tsx:7:export type Batch = ReturnType<typeof processBatch>
    src\Results.tsx:9:const filters = {
    src\Results.tsx:15:type Filter = keyof typeof filters
    src\Results.tsx:18:export function Results({ batch }: { batch: Batch }) {
    src\Results.tsx:60:    <div className="filters" role="group" aria-label="Filter results">
    src\Results.tsx:61:      {(Object.keys(filters) as Filter[]).map(key =>
    src\Results.tsx:64:          {filters[key]} <strong>{number(summary[key])}</strong>
    src\Results.tsx:77:      {filters[filter]} · {matches.length
    src\ResultsList.tsx:97:export function ResultsList({ rows }: { rows: Row[] }) {
    src\domain\validateIdentifier.ts:24:export interface Result {
    src\domain\validateIdentifier.ts:61:export function validateIdentifier(chars: readonly string[], length: number, year: number, fullText?: string): Result {
    src\domain\validateIdentifier.ts:117:        const field = shortIndustry ? 'five-digit industry code' : 'six-digit registration number'
    src\Icon.tsx:2:  sample: 'M14 3H5a2 2 0 0 0-2 2v12 M9 7h7l5 5v8a1 1 0 0 1-1 1H9a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Zm7 0v5h5m-10 1h2m-2 4h6',
    src\Icon.tsx:22:export function Icon({ name, size = 18 }: { name: keyof typeof paths, size?: number }) {
    src\domain\reference.ts:5:export const jurisdictions: Readonly<Partial<Record<string, string>>> = Object.freeze({
    src\domain\reference.ts:25:export const stateNotes: Readonly<Partial<Record<string, string>>> = Object.freeze({
    src\domain\reference.ts:34:export const companyTypes: Readonly<Partial<Record<string, string>>> = Object.freeze({
    src\domain\classify.ts:1:export type Kind = 'CIN' | 'LLPIN' | 'UNKNOWN'
    src\domain\classify.ts:4:export function displacedHyphen(text: string): boolean {
    src\domain\classify.ts:12:export function classify(chars: readonly string[]): Kind {
    .results {
      padding: 40px 0 8px;
      scroll-margin-top: 72px;
    }
    .results h2 { font-size: 28px; letter-spacing: -0.6px; }
    .results h2:focus-visible { outline-offset: 4px; }
    
    .filters {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 16px;
    }
    .filters button {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 14px;
      border: 1px solid var(--border);
      border-radius: var(--r-control);
      background: var(--paper);
      color: var(--body);
      font-weight: 500;
    }
    .filters button:hover { background: var(--surface-2); }
    .filters button[aria-pressed='true'] {
      background: var(--lavender-200);
      border-color: var(--lavender-400);
      color: var(--action);
    }
    .filters strong { font-weight: 600; color: inherit; }
    .filters button:nth-child(2) svg { color: var(--success); }
    .filters button:nth-child(3) svg { color: var(--error); }
    .filters button:nth-child(4) svg { color: var(--warning); }
    
    .overlap { margin-top: 10px; font-size: 13px; color: var(--muted); }
    
    .trust {
      display: flex;
      gap: 12px;
      margin-top: 20px;
      padding: 14px 16px;
      background: var(--lavender-200);
      border: 1px solid var(--lavender-400);
      border-radius: var(--r-card);
    }
    .trust svg { color: var(--action); margin-top: 2px; }
    .trust strong { display: block; margin-bottom: 2px; color: var(--ink); }
    .trust p { font-size: 13px; line-height: 1.55; color: var(--body); }
    
    .range { margin: 20px 0 10px; font-size: 13px; color: var(--muted); }
    .range:focus-visible { outline-offset: 4px; }
    
    .table-wrapper {
      border: 1px solid var(--border);
      border-radius: var(--r-card);
      overflow: hidden;
      background: var(--paper);
    }
    table { width: 100%; border-collapse: collapse; }
    thead th {
      padding: 11px 16px;
      text-align: left;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--muted);
      background: var(--surface-2);
      border-bottom: 1px solid var(--border);
      white-space: nowrap;
    }
    tbody + tbody { border-top: 1px solid var(--border); }
    tbody th[scope='row'] {
      padding: 14px 16px;
      text-align: left;
      vertical-align: top;
      font-size: 13px;
      font-weight: 500;
      color: var(--muted);
      width: 56px;
    }
    tbody td {
      padding: 14px 16px;
      vertical-align: top;
      font-size: 13px;
      color: var(--ink);
    }
    tbody td small {
      display: block;
    ✓ • 333ms

## Activity

    $ Set-Location filesure-cin-checker; rg -n 'summary|needsReview|toEqual\(' tests/batch.test.ts; Get-Content src/Icon.tsx; Get-Content src/styles.css | Select-Object -Skip 620 -First 69; Get-Content src/Content.tsx -Encoding utf8 | Select-Object -Skip 83 -First 108; Get-Content README.md -Encoding utf8 | Select-Object -First 28; rg -n 'sample|counts\(|filters\.|4 valid|6 identifiers|6 checked|nth\(5\)' tests/browser.mjs
    9:  expect(row.issues).toEqual([])
    44:  expect(check('U74999RJ1857PLC000649').issues).toEqual([])
    58:  expect(statusOf(check('AAA-0000'))).toEqual({valid: true, needsReview: true})
    75:  expect(row.issues.map(i => i.position)).toEqual([3,7])
    85:  expect(row.issues.map(i => i.code)).toEqual([code])
    105:  expect(result.rows.map(r => r.lineNumber)).toEqual([1,3,4])
    108:  expect(result.summary).toEqual({total:3, valid:3, invalid:0, needsReview:0})
    111:  expect(batch(' \t\r\n\r')).toEqual({rows:[],summary:{total:0,valid:0,invalid:0,needsReview:0}})
    114:  expect(batch('AAA-0000\n?\nU62011ZZ2020FLC123456\nAAA-0001').summary)
    115:    .toEqual({total:4,valid:2,invalid:2,needsReview:2})
    129:  expect(result.summary.invalid).toBe(input === 'AAA-0001' ? 0 : 10000)
    138:    expect(row.issues.map(i => i.code)).toEqual(['LLPIN_SEPARATOR'])
    169:  expect(statusOf(row)).toEqual({valid:false, needsReview:false})
    184:  expect(result.summary).toEqual({total:1, valid:0, invalid:1, needsReview:0})
    189:  expect(row.fields).toEqual({})
    210:  expect(row.fields).toEqual({})
    215:  expect(statusOf(row)).toEqual({valid:false,needsReview:false})
    220:  expect(result.rows.map(r => r.lineNumber)).toEqual([1,3,4,5,6,7,8])
    222:  expect(result.rows[5]?.issues.map(i => i.position)).toEqual([1,4,21])
    223:  expect(result.summary).toEqual({total:7,valid:2,invalid:5,needsReview:1})
    const paths = {
      sample: 'M14 3H5a2 2 0 0 0-2 2v12 M9 7h7l5 5v8a1 1 0 0 1-1 1H9a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Zm7 0v5h5m-10 1h2m-2 4h6',
      shield: 'M12 2 3.5 5.5V11c0 5.5 3.5 9 8.5 11 5-2 8.5-5.5 8.5-11V5.5L12 2ZM8.5 12l2.3 2.3 4.8-5',
      arrow: 'M4 12h16m-7-7 7 7-7 7',
      first: 'M6 5v14M18 5l-7 7 7 7',
      last: 'M18 5v14M6 5l7 7-7 7',
      clear: 'M6 6l12 12M18 6 6 18',
      list: 'M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5',
      check: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM7.5 12l3 3 6-6',
      error: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM9 9l6 6m0-6-6 6',
      warning: 'M10.3 4a2 2 0 0 1 3.4 0l8.2 14a2 2 0 0 1-1.7 3H3.8a2 2 0 0 1-1.7-3ZM12 10v4m0 3v.1',
      info: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 11v5m0-9v.1',
      chevron: 'm6 9 6 6 6-6',
      external: 'M14 4h6v6m0-6-8 8M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',
      doc: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Zm0 0v5h5M9 13h6m-6 4h4',
      segments: 'M3 7h4v10H3Zm7 0h4v10h-4Zm7 0h4v10h-4Z',
      scan: 'M3 8V5a2 2 0 0 1 2-2h3m8 0h3a2 2 0 0 1 2 2v3m0 8v3a2 2 0 0 1-2 2h-3m-8 0H5a2 2 0 0 1-2-2v-3M7 12h10',
      lock: 'M6 10V7a6 6 0 1 1 12 0v3M5 10h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1Z',
      pin: 'M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11ZM12 7.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Z',
    }
    
    export function Icon({ name, size = 18 }: { name: keyof typeof paths, size?: number }) {
      return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d={paths[name]} />
      </svg>
    }
      margin-top: 3px;
      font-size: 11px;
      color: var(--muted);
    }
    .identifier {
      display: block;
      font-size: 13px;
      font-weight: 500;
      color: var(--ink);
      word-break: break-all;
    }
    
    .badges { display: flex; flex-direction: column; align-items: flex-start; gap: 5px; }
    .badges span {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 3px 9px;
      border-radius: var(--r-pill);
      font-size: 12px;
      font-weight: 600;
      white-space: nowrap;
    }
    .badges svg { width: 14px; height: 14px; }
    .badges .success { background: var(--success-bg); color: var(--success); }
    .badges .error { background: var(--error-bg); color: var(--error); }
    .badges .warning { background: var(--warning-bg); color: var(--warning); }
    
    .issues { display: flex; flex-direction: column; gap: 6px; }
    .issues li {
      display: flex;
      gap: 8px;
      padding: 9px 12px;
      border-radius: var(--r-control);
      font-size: 13px;
      line-height: 1.5;
    }
    .issues li.error { background: var(--error-bg); color: var(--error); }
    .issues li.warning { background: var(--warning-bg); color: var(--warning); }
    .issues strong { color: inherit; }
    .issues svg { margin-top: 1px; width: 16px; height: 16px; }
    
    .cards { display: flex; flex-direction: column; gap: 12px; }
    .result-card {
      padding: 16px;
      background: var(--paper);
      border: 1px solid var(--border);
      border-radius: var(--r-card);
    }
    .card-title {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 10px;
    }
    .card-title h3 { font-size: 13px; font-weight: 600; color: var(--muted); }
    .result-card .identifier { margin-bottom: 2px; }
    .result-card small { display: block; font-size: 11px; color: var(--muted); }
    .results .field-source { color: var(--body); font-size: 12px; font-weight: 500; }
    .result-card dl {
      margin-top: 12px;
      border-top: 1px solid var(--border);
    }
    .result-card dl > div {
      display: flex;
      justify-content: space-between;
      gap: 16px;
      padding: 7px 0;
            )}
          </ul>
        </div>
      </section>
    }
    
    /* -------------------------------------------------------------- how it works */
    
    const steps = [
      { title: 'Paste your list', body: 'One CIN or LLPIN per line. Blank lines are skipped but line numbers are kept, so row 48 stays row 48.' },
      { title: 'Check the batch', body: 'Everything is parsed in your browser. Large lists are paged 50 at a time with running totals.' },
      { title: 'Work the errors', body: 'Filter to invalid or needs-review, fix the lines that are wrong, and check again.' },
    ]
    
    export function HowItWorks() {
      return <section className="band how" id="how-it-works" aria-labelledby="how-it-works-title">
        <div className="shell">
          <p className="caps rust centred">How it works</p>
          <h2 id="how-it-works-title" className="centred">Three steps, no sign-in</h2>
          <ol className="steps">
            {steps.map((step, index) =>
              <li key={step.title}>
                <span className="step-number" aria-hidden="true">{index + 1}</span>
                <h3><span className="sr-only">Step {index + 1}. </span>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            )}
          </ol>
        </div>
      </section>
    }
    
    /* ----------------------------------------------------------------- accordion */
    
    function Accordion({ items }: { items: { q: string, a: ReactNode, chip?: string }[] }) {
      const [open, setOpen] = useState<string | null>(null)
      const base = useId()
      return <div className="accordion">
        {items.map(item => {
          const expanded = open === item.q
          const panel = base + item.q.replace(/\W+/g, '-')
          return <div className={'accordion-item' + (expanded ? ' open' : '')} key={item.q}>
            <h3>
              <button type="button" aria-expanded={expanded} aria-controls={panel}
                onClick={() => setOpen(expanded ? null : item.q)}>
                {item.chip && <span className="chip">{item.chip}</span>}
                <span className="accordion-q">{item.q}</span>
                <Icon name="chevron" />
              </button>
            </h3>
            <div id={panel} className="accordion-panel" hidden={!expanded}>{item.a}</div>
          </div>
        })}
      </div>
    }
    
    /* ----------------------------------------------------------------------- FAQ */
    
    const faqs = [
      {
        q: 'Does a valid result mean the company is registered?',
        a: <p>No, and this is the most important thing on the page. A valid result means the identifier is
          <em> built correctly</em> — right length, right characters in the right places, codes this tool
          recognises. It is not a lookup. A well-formed identifier that was never issued to anybody will
          still come back valid. To confirm a company exists or is active, check the MCA register.</p>,
      },
      {
        q: 'What is the difference between “Invalid format” and “Invalid under supported rules”?',
        a: <p><strong>Invalid format</strong> means the length, characters or separators are wrong.
          <strong> Invalid under supported rules</strong> means the structure fits but a code is unsupported
          or the year is zero or in the future. Check unfamiliar historical codes against MCA records.</p>,
      },
      {
        q: 'Why do some fields say “Unavailable” or “Unresolved”?',
        a: <>
          <p><strong>Unavailable</strong> means the field cannot be read reliably.
            <strong> Unresolved</strong> means the code can be read but is missing from this tool’s reference data.</p>
          <p><strong>Not encoded</strong> means the LLPIN contains no state or year.
            <strong> Not applicable</strong> means a company field, such as listing or company type, does not apply to an LLP.</p>
        </>,
      },
      {
        q: 'What does “Needs review” mean?',
        a: <p>A warning flags something to verify, such as an unusually early year, an ambiguous code
          or an all-zero serial. Both valid and invalid lines can need review, so the counts can overlap.</p>,
      },
      {
        q: 'Why was my identifier rejected when it looks right?',
        a: <>
          <p>Usually an invisible character that came along with a copy and paste — a non-breaking space
            from a Word document, a zero-width space from a web page, or a typographic dash instead of a
            plain hyphen. These look identical on screen.</p>
          <p>The error message names the exact character and position, for example
            <code>U+00A0</code> for a non-breaking space. This tool deliberately reports them rather than
            silently deleting them, so what you check is exactly what your spreadsheet holds.</p>
        </>,
      },
      {
        q: 'Are my identifiers uploaded anywhere?',
        a: <p>No. Everything runs in your browser. There is no server, no account, no analytics on what you
          paste and no storage — reload the page and it is gone. You can confirm this in your browser&rsquo;s
          network panel: checking a batch makes no requests at all.</p>,
      },
      {
        q: 'How many can I check at once?',
        a: <p>There is no fixed cap. Tens of thousands of lines are handled comfortably and results are paged
          fifty at a time. Very large lists use more memory, since everything stays in the page.</p>,
      },
    # CIN & LLPIN Checker
    
    Paste one Indian Corporate Identity Number (CIN) or Limited Liability Partnership Identification Number (LLPIN) per line. The checker decodes reliable fields, splits each identifier into labelled segments, flags errors at their source positions and highlights entries that need review. It works entirely in the browser without an account.
    
    **Public deployment pending** · [GitHub repository](https://github.com/alma-roxane-pereira/CIN-CHECKER) · [Design reference](docs/design-reference.md) · [QA evidence](docs/frontend-qa.md) · [Release checklist](docs/release-checklist.md)
    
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
    2. Inspect the sample's six results. Four pass, two fail and one passing LLPIN also needs review. The unsupported jurisdiction `ZZ` and the misplaced hyphen in `AB-10000` have different explanations.
    3. Read the segment strip under each identifier. It names every field with the character positions it occupies and marks the faulty ones.
    4. Choose **All**, **Valid**, **Invalid** or **Needs review**. Counts always describe the whole batch. Changing the filter returns to page one. Pages contain up to 50 results in source order.
    5. Edit to dismiss stale results or use **Clear** to reset the form and return focus to the input. Submitting blank input displays an error at the field.
    
    7:const sample = [
    43:  const load = page.getByRole('button', { name: 'Try sample' })
    109:    assert.deepEqual(await page.locator('.example').allTextContents(), ['CIN ' + sample.split('\n')[0], 'LLPIN AAA-1234'])
    112:    assert.equal(await input.inputValue(), sample)
    113:    assert.equal(await countText(), '6 identifiers')
    123:    assert.deepEqual(await counts(), ['6', '4', '2', '1'])
    128:    assert.equal(await page.locator('#totals').textContent(), '6 checked, 4 valid, 2 invalid, 1 needs review.')
    141:    assert.match(await entries.nth(5).innerText(), /Invalid format/)
    142:    assert.equal(await entries.nth(5).locator('.warning').count(), 0)
    143:    assert.match(await entries.nth(5).innerText(), /position 4.*position 3/)
    144:    assert.doesNotMatch(await entries.nth(5).innerText(), /Serial/)
    148:    assert(await visibleFocus(filters.first()))
    153:      await filters.nth(i).click()
    154:      assert.equal(await filters.nth(i).getAttribute('aria-pressed'), 'true')
    155:      assert.deepEqual(await counts(), ['6', '4', '2', '1'])
    171:    console.log(width + 'px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed')
    176:  assert.deepEqual(await counts(), ['4','1','3','1'])
    182:  await filters.last().click()
    187:  await filters.nth(2).click()
    199:    assert.deepEqual(await counts(), expected.map(String))
    210:    assert.deepEqual(await counts(), ['2','1','1','0'])
    234:    assert.equal(await input.inputValue(), sample)
    261:    await filters.nth(1).click()
    264:    assert.deepEqual(await counts(), ['5','0','5','1'])
    274:    assert.match(await entries.nth(5).innerText(), /Historical Dadra and Nagar Haveli/)
    303:  for (const control of [...await filters.all(), page.getByRole('button', {name:'Next'})]) {
    311:  await filters.nth(1).click()
    327:  await filters.nth(1).click()
    330:  await filters.first().click()
    394:      assert.deepEqual(await counts(), invalid ? ['10,000','0','10,000','0'] : ['10,000','10,000','0','0'])
    ✓ • 248ms

## Activity

    $ Set-Location filesure-cin-checker; Get-Content tests/batch.test.ts | Select-Object -Skip 99 -First 21; Get-Content src/styles.css | Select-Object -First 125; Get-Content src/styles.css | Select-Object -Skip 933 -First 85; Get-Content tests/browser.mjs | Select-Object -Skip 143 -First 39
      expect(row.issues).toHaveLength(1)
      expect(row.issues[0]?.message).toContain(point)
    })
    it('only strips ASCII space and tab, retaining raw text, source lines and duplicates', () => {
      const result = batch('  l17110mh1973plc019786\t\r\n\nAAA-2020\rL17110MH1973PLC019786\n')
      expect(result.rows.map(r => r.lineNumber)).toEqual([1,3,4])
      expect(result.rows[0]?.original).toBe('  l17110mh1973plc019786\t')
      expect(result.rows[0]?.normalized).toBe('L17110MH1973PLC019786')
      expect(result.summary).toEqual({total:3, valid:3, invalid:0, needsReview:0})
    })
    it('does not turn blank lines into failures', () => {
      expect(batch(' \t\r\n\r')).toEqual({rows:[],summary:{total:0,valid:0,invalid:0,needsReview:0}})
    })
    it('counts review independently of validity and isolates bad rows', () => {
      expect(batch('AAA-0000\n?\nU62011ZZ2020FLC123456\nAAA-0001').summary)
        .toEqual({total:4,valid:2,invalid:2,needsReview:2})
    })
    it('bounds previews while retaining a long original and exact code point length', () => {
      const input = 'ðŸ˜€'.repeat(100000)
      const row = check(input)
      expect(row.original).toBe(input)
    /* Design tokens observed on filesure.in and /tools/compliance-check (see docs/design-reference.md).
       Values are reproduced from the rendered pages; no FileSure source code or asset is copied. */
    
    @font-face {
      font-family: Geist;
      src: url('/fonts/geist.woff2') format('woff2');
      font-weight: 100 900;
      font-display: swap;
    }
    @font-face {
      font-family: 'Geist Mono';
      src: url('/fonts/geist-mono.woff2') format('woff2');
      font-weight: 100 900;
      font-display: swap;
    }
    
    :root {
      /* brand */
      --lavender-200: #f6eff8;
      --lavender-300: #f2e7f5;
      --lavender-400: #e4cee9;
      --lavender-500: #a860b9;
      --lavender-600: #864d94;
      --lavender-tint: #fbebff;
      --lavender-hover: #fcefff;
      --brand: var(--lavender-500);
      --action: var(--lavender-600);
      --action-deep: #6f3f7c;
    
      /* rust accent, used for section eyebrows and warnings */
      --rust-300: #f2e6da;
      --rust-dot: #e07000;
      --rust-500: #a75707;
      --rust-600: #864606;
      --rust-tint: #fff6ed;
    
      /* ink */
      --ink: #192839;
      --ink-deep: #101828;
      --body: #545454;
      --muted: #6b6e78;
      --hint: #a4a4a4;
    
      /* surfaces */
      --paper: #fff;
      --surface-1: #fafafa;
      --surface-2: #f9fafb;
      --surface-3: #f2f2f2;
      --border: #e5e7eb;
      --input-border: #d1d5db;
      --footer-bg: #0a0d12;
    
      /* status */
      --success: #15803d;
      --success-bg: #ecfdf3;
      --success-line: #bbf7d0;
      --error: #b91c1c;
      --error-bg: #fef2f2;
      --error-line: #fecaca;
      --warning: var(--rust-500);
      --warning-bg: var(--rust-tint);
      --warning-line: var(--rust-300);
    
      /* shape */
      --r-control: 6px;
      --r-button: 7px;
      --r-field: 10px;
      --r-card: 14px;
      --r-pill: 9999px;
      --shadow-card: 0 2px 20px 0 #0000000a;
      --shadow-pop: 0 8px 28px -6px #10182824, 0 2px 8px -2px #1018281a;
      --ring: 0 0 0 3px var(--lavender-300);
    
      --shell: 1280px;
      --mono: 'Geist Mono', ui-monospace, Consolas, monospace;
    
      font: 400 14px/1.43 Geist, system-ui, -apple-system, sans-serif;
      color: var(--body);
      background: var(--paper);
      -webkit-text-size-adjust: 100%;
    }
    
    * { box-sizing: border-box; }
    body, h1, h2, h3, p, ul, ol, dl, dd, figure { margin: 0; }
    ul, ol { padding: 0; list-style: none; }
    body { background: var(--paper); }
    h1, h2, h3, label, strong, dt { color: var(--ink); font-weight: 600; }
    code, .identifier { font-family: var(--mono); }
    svg { flex: none; }
    a { color: var(--action); }
    
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      margin: -1px;
      padding: 0;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
      border: 0;
    }
    
    :focus-visible {
      outline: 2px solid var(--action);
      outline-offset: 2px;
      border-radius: 3px;
    }
    
    .shell {
      width: 100%;
      max-width: var(--shell);
      margin-inline: auto;
      padding-inline: 24px;
    }
    .shell.narrow { max-width: 880px; }
    
    .caps {
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--muted);
    }
    .caps.rust { color: var(--rust-500); }
      .how .steps { grid-template-columns: 1fr; gap: 26px; }
      .footer-top { grid-template-columns: 1fr; gap: 32px; }
    }
    
    @media (max-width: 768px) {
      .intro { padding: 36px 0 36px; }
      .band { padding: 48px 0; }
      .band h2 { font-size: 26px; }
      .stats { gap: 24px 32px; margin-top: 36px; }
    }
    
    @media (max-width: 640px) {
      .shell, .header-inner, .footer-inner { padding-inline: 16px; }
      h1 { font-size: 28px; letter-spacing: -0.8px; }
      .lede { font-size: 15px; }
      .intro { padding: 24px 0 32px; }
      form { padding: 16px; }
      textarea { min-height: 112px; }
      .form-heading { margin-bottom: 10px; }
      .actions { flex-wrap: wrap; }
      output { width: 100%; margin-right: 0; order: 3; }
      .clear { flex: 1; justify-content: center; }
      .primary { flex: 2; justify-content: center; }
      .cards-grid { grid-template-columns: 1fr; }
      .footer-columns { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .results { padding-top: 32px; }
      .results h2 { font-size: 24px; }
      .site-nav { gap: 0; }
      .menu { width: min(300px, calc(100vw - 32px)); }
      /* Keep the header on one row: Pricing also lives in the footer. */
      .hide-sm { display: none; }
      .header-inner { gap: 12px; height: 56px; }
      .header-cta { padding: 8px 12px; font-size: 13px; }
      .wordmark { font-size: 17px; }
      .anatomy li { flex: 1 1 auto; }
    }
    
    @media (max-width: 430px) {
      .cta-word {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
      .header-inner { padding-inline: 14px; gap: 10px; }
      .header-cta { padding: 8px 10px; font-size: 13px; }
      .nav-link { padding: 7px 9px; }
      .wordmark { font-size: 17px; }
      .footer-columns { grid-template-columns: 1fr; }
      .accordion-item button { padding: 14px; gap: 9px; }
      .accordion-panel { padding: 0 14px 14px; }
    }
    
    /* Very narrow phones: the logotype collapses to its mark, name kept for assistive tech. */
    @media (max-width: 359px) {
      .site-header .wordmark-text {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
      .header-inner { gap: 8px; padding-inline: 12px; }
    }
    
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation-duration: .01ms !important;
        transition-duration: .01ms !important;
      }
    }
    
    @media (forced-colors: active) {
      .filters button[aria-pressed='true'] { border: 2px solid Highlight; }
      .badges span, .issues li, .trust, .anatomy li, .feature, .accordion-item { border: 1px solid CanvasText; }
      .intro::before { display: none; }
    }
        assert.doesNotMatch(await entries.nth(5).innerText(), /Serial/)
        await layout()
        await shot('results-' + width)
        await page.keyboard.press('Tab')
        assert(await visibleFocus(filters.first()))
        await page.keyboard.press('Tab')
        await page.keyboard.press('Space')
        assert.equal(await entries.count(), 4)
        for (const [i, lines] of [[1, [1,2,3,5]], [2, [4,6]], [3, [5]], [0, [1,2,3,4,5,6]]]) {
          await filters.nth(i).click()
          assert.equal(await filters.nth(i).getAttribute('aria-pressed'), 'true')
          assert.deepEqual(await counts(), ['6', '4', '2', '1'])
          const displayed = await page.locator('tbody th, .card-title h3').allInnerTexts()
          assert.deepEqual(displayed.map(v => Number(v.replace('Line ', ''))), lines)
        }
        await input.fill('x'.repeat(100000) + '\n<script>window.testInjected=true</script>')
        assert.equal(await entries.count(), 0)
        await check.click()
        assert.equal(await entries.count(), 2)
        assert.equal((await page.locator('.identifier').first().innerText()).length, 80)
        assert.match(await entries.first().innerText(), /100000/)
        assert.equal((await input.inputValue()).split('\n')[0].length, 100000)
        assert(await input.isEditable())
        assert.match(await entries.last().innerText(), /<script>/)
        assert.equal(await page.evaluate(() => window.testInjected), undefined)
        await layout()
        await clear.click()
        console.log(width + 'px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed')
      }
    
      await input.fill('U62011ZZ2099FLC000000\n\nX17A10MH1973PLC01978B\n  abc-12o4\t\nU22211PN1872PTC000006')
      await check.click()
      assert.deepEqual(await counts(), ['4','1','3','1'])
      assert.equal(await entries.first().locator('.issues li').count(), 4)
      assert.equal(await entries.first().locator('.badges span').count(), 2)
      assert.equal(await entries.nth(1).locator('.issues li').count(), 3)
      assert.equal(await entries.nth(2).locator('.identifier').textContent(), '  abc-12o4\t')
      assert.match(await entries.last().innerText(), /Pune jurisdiction/)
      await filters.last().click()
    ✓ • 217ms

## Assistant

CSV export will include every page of the active filter. Copy cleaned column will include the whole batch, including blank lines and repeats, so it stays aligned with the original spreadsheet. Only repeats will count as duplicates, and each will point to its first source line.

## Activity

    file changes: Completed · 4 changes
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\src\App.tsx
    @@ -10,5 +10,11 @@
     const sample = [
    +  '  l17110mh1973plc019786',
    +  '',
    +  'AAA-2020',
       'L17110MH1973PLC019786',
       'U74999LH2021GOI011282',
    -  'AAA-1234',
    +  'AAA1234',
    +  'U62011KA2020FLC123456',
    +  'U46593JK2024PTC016378',
    +  'U60231TZ1978PTC000801',
       'U62011ZZ2020PTC123456',
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\src\Icon.tsx
    @@ -1,2 +1,4 @@
     const paths = {
    +  copy: 'M9 9h12v12H9zM15 6V3H3v12h3',
    +  download: 'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
       sample: 'M14 3H5a2 2 0 0 0-2 2v12 M9 7h7l5 5v8a1 1 0 0 1-1 1H9a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Zm7 0v5h5m-10 1h2m-2 4h6',
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\src\ResultsList.tsx
    @@ -1,9 +1,5 @@
     import { useSyncExternalStore } from 'react'
    -import { statusOf } from './domain/processBatch'
    +import { entities, statusOf, verdictOf, type BatchRow as Row } from './domain/processBatch'
     import { Anatomy, segmentsFor } from './Anatomy'
     import { Icon } from './Icon'
    -import type { Batch } from './Results'
    -
    -type Row = Batch['rows'][number]
    -const entities = { CIN: 'Company', LLPIN: 'LLP', UNKNOWN: 'Unknown' }
     const columns = ['Entity', 'Listing', 'State / Territory', 'Year', 'Company type']
    @@ -32,3 +28,2 @@
       const { valid, needsReview } = statusOf(row)
    -  const structural = row.issues.some(issue => issue.category === 'structural')
       return <div className="badges">
    @@ -36,5 +31,8 @@
           <Icon name={valid ? 'check' : 'error'} />
    -      {valid ? 'Valid format' : structural ? 'Invalid format' : 'Invalid under supported rules'}
    +      {verdictOf(row)}
         </span>
         {needsReview && <span className="warning"><Icon name="warning" /> Needs review</span>}
    +    {row.duplicateOf !== undefined && <span className="duplicate">
    +      <Icon name="copy" /> Duplicate of line {row.duplicateOf}
    +    </span>}
       </div>
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\src\domain\processBatch.ts
    @@ -17,3 +17,3 @@
     
    -function processLine(original: string, normalized: string, lineNumber: number, year: number) {
    +function processLine(original: string, normalized: string, lineNumber: number, year: number, duplicateOf?: number) {
       // Bound the preview and positional checks while counting the full line.
    @@ -27,3 +27,3 @@
       return {
    -    lineNumber, original, normalized, length, preview,
    +    lineNumber, original, normalized, length, preview, duplicateOf,
         ...validateIdentifier(characters, length, year, normalized),
    @@ -36,6 +36,10 @@
       let needsReview = 0
    -  input.split(/\r\n?|\n/).forEach((original, index) => {
    +  const lines = input.split(/\r\n?|\n/)
    +  const firstLines = new Map<string, number>()
    +  lines.forEach((original, index) => {
         const normalized = normalize(original)
         if (!normalized) return
    -    const row = processLine(original, normalized, index + 1, currentYear)
    +    const duplicateOf = firstLines.get(normalized)
    +    if (duplicateOf === undefined) firstLines.set(normalized, index + 1)
    +    const row = processLine(original, normalized, index + 1, currentYear, duplicateOf)
         rows.push(row)
    @@ -46,3 +50,17 @@
       const total = rows.length
    -  return { rows, summary: { total, valid: total - invalid, invalid, needsReview } }
    +  return {
    +    rows, lineCount: lines.length,
    +    summary: { total, valid: total - invalid, invalid, needsReview, duplicates: total - firstLines.size },
    +  }
     }
    +
    +export type Batch = ReturnType<typeof processBatch>
    +export type BatchRow = Batch['rows'][number]
    +
    +export function verdictOf(row: Result) {
    +  if (statusOf(row).valid) return 'Valid format'
    +  return row.issues.some(issue => issue.category === 'structural')
    +    ? 'Invalid format' : 'Invalid under supported rules'
    +}
    +
    +export const entities = { CIN: 'Company', LLPIN: 'LLP', UNKNOWN: 'Unknown' }

## Activity

    file changes: Completed · 1 changes
    Add: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\src\domain\spreadsheet.ts
    import { entities, statusOf, verdictOf, type Batch, type BatchRow } from './processBatch'
    
    // Spreadsheet readers can ignore leading whitespace or control characters.
    function protectCell(value: string) {
      return /^[\s\p{Cc}\p{Cf}]*[=+@＝＋－＠-]/u.test(value) ? "'" + value : value
    }
    
    function csvLine(cells: (string | number | undefined)[]) {
      return cells.map(cell => '"' + protectCell(String(cell ?? '')).replaceAll('"', '""') + '"').join(',')
    }
    
    export function resultsCsv(rows: readonly BatchRow[]) {
      const lines = [csvLine([
        'Line', 'Original', 'Normalized', 'Verdict', 'Needs review', 'Duplicate of line',
        'Entity', 'Listing', 'State / Territory', 'State note', 'Year', 'Company type',
        'Industry', 'Registration', 'LLPIN serial', 'Issues',
      ])]
      for (const row of rows) {
        const { fields, issues } = row
        lines.push(csvLine([
          row.lineNumber, row.original, row.normalized, verdictOf(row),
          statusOf(row).needsReview ? 'Yes' : 'No', row.duplicateOf,
          entities[row.kind], fields.listing, fields.state, fields.stateNote, fields.year,
          fields.companyType, fields.industry, fields.registration, fields.serial,
          issues.map(issue => (issue.category === 'warning' ? 'Warning' : 'Error') + ' · ' + issue.message).join(' | '),
        ]))
      }
      return lines.join('\r\n') + '\r\n'
    }
    
    export function cleanedColumn({ rows, lineCount }: Batch) {
      const lines = Array<string>(lineCount).fill('')
      for (const row of rows) {
        // A tab would paste into a second cell. Quote these cells using spreadsheet TSV rules.
        const value = protectCell(row.normalized)
        lines[row.lineNumber - 1] = /[\t"]/.test(value) ? '"' + value.replaceAll('"', '""') + '"' : value
      }
      return lines.join('\n')
    }

## Activity

    file changes: Completed · 2 changes
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\src\Results.tsx
    @@ -2,7 +2,7 @@
     import { flushSync } from 'react-dom'
    -import { type processBatch, statusOf } from './domain/processBatch'
    +import { type Batch, statusOf } from './domain/processBatch'
     import { Icon } from './Icon'
     import { ResultsList } from './ResultsList'
    +import { SpreadsheetActions } from './SpreadsheetActions'
     
    -export type Batch = ReturnType<typeof processBatch>
     const pageSize = 50
    @@ -13,3 +13,5 @@
       needsReview: 'Needs review',
    +  duplicates: 'Duplicates',
     }
    +const filterIcons = { valid: 'check', invalid: 'error', needsReview: 'warning', duplicates: 'copy' } as const
     type Filter = keyof typeof filters
    @@ -32,2 +34,3 @@
       const matches = useMemo(() => filter === 'total' ? rows : rows.filter(row => {
    +    if (filter === 'duplicates') return row.duplicateOf !== undefined
         const status = statusOf(row)
    @@ -57,3 +60,4 @@
           {number(summary.total)} checked, {number(summary.valid)} valid, {number(summary.invalid)} invalid,{' '}
    -      {number(summary.needsReview)} {summary.needsReview === 1 ? 'needs' : 'need'} review.
    +      {number(summary.needsReview)} {summary.needsReview === 1 ? 'needs' : 'need'} review,{' '}
    +      {number(summary.duplicates)} {summary.duplicates === 1 ? 'duplicate' : 'duplicates'}.
         </span>
    @@ -62,3 +66,3 @@
             <button type="button" key={key} aria-pressed={filter === key} onClick={() => changeFilter(key)}>
    -          {key !== 'total' && <Icon name={key === 'valid' ? 'check' : key === 'invalid' ? 'error' : 'warning'} />}
    +          {key !== 'total' && <Icon name={filterIcons[key]} />}
               {filters[key]} <strong>{number(summary[key])}</strong>
    @@ -67,3 +71,5 @@
         </div>
    -    {summary.needsReview > 0 && <p className="overlap">Needs review can include both valid and invalid identifiers.</p>}
    +    {(summary.needsReview > 0 || summary.duplicates > 0) && <p className="overlap">
    +      Review and duplicate counts can overlap with valid and invalid results. Only repeats count as duplicates.
    +    </p>}
         <div className="trust" role="note">
    @@ -75,2 +81,3 @@
     
    +    <SpreadsheetActions key={filter} batch={batch} matches={matches} filterLabel={filters[filter]} />
         <p className="range" ref={range} tabIndex={-1} role="status" aria-atomic="true">
    Add: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\src\SpreadsheetActions.tsx
    import { useState } from 'react'
    import type { Batch } from './domain/processBatch'
    import { cleanedColumn, resultsCsv } from './domain/spreadsheet'
    import { Icon } from './Icon'
    
    type Props = { batch: Batch, matches: Batch['rows'], filterLabel: string }
    
    export function SpreadsheetActions({ batch, matches, filterLabel }: Props) {
      const [notice, setNotice] = useState('')
      const [manualCopy, setManualCopy] = useState('')
      const count = matches.length.toLocaleString('en-IN')
    
      function download() {
        setManualCopy('')
        try {
          const blob = new Blob(['\uFEFF', resultsCsv(matches)], { type: 'text/csv;charset=utf-8' })
          const link = document.createElement('a')
          link.href = URL.createObjectURL(blob)
          link.download = 'cin-checker-' + filterLabel.toLowerCase().replaceAll(' ', '-') + '.csv'
          // Allow the browser to start the download before releasing the local file.
          window.setTimeout(() => URL.revokeObjectURL(link.href), 1000)
          link.click()
          setNotice('CSV prepared for ' + count + (matches.length === 1 ? ' result.' : ' results.'))
        } catch {
          setNotice('Could not prepare the CSV. Try a smaller batch.')
        }
      }
    
      async function copy() {
        const column = cleanedColumn(batch)
        try {
          await navigator.clipboard.writeText(column)
          setManualCopy('')
          setNotice('Copied the full column, including blank lines and repeats.')
        } catch {
          setManualCopy(column)
          setNotice('Clipboard access is unavailable. Select the column below and copy it manually.')
        }
      }
    
      return <div className="spreadsheet">
        <div className="spreadsheet-actions">
          <button type="button" onClick={copy} aria-describedby="copy-scope">
            <Icon name="copy" size={16} /> Copy cleaned column
          </button>
          <button type="button" onClick={download} disabled={!matches.length} aria-describedby="csv-scope">
            <Icon name="download" size={16} /> Export CSV ({count})
          </button>
        </div>
        <p><span id="copy-scope">Copy keeps all lines, including blanks.</span>{' '}
          <span id="csv-scope">CSV includes all pages of the selected filter.</span></p>
        <p role="status">{notice}</p>
        {manualCopy && <textarea readOnly aria-label="Cleaned column" spellCheck={false}
          value={manualCopy} onFocus={event => event.currentTarget.select()} />}
      </div>
    }

## Activity

    $ Set-Location filesure-cin-checker; rg -n -C 3 '^button|^textarea' src/styles.css; rg -n 'textarea|role=.status|[gG]etByRole\(.status' tests/browser.mjs; Get-Content tests/batch.test.ts | Select-Object -First 11; git status --short
    316-label { display: block; font-size: 15px; }
    317-#hint { margin-top: 2px; font-size: 13px; color: var(--muted); }
    318-
    319:textarea {
    320-  display: block;
    321-  width: 100%;
    322-  min-height: 148px;
    --
    328-  background: var(--paper);
    329-  resize: vertical;
    330-}
    331:textarea::placeholder { font-family: Geist, system-ui, sans-serif; color: var(--muted); }
    332:textarea:focus-visible {
    333-  outline: 2px solid var(--action);
    334-  outline-offset: 0;
    335-  border-color: var(--action);
    --
    364-  color: var(--muted);
    365-}
    366-
    367:button {
    368-  font: inherit;
    369-  cursor: pointer;
    370-}
    import { expect, it } from 'vitest'
    import { processBatch, statusOf } from '../src/domain/processBatch'
    
    const batch = (text: string) => processBatch(text, 2026)
    const check = (text: string) => batch(text).rows[0]!
    
    it('keeps listing and company type independent in the FileSure illustration', () => {
      const row = check('L01631KA2010PTC096843')
      expect(row.issues).toEqual([])
      expect(row.fields.listing).toBe('Listed')
      expect(row.fields.companyType).toMatch(/private/i)
    warning: unable to access 'C:\Users\Alma/.config/git/ignore': Permission denied
    warning: unable to access 'C:\Users\Alma/.config/git/ignore': Permission denied
     M "ai-chats/CIN Checker Guidance.md"
     M src/Anatomy.tsx
     M src/App.tsx
     M src/Icon.tsx
     M src/Results.tsx
     M src/ResultsList.tsx
     M src/domain/processBatch.ts
     M src/styles.css
     M tests/browser.mjs
    ?? "ai-chats/Build FileSure Replica.md"
    ?? src/SpreadsheetActions.tsx
    ?? src/domain/spreadsheet.ts
    ✓ • 250ms

## Activity

    file changes: Completed · 3 changes
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\src\Content.tsx
    @@ -94,3 +94,3 @@
       { title: 'Check the batch', body: 'Everything is parsed in your browser. Large lists are paged 50 at a time with running totals.' },
    -  { title: 'Work the errors', body: 'Filter to invalid or needs-review, fix the lines that are wrong, and check again.' },
    +  { title: 'Review your results', body: 'Find errors and duplicates, export filtered results to CSV or copy the full cleaned column back into your spreadsheet.' },
     ]
    @@ -181,6 +181,15 @@
       {
    +    q: 'How do duplicates, copy and CSV export work?',
    +    a: <>
    +      <p>We compare entries after trimming outer spaces and tabs and uppercasing English letters.
    +        Each repeat points to the first matching line. All occurrences stay in the results.</p>
    +      <p>Copy cleaned column keeps the original order, blank lines and invalid entries.
    +        Export CSV saves all matching results across pages. Import registration numbers and serials
    +        as text to keep leading zeros. Both actions prefix potential spreadsheet formulas with an apostrophe.</p>
    +    </>,
    +  },
    +  {
         q: 'Are my identifiers uploaded anywhere?',
    -    a: <p>No. Everything runs in your browser. There is no server, no account, no analytics on what you
    -      paste and no storage — reload the page and it is gone. You can confirm this in your browser&rsquo;s
    -      network panel: checking a batch makes no requests at all.</p>,
    +    a: <p>No. Checks run in your browser. The checker keeps no history. If you choose to copy or
    +      export, your clipboard or downloaded file can retain the data after you close the page.</p>,
       },
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\src\styles.css
    @@ -580,3 +580,28 @@
     
    -.range { margin: 20px 0 10px; font-size: 13px; color: var(--muted); }
    +.spreadsheet {
    +  margin-top: 18px;
    +  display: flex;
    +  flex-wrap: wrap;
    +  align-items: center;
    +  gap: 8px 16px;
    +  color: var(--muted);
    +  font-size: 13px;
    +}
    +.spreadsheet-actions { display: flex; flex-wrap: wrap; gap: 8px; }
    +.spreadsheet-actions button {
    +  display: inline-flex;
    +  justify-content: center;
    +  align-items: center;
    +  gap: 6px;
    +  padding: 9px 12px;
    +  color: var(--action);
    +  background: var(--paper);
    +  border: 1px solid var(--lavender-400);
    +  border-radius: var(--r-button);
    +  font-weight: 600;
    +}
    +.spreadsheet-actions button:enabled:hover { background: var(--lavender-200); }
    +.spreadsheet-actions button:disabled { color: var(--muted); border-color: var(--border); cursor: default; }
    +.spreadsheet [role='status']:not(:empty) { flex-basis: 100%; color: var(--action-deep); }
    +.range { margin: 14px 0 10px; font-size: 13px; color: var(--muted); }
     .range:focus-visible { outline-offset: 4px; }
    @@ -647,2 +672,3 @@
     .badges .warning { background: var(--warning-bg); color: var(--warning); }
    +.badges .duplicate { background: var(--lavender-200); color: var(--action-deep); white-space: normal; }
     
    @@ -960,2 +986,5 @@
       .results h2 { font-size: 24px; }
    +  .spreadsheet-actions { width: 100%; }
    +  .spreadsheet-actions button { flex: 1 0 auto; min-height: 44px; }
    +  .card-title { flex-wrap: wrap; }
       .site-nav { gap: 0; }
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\tests\batch.test.ts
    @@ -107,6 +107,6 @@
       expect(result.rows[0]?.normalized).toBe('L17110MH1973PLC019786')
    -  expect(result.summary).toEqual({total:3, valid:3, invalid:0, needsReview:0})
    +  expect(result.summary).toEqual({total:3, valid:3, invalid:0, needsReview:0, duplicates:1})
     })
     it('does not turn blank lines into failures', () => {
    -  expect(batch(' \t\r\n\r')).toEqual({rows:[],summary:{total:0,valid:0,invalid:0,needsReview:0}})
    +  expect(batch(' \t\r\n\r')).toEqual({rows:[],lineCount:3,summary:{total:0,valid:0,invalid:0,needsReview:0,duplicates:0}})
     })
    @@ -114,3 +114,3 @@
       expect(batch('AAA-0000\n?\nU62011ZZ2020FLC123456\nAAA-0001').summary)
    -    .toEqual({total:4,valid:2,invalid:2,needsReview:2})
    +    .toEqual({total:4,valid:2,invalid:2,needsReview:2,duplicates:0})
     })
    @@ -183,3 +183,3 @@
       const result = batch(input)
    -  expect(result.summary).toEqual({total:1, valid:0, invalid:1, needsReview:0})
    +  expect(result.summary).toEqual({total:1, valid:0, invalid:1, needsReview:0, duplicates:0})
       expect(result.rows).toHaveLength(1)
    @@ -222,3 +222,3 @@
       expect(result.rows[5]?.issues.map(i => i.position)).toEqual([1,4,21])
    -  expect(result.summary).toEqual({total:7,valid:2,invalid:5,needsReview:1})
    +  expect(result.summary).toEqual({total:7,valid:2,invalid:5,needsReview:1,duplicates:1})
     })

## Assistant

The new controls are in place. The sample now starts with the PRD’s four-line paste and adds historical codes, a missing hyphen, FLC and JK. I’m testing spreadsheet edge cases, including formula-like input, tabs, trailing blank lines and denied clipboard access.

## Activity

    file changes: Completed · 1 changes
    Add: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\tests\spreadsheet.test.ts
    import { expect, it } from 'vitest'
    import { processBatch } from '../src/domain/processBatch'
    import { cleanedColumn, resultsCsv } from '../src/domain/spreadsheet'
    
    const batch = (input: string) => processBatch(input, 2026)
    
    it('references the first source line across blank lines, invalid rows and warnings', () => {
      const result = batch('\n aaa-0000 \n?\r\nAAA-0000\n?\naaa-0000\t\nAAA-0001')
      expect(result.rows.map(row => row.duplicateOf)).toEqual([undefined, undefined, 2, 3, 2, undefined])
      expect(result.summary).toEqual({total: 6, valid: 4, invalid: 2, needsReview: 3, duplicates: 3})
    })
    
    it('compares the full normalized value without repairing internal whitespace or lookalikes', () => {
      const prefix = 'A'.repeat(81)
      const result = batch([prefix + 'B', prefix + 'C', 'AAA-0001', 'AAA–0001', 'AAA-00 01'].join('\n'))
      expect(result.summary.duplicates).toBe(0)
    })
    
    it('keeps leading, interior and trailing blank lines, repeats, invalid text and zeros', () => {
      expect(cleanedColumn(batch('\r\n aaa-0001\r \nAAA-0001\n aaa1234 \r\n\n')))
        .toBe('\nAAA-0001\n\nAAA-0001\nAAA1234\n\n')
    })
    
    it('quotes embedded tabs and quotes as one spreadsheet cell', () => {
      expect(cleanedColumn(batch('x\t=y\n"a"'))).toBe('"X\t=Y"\n"""A"""')
    })
    
    it.each(['=1+1', '+1', '-1', '@x', ' \t=1', '\u200b+3', '＝1'])('protects %s in both outputs', input => {
      const result = batch(input)
      const normalized = result.rows[0]!.normalized
      expect(resultsCsv(result.rows)).toContain('"' + "'" + input + '","' + "'" + normalized + '"')
      expect(cleanedColumn(result)).toBe("'" + normalized)
    })
    
    it('escapes CSV delimiters, quotes and Unicode and retains the entire original', () => {
      const original = 'a,"b",Δ' + 'x'.repeat(90)
      const csv = resultsCsv(batch(original).rows)
      expect(csv).toContain('"a,""b"",Δ' + 'x'.repeat(90) + '"')
      expect(csv.split('\r\n')).toHaveLength(3)
    })
    
    it('exports only supplied rows and retains their original status, line numbers and issues', () => {
      const rows = batch('AAA-0000\n\n aaa-0000 \nU62011ZZ2099FLC000000').rows
      const csv = resultsCsv(rows.slice(1))
      expect(csv.split('\r\n')[1]).toMatch(/^"3"," aaa-0000 ","AAA-0000","Valid format","Yes","1","LLP"/)
      expect(csv).toContain('"0000","Warning · Verify')
      expect(csv).toContain('"Invalid under supported rules","Yes"')
      expect(csv).toMatch(/Error · Unsupported.*Error · Year.*Warning · Published.*Warning · Verify/)
    })

## Activity

    $ Set-Location filesure-cin-checker; npm.cmd test; npm.cmd run build
    
    > filesure-cin-checker@0.1.0 test
    > vitest run
    
    
     RUN  v4.1.12 C:/Users/Alma/OneDrive/Desktop/CIN-CHECKER/filesure-cin-checker
    
    
     Test Files  3 passed (3)
          Tests  179 passed (179)
       Start at  23:06:55
       Duration  577ms (transform 335ms, setup 0ms, import 489ms, tests 158ms, environment 0ms)
    
    
    > filesure-cin-checker@0.1.0 build
    > npm run typecheck && vite build
    
    
    > filesure-cin-checker@0.1.0 typecheck
    > tsc --noEmit
    
    vite v7.3.8 building client environment for production...
    transforming...
    ✓ 44 modules transformed.
    rendering chunks...
    computing gzip size...
    dist/index.html                   0.92 kB │ gzip:  0.48 kB
    dist/assets/index-DTGkNnAw.css   21.14 kB │ gzip:  4.97 kB
    dist/assets/index-CPsdaNr-.js   264.68 kB │ gzip: 83.73 kB
    ✓ built in 925ms
    ✓ • 5.37s

## Activity

    file changes: Completed · 1 changes
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\tests\browser.mjs
    @@ -2,3 +2,3 @@
     import assert from 'node:assert/strict'
    -import { existsSync } from 'node:fs'
    +import { existsSync, readFileSync } from 'node:fs'
     import { chromium } from 'playwright'
    @@ -7,3 +7,5 @@
     const sample = [
    -  'L17110MH1973PLC019786', 'U74999LH2021GOI011282', 'AAA-1234',
    +  '  l17110mh1973plc019786', '', 'AAA-2020', 'L17110MH1973PLC019786',
    +  'U74999LH2021GOI011282', 'AAA1234', 'U62011KA2020FLC123456', 'U46593JK2024PTC016378',
    +  'U60231TZ1978PTC000801',
       'U62011ZZ2020PTC123456', 'AAA-0000', 'AB-10000',
    @@ -108,3 +110,3 @@
         assert(await page.locator('.privacy').isVisible())
    -    assert.deepEqual(await page.locator('.example').allTextContents(), ['CIN ' + sample.split('\n')[0], 'LLPIN AAA-1234'])
    +    assert.deepEqual(await page.locator('.example').allTextContents(), ['CIN L17110MH1973PLC019786', 'LLPIN AAA-1234'])
         await shot('empty-' + width)
    @@ -112,3 +114,3 @@
         assert.equal(await input.inputValue(), sample)
    -    assert.equal(await countText(), '6 identifiers')
    +    assert.equal(await countText(), '11 identifiers')
         assert.equal(await entries.count(), 0)
    @@ -116,3 +118,3 @@
         await page.locator('#results-heading:focus').waitFor()
    -    assert.equal(await entries.count(), 6)
    +    assert.equal(await entries.count(), 11)
         assert.equal(await page.locator('table').count(), width >= 960 ? 1 : 0)
    @@ -121,25 +123,26 @@
         assert.equal(await page.locator('thead th[scope=col]').count(), width >= 960 ? 8 : 0)
    -    assert.equal(await page.locator('article dt').count(), width >= 960 ? 0 : 30)
    -    assert.deepEqual(await counts(), ['6', '4', '2', '1'])
    -    assert.equal(await entries.locator('.field-source').count(), 2)
    -    for (const i of [3, 5]) {
    +    assert.equal(await page.locator('article dt').count(), width >= 960 ? 0 : 55)
    +    assert.deepEqual(await counts(), ['11','8','3','3','1'])
    +    assert.equal(await entries.locator('.field-source').count(), 3)
    +    for (const i of [4, 8, 10]) {
           assert.match(await entries.nth(i).locator('.field-source').innerText(), /fields from input only.*Unverified/)
         }
    -    assert.equal(await page.locator('#totals').textContent(), '6 checked, 4 valid, 2 invalid, 1 needs review.')
    +    assert.equal(await page.locator('#totals').textContent(), '11 checked, 8 valid, 3 invalid, 3 need review, 1 duplicate.')
         assert.match(await entries.first().innerText(), /019786/)
    -    assert.match(await entries.nth(1).innerText(), /Ladakh/)
    -    assert.match(await entries.nth(2).innerText(), /Not encoded/)
    -    assert.equal((await entries.nth(2).innerText()).match(/Not applicable/g)?.length, 2)
    -    assert.equal((await entries.nth(2).innerText()).match(/Not encoded/g)?.length, 2)
    -    assert.match(await entries.nth(2).innerText(), /Valid format/)
    -    assert.match(await entries.nth(3).innerText(), /Invalid under supported rules/)
    -    assert.match(await entries.nth(4).innerText(), /Needs review/)
    -    const zeroSerial = await entries.nth(4).locator('.anatomy').ariaSnapshot()
    +    assert.match(await entries.nth(3).innerText(), /Ladakh/)
    +    assert.equal((await entries.nth(1).innerText()).match(/Not applicable/g)?.length, 2)
    +    assert.equal((await entries.nth(1).innerText()).match(/Not encoded/g)?.length, 2)
    +    assert.match(await entries.nth(1).innerText(), /Valid format/)
    +    assert.match(await entries.nth(2).innerText(), /Duplicate of line 1/)
    +    assert.match(await entries.nth(4).innerText(), /Insert an ASCII hyphen/)
    +    assert.match(await entries.nth(8).innerText(), /Invalid under supported rules/)
    +    assert.match(await entries.nth(9).innerText(), /Needs review/)
    +    const zeroSerial = await entries.nth(9).locator('.anatomy').ariaSnapshot()
         assert.match(zeroSerial, /Serial.*Needs review/i)
         assert.doesNotMatch(zeroSerial, /error/i)
    -    assert.doesNotMatch(await entries.nth(2).locator('.anatomy').ariaSnapshot(), /needs review|error/i)
    -    assert.match(await entries.nth(5).innerText(), /Invalid format/)
    -    assert.equal(await entries.nth(5).locator('.warning').count(), 0)
    -    assert.match(await entries.nth(5).innerText(), /position 4.*position 3/)
    -    assert.doesNotMatch(await entries.nth(5).innerText(), /Serial/)
    +    assert.doesNotMatch(await entries.nth(1).locator('.anatomy').ariaSnapshot(), /needs review|error/i)
    +    assert.match(await entries.last().innerText(), /Invalid format/)
    +    assert.equal(await entries.last().locator('.warning').count(), 0)
    +    assert.match(await entries.last().innerText(), /position 4.*position 3/)
    +    assert.doesNotMatch(await entries.last().innerText(), /Serial/)
         await layout()
    @@ -150,7 +153,7 @@
         await page.keyboard.press('Space')
    -    assert.equal(await entries.count(), 4)
    -    for (const [i, lines] of [[1, [1,2,3,5]], [2, [4,6]], [3, [5]], [0, [1,2,3,4,5,6]]]) {
    +    assert.equal(await entries.count(), 8)
    +    for (const [i, lines] of [[1, [1,3,4,5,7,8,9,11]], [2, [6,10,12]], [3, [7,8,11]], [4, [4]], [0, [1,3,4,5,6,7,8,9,10,11,12]]]) {
           await filters.nth(i).click()
           assert.equal(await filters.nth(i).getAttribute('aria-pressed'), 'true')
    -      assert.deepEqual(await counts(), ['6', '4', '2', '1'])
    +      assert.deepEqual(await counts(), ['11','8','3','3','1'])
           const displayed = await page.locator('tbody th, .card-title h3').allInnerTexts()
    @@ -175,3 +178,3 @@
       await check.click()
    -  assert.deepEqual(await counts(), ['4','1','3','1'])
    +  assert.deepEqual(await counts(), ['4','1','3','1','0'])
       assert.equal(await entries.first().locator('.issues li').count(), 4)
    @@ -181,3 +184,3 @@
       assert.match(await entries.last().innerText(), /Pune jurisdiction/)
    -  await filters.last().click()
    +  await filters.nth(3).click()
       assert.equal(await entries.count(), 1)
    @@ -193,3 +196,3 @@
       // Exercise the independent release fixtures on both result layouts.
    -  const submitLines = async (lines, expected) => {
    +  const submitLines = async (lines, expected, duplicates = 0) => {
         await input.fill(lines.join('\n'))
    @@ -198,3 +201,3 @@
         await page.locator('#results-heading:focus').waitFor()
    -    assert.deepEqual(await counts(), expected.map(String))
    +    assert.deepEqual(await counts(), [...expected, duplicates].map(String))
         assert.equal(await entries.count(), expected[0])
    @@ -209,3 +212,3 @@
         await check.click()
    -    assert.deepEqual(await counts(), ['2','1','1','0'])
    +    assert.deepEqual(await counts(), ['2','1','1','0','0'])
         assert.match((await messages(0))[0], /non-breaking space \(U\+00A0\) at position 9/)
    @@ -224,3 +227,3 @@
         assert.equal(await help.getAttribute('aria-expanded'), 'false')
    -    await submitLines(['  l17110mh1973plc019786', '', 'AAA-2020', 'L17110MH1973PLC019786'], [3,3,0,0])
    +    await submitLines(['  l17110mh1973plc019786', '', 'AAA-2020', 'L17110MH1973PLC019786'], [3,3,0,0], 1)
         assert.deepEqual(await page.locator('.identifier').allInnerTexts(),
    @@ -263,3 +266,3 @@
         assert.match(await page.locator('.no-matches').innerText(), /No identifiers match/)
    -    assert.deepEqual(await counts(), ['5','0','5','1'])
    +    assert.deepEqual(await counts(), ['5','0','5','1','0'])
         await page.getByRole('button', {name: 'Show all results'}).click()
    @@ -302,3 +305,3 @@
       })
    -  for (const control of [...await filters.all(), page.getByRole('button', {name:'Next'})]) {
    +  for (const control of [...await filters.all(), ...await page.locator('.spreadsheet-actions button').all(), page.getByRole('button', {name:'Next'})]) {
         await page.keyboard.press('Tab')
    @@ -393,6 +396,6 @@
           if (trial > 0) times.push(Number(ms.toFixed(1)))
    -      assert.deepEqual(await counts(), invalid ? ['10,000','0','10,000','0'] : ['10,000','10,000','0','0'])
    +      assert.deepEqual(await counts(), invalid ? ['10,000','0','10,000','0','9,999'] : ['10,000','10,000','0','0','9,999'])
           assert.equal(await page.locator('#totals').textContent(), invalid
    -        ? '10,000 checked, 0 valid, 10,000 invalid, 0 need review.'
    -        : '10,000 checked, 10,000 valid, 0 invalid, 0 need review.')
    +        ? '10,000 checked, 0 valid, 10,000 invalid, 0 need review, 9,999 duplicates.'
    +        : '10,000 checked, 10,000 valid, 0 invalid, 0 need review, 9,999 duplicates.')
           assert.equal(await entries.count(), 50)

## Activity

    file changes: Completed · 1 changes
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\tests\browser.mjs
    @@ -294,2 +294,54 @@
     
    +  // Exercise real local downloads and stub clipboard writes to protect the user's clipboard.
    +  const csv = page.getByRole('button', {name: /Export CSV/})
    +  const copy = page.getByRole('button', {name: 'Copy cleaned column'})
    +  const downloadCsv = async () => {
    +    const [file] = await Promise.all([page.waitForEvent('download'), csv.click()])
    +    const data = readFileSync(await file.path(), 'utf8')
    +    assert(data.startsWith('\uFEFF"Line"'))
    +    await file.delete()
    +    return data.trimEnd().split('\r\n').slice(1)
    +  }
    +  await page.evaluate(() => {
    +    Object.defineProperty(navigator, 'clipboard', {configurable: true, value: {
    +      writeText: async text => { window.copiedColumn = text },
    +    }})
    +  })
    +  for (const width of [360, 1440]) {
    +    await page.setViewportSize({width, height: 900})
    +    const source = ['', ' aaa-0001 ', '', ...Array(51).fill('AAA-0001'), '=1+1', '']
    +    await input.fill(source.join('\n'))
    +    await check.click()
    +    assert.deepEqual(await counts(), ['53','52','1','0','51'])
    +    await page.getByRole('button', {name: 'Next'}).click()
    +    await filters.last().click()
    +    assert.equal(await page.locator('.range').innerText(), 'Duplicates · Showing 1–50 of 51')
    +    await page.getByRole('button', {name: 'Next'}).click()
    +    assert.match(await entries.first().innerText(), /Duplicate of line 2/)
    +    const repeats = await downloadCsv()
    +    assert.equal(repeats.length, 51)
    +    assert.match(repeats[0], /^"4","AAA-0001","AAA-0001","Valid format","No","2"/)
    +    assert.match(repeats.at(-1), /^"54",/)
    +    await copy.click()
    +    assert.equal(await page.evaluate(() => window.copiedColumn),
    +      ['', 'AAA-0001', '', ...Array(51).fill('AAA-0001'), "'=1+1", ''].join('\n'))
    +    await filters.first().click()
    +    const all = await downloadCsv()
    +    assert.equal(all.length, 53)
    +    assert.match(all.at(-1), /^"55","'=1\+1","'=1\+1"/)
    +    await filters.nth(3).click()
    +    assert(await csv.isDisabled())
    +    await layout()
    +  }
    +  await page.evaluate(() => { navigator.clipboard.writeText = async () => { throw Error('denied') } })
    +  await copy.click()
    +  const fallback = page.getByLabel('Cleaned column', {exact:true})
    +  assert.equal(await fallback.inputValue(), await page.evaluate(() => window.copiedColumn))
    +  await fallback.focus()
    +  assert(await fallback.evaluate(el => el.selectionStart === 0 && el.selectionEnd === el.value.length))
    +  await clear.click()
    +  assert.equal(await fallback.count(), 0)
    +  await page.evaluate(() => { delete navigator.clipboard; delete window.copiedColumn })
    +  console.log('Duplicate filtering, local CSV, aligned copy and clipboard fallback passed')
    +
       await page.setViewportSize({ width: 1440, height: 900 })

## Assistant

All 179 unit tests passed, and the production build succeeded. The browser tests are now checking real CSV downloads from page two, including whether they contain page one’s matches. Clipboard writes are simulated so the tests leave your clipboard untouched.

## Activity

    $ Set-Location filesure-cin-checker; Get-Content -Encoding utf8 README.md | Select-Object -Skip 68 -First 68; git diff --stat -- src tests; git diff --check -- src tests; Get-ChildItem test-results/results* | Select-Object Name,Length,LastWriteTime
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
    | [processBatch.ts](src/domain/processBatch.ts) | Process submitted lines and derive verdicts and totals from issues via `statusOf`. |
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
    | Domain and regression tests | 166 passed, 0 failed (83 in `cin.test.ts`, 83 in `batch.test.ts`) |
    | Browser regression script | Full pass at 1440, 1024, 768, 390 and 360 CSS pixels |
    | Responsive sweep, 320–1920 | No page-level horizontal scrolling, no overflowing element, header on one row |
    | Primary action above the fold | Reachable without scrolling at all five scripted viewports |
    | Text contrast | 73 distinct text styles measured with alpha compositing, 0 below the WCAG AA threshold |
    | Keyboard and semantics | Focus order correct through header and form; menu closes on Escape and restores focus; accordions toggle `aria-expanded`; one `h1`, ordered headings, no `aside`, every `svg` hidden from assistive tech |
    | Action-triggered network requests | Zero in the tested production preview |
    | Browser storage | None written; reload returns an empty form |
    | 10,000 valid CINs | 71 ms median |
    | 10,000 malformed CINs | 81–94 ms median |
    | Production bundle | 20.1 kB CSS (4.8 kB gzip), 260.8 kB JS (82.1 kB gzip) |
    
    Headless Chrome 159.0.8154.113 on Windows x64, Intel Core i7-12700H, 31.7 GiB RAM. Timing starts at Check and ends with totals and the first 50 rows displayed after two animation frames. Each workload had one warm-up and three timed runs. Paste time is excluded. All 200 pages were checked separately for each workload. The figures above are from two separate clean runs; the malformed median moved between them, so it is given as a range. Timings on a loaded machine are materially worse and should not be compared with these.
    
    Earlier medians of 55.6 ms and 68.1 ms were recorded before the segment strip was added to each rendered row. Rendering each row's segments costs a modest amount; the figures above supersede them. The eight axe-core scans reported in the [QA report](docs/frontend-qa.md) covered the previous interface and **have not been re-run against the redesign**, because the scanner needs a separate dependency install. The contrast, keyboard and semantics rows above were measured directly instead.
    
    The [QA report](docs/frontend-qa.md) includes fixtures, corrections, screenshots and supplemental accessibility and zoom checks. Those supplemental probes are separate from the browser regression script. See the [test plan](docs/test-plan.md) for domain-only benchmarks, the [design reference](docs/design-reference.md) for the redesign verification log and the [release checklist](docs/release-checklist.md) for the clean rerun.
    
    ## Limitations
    
    - A genuine historical code may be missing from local reference data. There is no registry check, industry-name lookup or proof of ownership. Severely damaged lines may have only a general diagnosis.
    - Processing runs on the main thread and retains the batch in memory. Timing varies by hardware and input. Pagination limits rendered rows.
    - Full WCAG compliance, manual screen-reader announcements, physical mobile devices, Firefox and Safari remain unverified. Automated accessibility scanning has not been repeated since the redesign. Public hosting still needs a separate check.
    - Live-site mobile screenshots of the design reference were not captured; the automated window would not resize below roughly 1674 pixels. Responsive intent was taken from the reference site's own media-query list, and this build's behaviour was measured directly from 320 to 1920.
    warning: in the working copy of 'filesure-cin-checker/src/App.tsx', LF will be replaced by CRLF the next time Git touches it
    warning: in the working copy of 'filesure-cin-checker/src/Icon.tsx', LF will be replaced by CRLF the next time Git touches it
    warning: in the working copy of 'filesure-cin-checker/src/domain/processBatch.ts', LF will be replaced by CRLF the next time Git touches it
    warning: in the working copy of 'filesure-cin-checker/tests/batch.test.ts', LF will be replaced by CRLF the next time Git touches it
     filesure-cin-checker/src/Anatomy.tsx            |  29 +++--
     filesure-cin-checker/src/App.tsx                |   8 +-
     filesure-cin-checker/src/Content.tsx            |  17 ++-
     filesure-cin-checker/src/Icon.tsx               |   2 +
     filesure-cin-checker/src/Results.tsx            |  17 ++-
     filesure-cin-checker/src/ResultsList.tsx        |  15 ++-
     filesure-cin-checker/src/domain/processBatch.ts |  28 ++++-
     filesure-cin-checker/src/styles.css             |  42 +++++++-
     filesure-cin-checker/tests/batch.test.ts        |  10 +-
     filesure-cin-checker/tests/browser.mjs          | 135 ++++++++++++++++++------
     10 files changed, 225 insertions(+), 78 deletions(-)
    warning: in the working copy of 'filesure-cin-checker/src/App.tsx', LF will be replaced by CRLF the next time Git touches it
    warning: in the working copy of 'filesure-cin-checker/src/Icon.tsx', LF will be replaced by CRLF the next time Git touches it
    warning: in the working copy of 'filesure-cin-checker/src/domain/processBatch.ts', LF will be replaced by CRLF the next time Git touches it
    warning: in the working copy of 'filesure-cin-checker/tests/batch.test.ts', LF will be replaced by CRLF the next time Git touches it
    
    Name             Length LastWriteTime
    ----             ------ -------------
    results-1024.png 807330 30-12-2026 23:08:10
    results-1440.png 813804 30-12-2026 23:08:09
    results-360.png  803431 30-12-2026 23:08:12
    results-390.png  808213 30-12-2026 23:08:11
    results-768.png  863947 30-12-2026 23:08:10
    
    
    ✓ • 536ms

## Activity

    $ Set-Location filesure-cin-checker; node tests/scan.mjs
    1440 empty {"axe":"4.11.1","pass":42,"review":["color-contrast"],"violations":[]}
    1440 error {"axe":"4.11.1","pass":42,"review":["color-contrast"],"violations":[]}
    1440 sample {"axe":"4.11.1","pass":48,"review":["color-contrast"],"violations":[]}
    normal 482 SPAN.seg-pos 4.652 below 0
    []
    large 10 SPAN. 3.455 below 0
    []
    min control height 30.578125
    rendered fg/bg [
      [ '.primary', '14px', 'rgb(255, 255, 255)', 'rgb(134, 77, 148)' ],
      [ 'h1 span', '36px', 'rgb(168, 96, 185)', 'rgba(0, 0, 0, 0)' ],
      [ '.success', '12px', 'rgb(21, 128, 61)', 'rgb(236, 253, 243)' ],
      [ '.error', '12px', 'rgb(185, 28, 28)', 'rgb(254, 242, 242)' ],
      [ '.warning', '12px', 'rgb(167, 87, 7)', 'rgb(255, 246, 237)' ],
      [ '#hint', '13px', 'rgb(107, 110, 120)', 'rgba(0, 0, 0, 0)' ],
      [ 'textarea', '14px', 'rgb(25, 40, 57)', 'rgb(255, 255, 255)' ],
      [
        '.filters [aria-pressed=true]',
        '14px',
        'rgb(134, 77, 148)',
        'rgb(246, 239, 248)'
      ]
    ]
    AX [
      [ 'region', 'Results', undefined, undefined ],
      [
        'heading',
        'Results',
        '11 checked, 8 valid, 3 invalid, 3 need review, 1 duplicate.',
        undefined
      ],
      [ 'status', '', undefined, 'polite' ],
      [ 'status', '', undefined, 'polite' ],
      [
        'table',
        'Checked identifiers by source line',
        undefined,
        undefined
      ],
      [ 'StaticText', 'Results', undefined, undefined ],
      [
        'textbox',
        'Enter identifiers',
        'One CIN or LLPIN per line',
        undefined
      ],
      [ 'status', '', undefined, undefined ],
      [ 'InlineTextBox', 'Results', undefined, undefined ],
      [ 'StaticText', 'Enter identifiers', undefined, undefined ],
      [ 'InlineTextBox', 'Enter identifiers', undefined, undefined ]
    ]
    1440 no matches {"axe":"4.11.1","pass":44,"review":["color-contrast"],"violations":[]}
    360 empty {"axe":"4.11.1","pass":43,"review":["color-contrast"],"violations":[]}
    360 error {"axe":"4.11.1","pass":43,"review":["color-contrast"],"violations":[]}
    360 sample {"axe":"4.11.1","pass":44,"review":["color-contrast"],"violations":[]}
    normal 571 SPAN.seg-pos 4.652 below 0
    []
    large 12 SPAN. 3.440 below 0
    []
    min control height 30.578125
    360 no matches {"axe":"4.11.1","pass":44,"review":["color-contrast"],"violations":[]}
    contrast 390
    normal 565 SPAN. 4.618 below 0
    []
    large 12 SPAN. 3.417 below 0
    []
    contrast 768
    normal 532 SPAN.seg-pos 4.652 below 0
    []
    large 10 SPAN. 3.446 below 0
    []
    contrast 1024
    normal 516 SPAN.seg-pos 4.652 below 0
    []
    large 10 SPAN. 3.523 below 0
    []
    ✓ • 7.59s

## Activity

    $ Set-Location filesure-cin-checker; npm.cmd run test:browser
    
    > filesure-cin-checker@0.1.0 test:browser
    > node tests/browser.mjs
    
    Browser 159.0.8154.113
    Initial local requests /, fonts/geist.woff2, fonts/geist-mono.woff2, assets/index-CPsdaNr-.js, assets/index-DTGkNnAw.css, checker.svg
    Initial, focus order, keyboard submit, blank, Unicode and clear passed
    1440px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    1024px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    768px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    390px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    360px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    Overlapping warnings, ordered issues, raw text, historical notes and empty filter passed
    360px: release fixtures B–E and invisible suffixes passed
    1440px: release fixtures B–E and invisible suffixes passed
    Duplicate filtering, local CSV, aligned copy and clipboard fallback passed
    Duplicates, source lines, 50/51, keyboard paging, filter reset and final-page edit passed
    Large paste followed by select-all and deletion cleared the submitted value
    10,000 valid CINs: Check to settled first page in ms [ 78.9, 80.2, 72.8 ]
    valid: all 200 pages verified in order
    10,000 malformed CINs: Check to settled first page in ms [ 81.2, 77.4, 70.6 ]
    malformed: all 200 pages verified in order
    Unexpected or post-load requests: 0
    No action requests, console output, page errors, URL changes or browser storage. Reload empty.
    ✓ • 27.64s

## Activity

    $ Set-Location filesure-cin-checker; @'
        import {chromium} from 'playwright'
        import {preview} from 'vite'
        const server=await preview({preview:{host:'127.0.0.1',port:4191}})
        const b=await chromium.launch({channel:'chrome'})
        try{
         const p=await b.newPage()
         await p.goto(server.resolvedUrls.local[0],{waitUntil:'networkidle'})
         await p.click('.sample')
         await p.click('.primary')
         await p.waitForSelector('#results-heading:focus')
         for(const width of [1440,960,768,360,320]){
          await p.setViewportSize({width,height:990})
          await p.waitForTimeout(130)
          await p.locator('#results-heading').evaluate(e=>e.scrollIntoView({block:'start'}))
          console.log(width,await p.evaluate(()=>[...document.querySelectorAll('html,.results *:not(.sr-only)')].filter(n=>n.clientWidth && n.scrollWidth>n.clientWidth+1).map(e=>e.className).slice(0,8)))
          if(width===1440||width===360)await p.screenshot({path:'test-results/features-'+width+'.png'})
         }
        }finally{await b.close();await server.close()}
        '@ | node --input-type=module
    1440 []
    960 [ 'table-wrapper' ]
    768 []
    360 []
    320 []
    ✓ • 3.36s

## Activity

    Viewed image C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\test-results\features-360.png

## Activity

    Viewed image C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\test-results\features-1440.png

## Activity

    $ Set-Location filesure-cin-checker; rg -n -C 4 '1024|960|scroll-margin|sticky|\.identifier|white-space: nowrap' src/styles.css; Get-Content -Encoding utf8 src/Results.tsx
    84-body, h1, h2, h3, p, ul, ol, dl, dd, figure { margin: 0; }
    85-ul, ol { padding: 0; list-style: none; }
    86-body { background: var(--paper); }
    87-h1, h2, h3, label, strong, dt { color: var(--ink); font-weight: 600; }
    88:code, .identifier { font-family: var(--mono); }
    89-svg { flex: none; }
    90-a { color: var(--action); }
    91-
    92-.sr-only {
    --
    96-  margin: -1px;
    97-  padding: 0;
    98-  overflow: hidden;
    99-  clip-path: inset(50%);
    100:  white-space: nowrap;
    101-  border: 0;
    102-}
    103-
    104-:focus-visible {
    --
    127-
    128-/* ----------------------------------------------------------------- header */
    129-
    130-.site-header {
    131:  position: sticky;
    132-  top: 0;
    133-  z-index: 20;
    134-  background: var(--paper);
    135-  border-bottom: 1px solid var(--border);
    --
    168-  font-weight: 500;
    169-  color: var(--muted);
    170-  cursor: pointer;
    171-  text-decoration: none;
    172:  white-space: nowrap;
    173-}
    174-.nav-link:hover { background: var(--lavender-hover); color: var(--action); }
    175-.nav-link.current { background: var(--lavender-200); color: var(--action); }
    176-
    --
    225-  background: var(--action);
    226-  color: #fff;
    227-  font-weight: 600;
    228-  text-decoration: none;
    229:  white-space: nowrap;
    230-}
    231-.header-cta:hover { background: var(--action-deep); }
    232-.cta-word::after { content: '\00a0'; }
    233-
    --
    529-/* ---------------------------------------------------------------- results */
    530-
    531-.results {
    532-  padding: 40px 0 8px;
    533:  scroll-margin-top: 72px;
    534-}
    535-.results h2 { font-size: 28px; letter-spacing: -0.6px; }
    536-.results h2:focus-visible { outline-offset: 4px; }
    537-
    --
    622-  text-transform: uppercase;
    623-  color: var(--muted);
    624-  background: var(--surface-2);
    625-  border-bottom: 1px solid var(--border);
    626:  white-space: nowrap;
    627-}
    628-tbody + tbody { border-top: 1px solid var(--border); }
    629-tbody th[scope='row'] {
    630-  padding: 14px 16px;
    --
    646-  margin-top: 3px;
    647-  font-size: 11px;
    648-  color: var(--muted);
    649-}
    650:.identifier {
    651-  display: block;
    652-  font-size: 13px;
    653-  font-weight: 500;
    654-  color: var(--ink);
    --
    663-  padding: 3px 9px;
    664-  border-radius: var(--r-pill);
    665-  font-size: 12px;
    666-  font-weight: 600;
    667:  white-space: nowrap;
    668-}
    669-.badges svg { width: 14px; height: 14px; }
    670-.badges .success { background: var(--success-bg); color: var(--success); }
    671-.badges .error { background: var(--error-bg); color: var(--error); }
    --
    700-  gap: 12px;
    701-  margin-bottom: 10px;
    702-}
    703-.card-title h3 { font-size: 13px; font-weight: 600; color: var(--muted); }
    704:.result-card .identifier { margin-bottom: 2px; }
    705-.result-card small { display: block; font-size: 11px; color: var(--muted); }
    706-.results .field-source { color: var(--body); font-size: 12px; font-weight: 500; }
    707-.result-card dl {
    708-  margin-top: 12px;
    --
    948-.footer-privacy { display: inline-flex; align-items: center; gap: 7px; }
    949-
    950-/* ------------------------------------------------------------- responsive */
    951-
    952:@media (max-width: 1024px) {
    953-  .hero { grid-template-columns: 1fr; gap: 28px; }
    954-  .preview { max-width: 560px; }
    955-  h1 { font-size: 34px; }
    956-}
    --
    1003-    width: 1px;
    1004-    height: 1px;
    1005-    overflow: hidden;
    1006-    clip-path: inset(50%);
    1007:    white-space: nowrap;
    1008-  }
    1009-  .header-inner { padding-inline: 14px; gap: 10px; }
    1010-  .header-cta { padding: 8px 10px; font-size: 13px; }
    1011-  .nav-link { padding: 7px 9px; }
    --
    1022-    width: 1px;
    1023-    height: 1px;
    1024-    overflow: hidden;
    1025-    clip-path: inset(50%);
    1026:    white-space: nowrap;
    1027-  }
    1028-  .header-inner { gap: 8px; padding-inline: 12px; }
    1029-}
    1030-
    import { useEffect, useMemo, useRef, useState } from 'react'
    import { flushSync } from 'react-dom'
    import { type Batch, statusOf } from './domain/processBatch'
    import { Icon } from './Icon'
    import { ResultsList } from './ResultsList'
    import { SpreadsheetActions } from './SpreadsheetActions'
    
    const pageSize = 50
    const filters = {
      total: 'All',
      valid: 'Valid',
      invalid: 'Invalid',
      needsReview: 'Needs review',
      duplicates: 'Duplicates',
    }
    const filterIcons = { valid: 'check', invalid: 'error', needsReview: 'warning', duplicates: 'copy' } as const
    type Filter = keyof typeof filters
    const number = (value: number) => value.toLocaleString('en-IN')
    
    export function Results({ batch }: { batch: Batch }) {
      const [filter, setFilter] = useState<Filter>('total')
      const [page, setPage] = useState(1)
      const heading = useRef<HTMLHeadingElement>(null)
      const range = useRef<HTMLParagraphElement>(null)
      const { rows, summary } = batch
    
      useEffect(() => {
        setPage(1)
        setFilter('total')
        heading.current?.focus({ preventScroll: true })
        heading.current?.scrollIntoView({ block: 'start' })
      }, [batch])
    
      const matches = useMemo(() => filter === 'total' ? rows : rows.filter(row => {
        if (filter === 'duplicates') return row.duplicateOf !== undefined
        const status = statusOf(row)
        return filter === 'invalid' ? !status.valid : status[filter]
      }), [rows, filter])
    
      const pages = Math.ceil(matches.length / pageSize)
      const start = (page - 1) * pageSize
      const visible = matches.slice(start, start + pageSize)
    
      function changeFilter(next: Filter) {
        setFilter(next)
        setPage(1)
      }
    
      function changePage(next: number) {
        // Focus and scroll against the new range, including on a short final page.
        flushSync(() => setPage(next))
        range.current?.focus({ preventScroll: true })
        range.current?.scrollIntoView({ block: 'start' })
      }
    
      return <section className="results" aria-labelledby="results-heading">
        <div className="shell">
        <h2 id="results-heading" tabIndex={-1} ref={heading} aria-describedby="totals">Results</h2>
        <span id="totals" className="sr-only">
          {number(summary.total)} checked, {number(summary.valid)} valid, {number(summary.invalid)} invalid,{' '}
          {number(summary.needsReview)} {summary.needsReview === 1 ? 'needs' : 'need'} review,{' '}
          {number(summary.duplicates)} {summary.duplicates === 1 ? 'duplicate' : 'duplicates'}.
        </span>
        <div className="filters" role="group" aria-label="Filter results">
          {(Object.keys(filters) as Filter[]).map(key =>
            <button type="button" key={key} aria-pressed={filter === key} onClick={() => changeFilter(key)}>
              {key !== 'total' && <Icon name={filterIcons[key]} />}
              {filters[key]} <strong>{number(summary[key])}</strong>
            </button>
          )}
        </div>
        {(summary.needsReview > 0 || summary.duplicates > 0) && <p className="overlap">
          Review and duplicate counts can overlap with valid and invalid results. Only repeats count as duplicates.
        </p>}
        <div className="trust" role="note">
          <Icon name="info" />
          <div><strong>Format check only</strong>
            <p>This tool validates identifier formats and supported encoded values. It does not confirm issuance, registration or current status with the Ministry of Corporate Affairs (MCA). Historical reference coverage may be incomplete.</p>
          </div>
        </div>
    
        <SpreadsheetActions key={filter} batch={batch} matches={matches} filterLabel={filters[filter]} />
        <p className="range" ref={range} tabIndex={-1} role="status" aria-atomic="true">
          {filters[filter]} · {matches.length
            ? 'Showing ' + number(start + 1) + '–' + number(start + visible.length) + ' of ' + number(matches.length)
            : 'No matching identifiers'}
        </p>
        {matches.length ? <ResultsList rows={visible} /> :
          <div className="no-matches">
            <p>No identifiers match this filter.</p>
            <button type="button" onClick={() => {
              changeFilter('total')
              heading.current?.focus()
            }}>Show all results</button>
          </div>}
        {pages > 1 && <nav className="pagination" aria-label="Result pages">
          <button aria-label="First page" disabled={page === 1} onClick={() => changePage(1)}><Icon name="first" /></button>
          <button disabled={page === 1} onClick={() => changePage(page - 1)}>Previous</button>
          <span>Page {page} of {pages}</span>
          <button disabled={page === pages} onClick={() => changePage(page + 1)}>Next</button>
          <button aria-label="Last page" disabled={page === pages} onClick={() => changePage(pages)}><Icon name="last" /></button>
        </nav>}
        </div>
      </section>
    }
    ✓ • 142ms

## Activity

    file changes: Completed · 2 changes
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\src\styles.css
    @@ -530,6 +530,4 @@
     
    -.results {
    -  padding: 40px 0 8px;
    -  scroll-margin-top: 72px;
    -}
    +.results { padding: 40px 0 8px; }
    +.results h2, .range { scroll-margin-top: 76px; }
     .results h2 { font-size: 28px; letter-spacing: -0.6px; }
    @@ -951,2 +949,7 @@
     
    +@media (min-width: 960px) and (max-width: 1120px) {
    +  thead th, tbody th[scope='row'], tbody td { padding-inline: 8px; }
    +  .badges span { white-space: normal; }
    +}
    +
     @media (max-width: 1024px) {
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\tests\browser.mjs
    @@ -55,3 +55,3 @@
         const overflow = await page.evaluate(() => {
    -      const nodes = document.querySelectorAll('html, form, button, td, th, .result-card, .identifier, .trust')
    +      const nodes = document.querySelectorAll('html, form, button, .table-wrapper, td, th, .result-card, .identifier, .trust')
           return [...nodes].filter(el => el.scrollWidth > el.clientWidth + 1).map(el => el.tagName + '.' + el.className)
    @@ -103,3 +103,3 @@
     
    -  for (const [width, height] of [[1440,900], [1024,768], [768,1024], [390,844], [360,800]]) {
    +  for (const [width, height] of [[1440,900], [1024,768], [960,900], [768,1024], [390,844], [360,800]]) {
         await page.setViewportSize({ width, height })
    @@ -118,2 +118,4 @@
         await page.locator('#results-heading:focus').waitFor()
    +    assert(await page.evaluate(() => document.querySelector('#results-heading').getBoundingClientRect().top >=
    +      document.querySelector('.site-header').getBoundingClientRect().bottom))
         assert.equal(await entries.count(), 11)

## Activity

    $ Set-Location filesure-cin-checker; npm.cmd run build; npm.cmd test; git status --short
    
    > filesure-cin-checker@0.1.0 build
    > npm run typecheck && vite build
    
    
    > filesure-cin-checker@0.1.0 typecheck
    > tsc --noEmit
    
    vite v7.3.8 building client environment for production...
    transforming...
    ✓ 44 modules transformed.
    rendering chunks...
    computing gzip size...
    dist/index.html                   0.92 kB │ gzip:  0.48 kB
    dist/assets/index-DAw7KT3m.css   21.29 kB │ gzip:  5.01 kB
    dist/assets/index-QQk0WxiY.js   264.68 kB │ gzip: 83.73 kB
    ✓ built in 842ms
    
    > filesure-cin-checker@0.1.0 test
    > vitest run
    
    
     RUN  v4.1.12 C:/Users/Alma/OneDrive/Desktop/CIN-CHECKER/filesure-cin-checker
    
    
     Test Files  3 passed (3)
          Tests  179 passed (179)
       Start at  23:09:07
       Duration  539ms (transform 304ms, setup 0ms, import 456ms, tests 158ms, environment 0ms)
    
    warning: unable to access 'C:\Users\Alma/.config/git/ignore': Permission denied
    warning: unable to access 'C:\Users\Alma/.config/git/ignore': Permission denied
     M "ai-chats/CIN Checker Guidance.md"
     M src/Anatomy.tsx
     M src/App.tsx
     M src/Content.tsx
     M src/Icon.tsx
     M src/Results.tsx
     M src/ResultsList.tsx
     M src/domain/processBatch.ts
     M src/styles.css
     M tests/batch.test.ts
     M tests/browser.mjs
    ?? "ai-chats/Build FileSure Replica.md"
    ?? src/SpreadsheetActions.tsx
    ?? src/domain/spreadsheet.ts
    ?? tests/spreadsheet.test.ts
    ✓ • 5.32s

## Assistant

The download and clipboard tests passed on desktop and mobile. I also found two layout issues during inspection. The sticky header could cover the Results heading, and the table clipped at 960 pixels. I’ve corrected both and added regression checks.

## Activity

    $ Set-Location filesure-cin-checker; @'
        import {chromium} from 'playwright'
        import {preview} from 'vite'
        const server=await preview({preview:{host:'127.0.0.1',port:4191}})
        const b=await chromium.launch({channel:'chrome'})
        try{
         const p=await b.newPage()
         await p.goto(server.resolvedUrls.local[0],{waitUntil:'networkidle'})
         await p.click('.sample')
         await p.click('.primary')
         await p.waitForSelector('#results-heading:focus')
         for(const width of [1440,960,768,360,320]){
          await p.setViewportSize({width,height:990})
          await p.waitForTimeout(130)
          await p.locator('#results-heading').evaluate(e=>e.scrollIntoView({block:'start'}))
          console.log(width,await p.evaluate(()=>[...document.querySelectorAll('html,.results *:not(.sr-only)')].filter(n=>n.clientWidth && n.scrollWidth>n.clientWidth+1).map(e=>e.className).slice(0,8)))
          if(width===1440||width===360)await p.screenshot({path:'test-results/features-'+width+'.png'})
         }
        }finally{await b.close();await server.close()}
        '@ | node --input-type=module
    1440 []
    960 []
    768 []
    360 []
    320 []
    ✓ • 3.34s

## Activity

    Viewed image C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\test-results\features-360.png

## Activity

    Viewed image C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\test-results\features-1440.png

## Activity

    $ Set-Location filesure-cin-checker; Get-Content -Encoding utf8 README.md | Select-Object -Skip 28 -First 23; Get-Content .gitignore; Get-Content ../.gitignore
    ## The page
    
    | Section | Purpose |
    | --- | --- |
    | Header | Sticky navigation with a Free Tools menu linking to FileSure's live tools. The checker marks itself as the current entry and as a prototype. |
    | Hero | Free-tool label, heading, description, the input, and a preview card produced by running the real engine on the documented example. |
    | Reference figures | Facts about this build's own reference data: identifier lengths, 43 jurisdiction codes, 12 company type codes. Not registry statistics. |
    | Results | Totals, four filters, the MCA trust notice, the table or cards, segments and diagnostics, and pagination. |
    | What you get | Six capabilities, including historical code coverage and how uncertainty is reported. |
    | How it works | Three steps: paste, check, work the errors. |
    | Questions | Six-item accordion. The first answers the question that matters most: a valid result is not proof of registration. |
    | The formats | Accordion covering CIN fields, LLPIN fields and which codes are recognised. |
    | Footer | Navigation plus an explicit notice that this is an unaffiliated prototype performing no MCA lookup. |
    
    ## Screenshots
    
    ![Desktop production build showing the hero, input and decoded preview](docs/qa/desktop.png)
    
    [Empty input](docs/qa/empty-1440.png) · [Detailed errors](docs/qa/invalid-result.png) · [Tablet](docs/qa/results-768.png) · [Mobile cards](docs/qa/mobile.png) · [360px diagnostics](docs/qa/diagnostics-360.png) · [200% zoom](docs/qa/zoom-viewport.png)
    
    All screenshots were regenerated from the current production build on 30 December 2026.
    
    ## Design
    node_modules/
    dist/
    coverage/
    playwright-report/
    test-results/
    *.log
    .env
    .env.*
    # Local configuration and deployment state at any directory depth
    .env
    .env.*
    .npmrc
    .vercel/
    *.key
    *.pem
    *.p12
    *.pfx
    
    # Generated files, including accidental runs from the Git root
    node_modules/
    dist/
    coverage/
    playwright-report/
    test-results/
    blob-report/
    .playwright/
    *.tsbuildinfo
    *.log
    *.tmp
    *.swp
    *.bak
    .DS_Store
    Thumbs.db
    ✓ • 268ms

## Activity

    $ Set-Location filesure-cin-checker; npm.cmd run test:browser
    
    > filesure-cin-checker@0.1.0 test:browser
    > node tests/browser.mjs
    
    Browser 159.0.8154.113
    Initial local requests /, fonts/geist.woff2, fonts/geist-mono.woff2, assets/index-QQk0WxiY.js, assets/index-DAw7KT3m.css, checker.svg
    Initial, focus order, keyboard submit, blank, Unicode and clear passed
    1440px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    1024px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    960px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    768px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    390px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    360px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    Overlapping warnings, ordered issues, raw text, historical notes and empty filter passed
    360px: release fixtures B–E and invisible suffixes passed
    1440px: release fixtures B–E and invisible suffixes passed
    Duplicate filtering, local CSV, aligned copy and clipboard fallback passed
    Duplicates, source lines, 50/51, keyboard paging, filter reset and final-page edit passed
    Large paste followed by select-all and deletion cleared the submitted value
    10,000 valid CINs: Check to settled first page in ms [ 67.7, 64.3, 63.3 ]
    valid: all 200 pages verified in order
    10,000 malformed CINs: Check to settled first page in ms [ 82.8, 70.1, 69 ]
    malformed: all 200 pages verified in order
    Unexpected or post-load requests: 0
    No action requests, console output, page errors, URL changes or browser storage. Reload empty.
    ✓ • 27.08s

## Activity

    $ Set-Location filesure-cin-checker; Copy-Item -LiteralPath test-results/features-1440.png,test-results/features-360.png -Destination docs/qa; rg -n -i 'pending|six|four filters|166|duplicate|clipboard|export|public hosting' README.md ../README.md
    ../README.md:5:**Public demo pending** · [Application guide and validation policies](filesure-cin-checker/README.md) · [Design reference and redesign notes](filesure-cin-checker/docs/design-reference.md) · [QA report](filesure-cin-checker/docs/frontend-qa.md) · [Release checklist](filesure-cin-checker/docs/release-checklist.md)
    ../README.md:21:Open the address printed by Vite, select **Try sample**, then **Check identifiers**. The six lines produce four valid and two invalid results. One valid entry also needs review. The page below the checker explains the CIN and LLPIN formats, what a valid result does and does not prove, and which jurisdiction and company type codes are recognised.
    ../README.md:36:The latest local run passed 166 domain tests and the full browser regression script at 1440, 1024, 768, 390 and 360 CSS pixels. A sweep from 320 to 1920 found no page-level horizontal scrolling and no overflowing element. Contrast was measured across 73 distinct text styles with none below the WCAG AA threshold. Median time to show the first page for 10,000 CINs was about 71 ms for valid input and 81 to 94 ms for malformed input across two clean runs, modestly slower than the 55.6 ms and 68.1 ms recorded before each row gained a segment strip. The tested production preview made zero action-triggered requests and wrote no browser storage.
    README.md:5:**Public deployment pending** · [GitHub repository](https://github.com/alma-roxane-pereira/CIN-CHECKER) · [Design reference](docs/design-reference.md) · [QA evidence](docs/frontend-qa.md) · [Release checklist](docs/release-checklist.md)
    README.md:24:2. Inspect the sample's six results. Four pass, two fail and one passing LLPIN also needs review. The unsupported jurisdiction `ZZ` and the misplaced hyphen in `AB-10000` have different explanations.
    README.md:36:| Results | Totals, four filters, the MCA trust notice, the table or cards, segments and diagnostics, and pagination. |
    README.md:37:| What you get | Six capabilities, including historical code coverage and how uncertainty is reported. |
    README.md:39:| Questions | Six-item accordion. The first answers the question that matters most: a valid result is not proof of registration. |
    README.md:68:- **Input** — CRLF, CR and LF separate lines. Only outer ASCII spaces and tabs are trimmed. Blank lines are skipped. ASCII letters are uppercased for checking. Source numbers, duplicates and leading zeros are preserved. Multiple identifiers on one line stay together and receive a diagnostic when complete shapes are recognized.
    README.md:69:- **CIN** — 21 characters encode listing (`L` or `U`), five industry digits, two jurisdiction letters, four year digits, three company-type letters and six registration digits. The year must be nonzero and no later than the current year in India. Unsupported reference codes fail under local rules.
    README.md:113:| Domain and regression tests | 166 passed, 0 failed (83 in `cin.test.ts`, 83 in `batch.test.ts`) |
    README.md:135:- Full WCAG compliance, manual screen-reader announcements, physical mobile devices, Firefox and Safari remain unverified. Automated accessibility scanning has not been repeated since the redesign. Public hosting still needs a separate check.
    README.md:144:The redesign repeated that pattern. Six regressions were found by running the build rather than reading it: header overflow at 390 pixels, a wrapping navigation label, overflow at 320–360 after that fix, segments mislabelled when a hyphen is displaced, a lookalike hyphen glyph shown in place of the real character, and seven contrast failures. Each was fixed and re-measured. One browser-test assertion was deliberately extended rather than relaxed, because adding navigation necessarily places header controls ahead of the form in the focus order; the [design reference](docs/design-reference.md) records that change and the reasoning.
    ✓ • 261ms

## Activity

    $ Set-Location filesure-cin-checker; node tests/scan.mjs
    1440 empty {"axe":"4.11.1","pass":42,"review":["color-contrast"],"violations":[]}
    1440 error {"axe":"4.11.1","pass":42,"review":["color-contrast"],"violations":[]}
    1440 sample {"axe":"4.11.1","pass":48,"review":["color-contrast"],"violations":[]}
    normal 482 SPAN.seg-pos 4.652 below 0
    []
    large 10 SPAN. 3.455 below 0
    []
    min control height 30.578125
    rendered fg/bg [
      [ '.primary', '14px', 'rgb(255, 255, 255)', 'rgb(134, 77, 148)' ],
      [ 'h1 span', '36px', 'rgb(168, 96, 185)', 'rgba(0, 0, 0, 0)' ],
      [ '.success', '12px', 'rgb(21, 128, 61)', 'rgb(236, 253, 243)' ],
      [ '.error', '12px', 'rgb(185, 28, 28)', 'rgb(254, 242, 242)' ],
      [ '.warning', '12px', 'rgb(167, 87, 7)', 'rgb(255, 246, 237)' ],
      [ '#hint', '13px', 'rgb(107, 110, 120)', 'rgba(0, 0, 0, 0)' ],
      [ 'textarea', '14px', 'rgb(25, 40, 57)', 'rgb(255, 255, 255)' ],
      [
        '.filters [aria-pressed=true]',
        '14px',
        'rgb(134, 77, 148)',
        'rgb(246, 239, 248)'
      ]
    ]
    AX [
      [ 'region', 'Results', undefined, undefined ],
      [
        'heading',
        'Results',
        '11 checked, 8 valid, 3 invalid, 3 need review, 1 duplicate.',
        undefined
      ],
      [ 'status', '', undefined, 'polite' ],
      [ 'status', '', undefined, 'polite' ],
      [
        'table',
        'Checked identifiers by source line',
        undefined,
        undefined
      ],
      [ 'StaticText', 'Results', undefined, undefined ],
      [
        'textbox',
        'Enter identifiers',
        'One CIN or LLPIN per line',
        undefined
      ],
      [ 'status', '', undefined, undefined ],
      [ 'InlineTextBox', 'Results', undefined, undefined ],
      [ 'StaticText', 'Enter identifiers', undefined, undefined ],
      [ 'InlineTextBox', 'Enter identifiers', undefined, undefined ]
    ]
    1440 no matches {"axe":"4.11.1","pass":44,"review":["color-contrast"],"violations":[]}
    360 empty {"axe":"4.11.1","pass":43,"review":["color-contrast"],"violations":[]}
    360 error {"axe":"4.11.1","pass":43,"review":["color-contrast"],"violations":[]}
    360 sample {"axe":"4.11.1","pass":44,"review":["color-contrast"],"violations":[]}
    normal 571 SPAN.seg-pos 4.652 below 0
    []
    large 12 SPAN. 3.440 below 0
    []
    min control height 30.578125
    360 no matches {"axe":"4.11.1","pass":44,"review":["color-contrast"],"violations":[]}
    contrast 390
    normal 565 SPAN. 4.618 below 0
    []
    large 12 SPAN. 3.417 below 0
    []
    contrast 768
    normal 532 SPAN.seg-pos 4.652 below 0
    []
    large 10 SPAN. 3.446 below 0
    []
    contrast 1024
    normal 490 SPAN.seg-pos 4.652 below 0
    []
    large 10 SPAN. 3.523 below 0
    []
    ✓ • 7.06s

## Activity

    $ Set-Location filesure-cin-checker; @'
        import { chromium } from 'playwright'
        import { preview } from 'vite'
        import path from 'node:path'
        import assert from 'node:assert/strict'
        const server=await preview({preview:{host:'127.0.0.1',port:4190}})
        const ext=path.resolve('test-results/zoom')
        const executablePath=path.join(process.env.LOCALAPPDATA,'ms-playwright','chromium-1234','chrome-win64','chrome.exe')
        const ctx=await chromium.launchPersistentContext('',{executablePath,viewport:null,args:['--headless=new','--window-size=1440,1000','--disable-extensions-except='+ext,'--load-extension='+ext]})
        try {
         const p=ctx.pages()[0]
         p.setDefaultTimeout(4000)
         await p.goto(server.resolvedUrls.local[0],{waitUntil:'networkidle'})
         const w=ctx.serviceWorkers()[0]??await ctx.waitForEvent('serviceworker')
         const zoom=await w.evaluate(async()=>{const [tab]=await chrome.tabs.query({active:true});await chrome.tabs.setZoom(tab.id,2);return chrome.tabs.getZoom(tab.id)})
         assert.equal(zoom,2)
         await p.waitForTimeout(400)
         const key=k=>p.keyboard.press(k)
         const go=async(s,back=false)=>{for(let i=0;i<25;i++){if(await p.locator(s+':focus').count())return;await key(back?'Shift+Tab':'Tab')}throw new Error('failed focus '+s)}
         await go('textarea')
         await key('Control+a')
         await p.keyboard.insertText(Array(51).fill('AAA-1234').join('\n'))
         await go('.primary')
         await key('Enter')
         await p.waitForSelector('#results-heading:focus')
         await go('.pagination button:nth-child(4)')
         await key('Enter')
         await p.waitForSelector('.range:focus')
         console.log('zoom',zoom,'range',await p.locator('.range').innerText(),'dimensions',await p.evaluate(()=>[innerWidth,document.documentElement.scrollWidth]))
         assert.equal(await p.locator('.result-card h3').innerText(),'Line 51')
         assert.equal(await p.evaluate(()=>innerWidth===document.documentElement.scrollWidth),true)
         await go('.clear',true)
         await key('Enter')
         await p.waitForSelector('textarea:focus')
         assert.equal(await p.locator('textarea').inputValue(),'')
         console.log('keyboard reset passed')
         await p.locator('textarea').fill('AAA-0000\nU62011JK2020FLC123456')
         await p.click('.primary')
         console.log('Review row accessible text',await p.locator('.result-card').first().ariaSnapshot())
        }finally{await ctx.close();await server.close()}
        '@ | node --input-type=module
    zoom 2 range All · Showing 51–51 of 51 dimensions [ 709, 709 ]
    keyboard reset passed
    Review row accessible text - article:
      - heading "Line 1" [level=3]
      - text: Valid format Needs review AAA-0000 Serial
      - code: "0000"
      - term: Entity
      - definition: LLP
      - term: Listing
      - definition: Not applicable
      - term: State / Territory
      - definition: Not encoded
      - term: Year
      - definition: Not encoded
      - term: Company type
      - definition: Not applicable
      - list "Identifier segments on line 1":
        - listitem: Prefix AAA 1–3
        - listitem: Separator - 4
        - listitem: Serial · Needs review 0000 5–8
      - list "Issues on line 1":
        - listitem:
          - strong: Warning
          - text: · Verify the all-zero LLPIN serial with MCA.
    ✓ • 3.70s

## Activity

    $ Get-Content -Encoding utf8 README.md
    # CIN & LLPIN Checker
    
    Check Indian company and LLP identifiers in batches, decode supported fields, see each identifier split into labelled segments, and locate errors by source line and character position. The application runs in the browser. It cannot verify issuance, registration or current status with the MCA.
    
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
    
    Open the address printed by Vite, select **Try sample**, then **Check identifiers**. The six lines produce four valid and two invalid results. One valid entry also needs review. The page below the checker explains the CIN and LLPIN formats, what a valid result does and does not prove, and which jurisdiction and company type codes are recognised.
    
    ## Verification
    
    In the application directory, run the following with Chrome or Playwright Chromium available for the browser check.
    
    ```sh
    npm test
    npm run typecheck
    npm run build
    npm run test:browser
    ```
    
    The frontend was rebuilt against FileSure's published design system in December 2026. The reference pages were opened in a real browser and their rendered tokens read directly, so the palette, type scale and spacing are the site's own values. See the [design reference](filesure-cin-checker/docs/design-reference.md) for the capture, the twelve page sections, two deliberate contrast divergences and the full verification log. **The validation engine was not touched**, and its tests pass unmodified.
    
    The latest local run passed 166 domain tests and the full browser regression script at 1440, 1024, 768, 390 and 360 CSS pixels. A sweep from 320 to 1920 found no page-level horizontal scrolling and no overflowing element. Contrast was measured across 73 distinct text styles with none below the WCAG AA threshold. Median time to show the first page for 10,000 CINs was about 71 ms for valid input and 81 to 94 ms for malformed input across two clean runs, modestly slower than the 55.6 ms and 68.1 ms recorded before each row gained a segment strip. The tested production preview made zero action-triggered requests and wrote no browser storage.
    
    These checks do not establish full WCAG compliance, physical phone behaviour or Firefox and Safari compatibility, and automated accessibility scanning has not been repeated since the redesign. See the [application guide](filesure-cin-checker/README.md) for the React and TypeScript architecture, research sources, AI-assisted workflow and limitations.
    ✓ • 119ms

## Activity

    file changes: Completed · 1 changes
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\README.md
    @@ -4,7 +4,7 @@
     
    -**Public demo pending** · [Application guide and validation policies](filesure-cin-checker/README.md) · [Design reference and redesign notes](filesure-cin-checker/docs/design-reference.md) · [QA report](filesure-cin-checker/docs/frontend-qa.md) · [Release checklist](filesure-cin-checker/docs/release-checklist.md)
    +[Live checker](https://cinchecker-eight.vercel.app/) · [Application guide](filesure-cin-checker/README.md) · [Design reference](filesure-cin-checker/docs/design-reference.md) · [QA report](filesure-cin-checker/docs/frontend-qa.md) · [Release checklist](filesure-cin-checker/docs/release-checklist.md)
     
    -![Desktop checker showing a mixed batch and decoded results](filesure-cin-checker/docs/qa/desktop.png)
    +![Results with duplicate references and spreadsheet controls](filesure-cin-checker/docs/qa/features-1440.png)
     
    -[Mobile results](filesure-cin-checker/docs/qa/mobile.png) · [Detailed diagnostics](filesure-cin-checker/docs/qa/invalid-result.png)
    +[Mobile results](filesure-cin-checker/docs/qa/features-360.png) · [Detailed diagnostics](filesure-cin-checker/docs/qa/invalid-result.png)
     
    @@ -20,3 +20,3 @@
     
    -Open the address printed by Vite, select **Try sample**, then **Check identifiers**. The six lines produce four valid and two invalid results. One valid entry also needs review. The page below the checker explains the CIN and LLPIN formats, what a valid result does and does not prove, and which jurisdiction and company type codes are recognised.
    +Open the address printed by Vite, select **Try sample**, then **Check identifiers**. The local sample has 11 entries. Eight pass, three fail, three need review and one repeats line 1. Use **Duplicates** to find repeats, **Export CSV** for all pages of the selected filter and **Copy cleaned column** for the full column with blank lines preserved.
     
    @@ -33,6 +33,6 @@
     
    -The frontend was rebuilt against FileSure's published design system in December 2026. The reference pages were opened in a real browser and their rendered tokens read directly, so the palette, type scale and spacing are the site's own values. See the [design reference](filesure-cin-checker/docs/design-reference.md) for the capture, the twelve page sections, two deliberate contrast divergences and the full verification log. **The validation engine was not touched**, and its tests pass unmodified.
    +The [design reference](filesure-cin-checker/docs/design-reference.md) explains how the prototype uses FileSure’s typography, spacing and colour palette.
     
    -The latest local run passed 166 domain tests and the full browser regression script at 1440, 1024, 768, 390 and 360 CSS pixels. A sweep from 320 to 1920 found no page-level horizontal scrolling and no overflowing element. Contrast was measured across 73 distinct text styles with none below the WCAG AA threshold. Median time to show the first page for 10,000 CINs was about 71 ms for valid input and 81 to 94 ms for malformed input across two clean runs, modestly slower than the 55.6 ms and 68.1 ms recorded before each row gained a segment strip. The tested production preview made zero action-triggered requests and wrote no browser storage.
    +The local build passed 179 unit tests and browser checks at 1440, 1024, 960, 768, 390 and 360 CSS pixels. The 10,000-row median was 64.3 ms for valid input and 70.1 ms for malformed input. The browser tests verified all 200 pages of each batch, local downloads, simulated clipboard access and zero action-triggered network requests.
     
    -These checks do not establish full WCAG compliance, physical phone behaviour or Firefox and Safari compatibility, and automated accessibility scanning has not been repeated since the redesign. See the [application guide](filesure-cin-checker/README.md) for the React and TypeScript architecture, research sources, AI-assisted workflow and limitations.
    +Eight automated accessibility scans reported zero violations. Manual screen-reader speech, physical phones and other browser engines remain unverified.

## Activity

    $ Get-Content -Encoding utf8 filesure-cin-checker/README.md
    # CIN & LLPIN Checker
    
    Paste one Indian Corporate Identity Number (CIN) or Limited Liability Partnership Identification Number (LLPIN) per line. The checker decodes reliable fields, splits each identifier into labelled segments, flags errors at their source positions and highlights entries that need review. It works entirely in the browser without an account.
    
    **Public deployment pending** · [GitHub repository](https://github.com/alma-roxane-pereira/CIN-CHECKER) · [Design reference](docs/design-reference.md) · [QA evidence](docs/frontend-qa.md) · [Release checklist](docs/release-checklist.md)
    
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
    2. Inspect the sample's six results. Four pass, two fail and one passing LLPIN also needs review. The unsupported jurisdiction `ZZ` and the misplaced hyphen in `AB-10000` have different explanations.
    3. Read the segment strip under each identifier. It names every field with the character positions it occupies and marks the faulty ones.
    4. Choose **All**, **Valid**, **Invalid** or **Needs review**. Counts always describe the whole batch. Changing the filter returns to page one. Pages contain up to 50 results in source order.
    5. Edit to dismiss stale results or use **Clear** to reset the form and return focus to the input. Submitting blank input displays an error at the field.
    
    ## The page
    
    | Section | Purpose |
    | --- | --- |
    | Header | Sticky navigation with a Free Tools menu linking to FileSure's live tools. The checker marks itself as the current entry and as a prototype. |
    | Hero | Free-tool label, heading, description, the input, and a preview card produced by running the real engine on the documented example. |
    | Reference figures | Facts about this build's own reference data: identifier lengths, 43 jurisdiction codes, 12 company type codes. Not registry statistics. |
    | Results | Totals, four filters, the MCA trust notice, the table or cards, segments and diagnostics, and pagination. |
    | What you get | Six capabilities, including historical code coverage and how uncertainty is reported. |
    | How it works | Three steps: paste, check, work the errors. |
    | Questions | Six-item accordion. The first answers the question that matters most: a valid result is not proof of registration. |
    | The formats | Accordion covering CIN fields, LLPIN fields and which codes are recognised. |
    | Footer | Navigation plus an explicit notice that this is an unaffiliated prototype performing no MCA lookup. |
    
    ## Screenshots
    
    ![Desktop production build showing the hero, input and decoded preview](docs/qa/desktop.png)
    
    [Empty input](docs/qa/empty-1440.png) · [Detailed errors](docs/qa/invalid-result.png) · [Tablet](docs/qa/results-768.png) · [Mobile cards](docs/qa/mobile.png) · [360px diagnostics](docs/qa/diagnostics-360.png) · [200% zoom](docs/qa/zoom-viewport.png)
    
    All screenshots were regenerated from the current production build on 30 December 2026.
    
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
    | [processBatch.ts](src/domain/processBatch.ts) | Process submitted lines and derive verdicts and totals from issues via `statusOf`. |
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
    | Domain and regression tests | 166 passed, 0 failed (83 in `cin.test.ts`, 83 in `batch.test.ts`) |
    | Browser regression script | Full pass at 1440, 1024, 768, 390 and 360 CSS pixels |
    | Responsive sweep, 320–1920 | No page-level horizontal scrolling, no overflowing element, header on one row |
    | Primary action above the fold | Reachable without scrolling at all five scripted viewports |
    | Text contrast | 73 distinct text styles measured with alpha compositing, 0 below the WCAG AA threshold |
    | Keyboard and semantics | Focus order correct through header and form; menu closes on Escape and restores focus; accordions toggle `aria-expanded`; one `h1`, ordered headings, no `aside`, every `svg` hidden from assistive tech |
    | Action-triggered network requests | Zero in the tested production preview |
    | Browser storage | None written; reload returns an empty form |
    | 10,000 valid CINs | 71 ms median |
    | 10,000 malformed CINs | 81–94 ms median |
    | Production bundle | 20.1 kB CSS (4.8 kB gzip), 260.8 kB JS (82.1 kB gzip) |
    
    Headless Chrome 159.0.8154.113 on Windows x64, Intel Core i7-12700H, 31.7 GiB RAM. Timing starts at Check and ends with totals and the first 50 rows displayed after two animation frames. Each workload had one warm-up and three timed runs. Paste time is excluded. All 200 pages were checked separately for each workload. The figures above are from two separate clean runs; the malformed median moved between them, so it is given as a range. Timings on a loaded machine are materially worse and should not be compared with these.
    
    Earlier medians of 55.6 ms and 68.1 ms were recorded before the segment strip was added to each rendered row. Rendering each row's segments costs a modest amount; the figures above supersede them. The eight axe-core scans reported in the [QA report](docs/frontend-qa.md) covered the previous interface and **have not been re-run against the redesign**, because the scanner needs a separate dependency install. The contrast, keyboard and semantics rows above were measured directly instead.
    
    The [QA report](docs/frontend-qa.md) includes fixtures, corrections, screenshots and supplemental accessibility and zoom checks. Those supplemental probes are separate from the browser regression script. See the [test plan](docs/test-plan.md) for domain-only benchmarks, the [design reference](docs/design-reference.md) for the redesign verification log and the [release checklist](docs/release-checklist.md) for the clean rerun.
    
    ## Limitations
    
    - A genuine historical code may be missing from local reference data. There is no registry check, industry-name lookup or proof of ownership. Severely damaged lines may have only a general diagnosis.
    - Processing runs on the main thread and retains the batch in memory. Timing varies by hardware and input. Pagination limits rendered rows.
    - Full WCAG compliance, manual screen-reader announcements, physical mobile devices, Firefox and Safari remain unverified. Automated accessibility scanning has not been repeated since the redesign. Public hosting still needs a separate check.
    - Live-site mobile screenshots of the design reference were not captured; the automated window would not resize below roughly 1674 pixels. Responsive intent was taken from the reference site's own media-query list, and this build's behaviour was measured directly from 320 to 1920.
    
    ## AI-assisted engineering
    
    ChatGPT supported planning, research and review. Codex supported implementation, regression tests, adversarial QA and release preparation. Claude supported the independent product evaluation and the frontend redesign, including the live visual research. The owner reviewed the [assessment](docs/assessment.md), [original PRD](docs/PRD.md) and [approved amendments](docs/approved-amendments.md). The amendments govern conflicting draft policies.
    
    Review exposed a displaced LLPIN hyphen, missed concatenated identifiers and shifted CIN fields. Regression tests reproduced the failures before targeted fixes. Browser QA then caught a stale large paste, focus timing, low focus contrast and a nested landmark.
    
    The redesign repeated that pattern. Six regressions were found by running the build rather than reading it: header overflow at 390 pixels, a wrapping navigation label, overflow at 320–360 after that fix, segments mislabelled when a hyphen is displaced, a lookalike hyphen glyph shown in place of the real character, and seven contrast failures. Each was fixed and re-measured. One browser-test assertion was deliberately extended rather than relaxed, because adding navigation necessarily places header controls ahead of the form in the focus order; the [design reference](docs/design-reference.md) records that change and the reasoning.
    
    The [defect record](docs/frontend-qa.md#9-execution-record-and-defect-reporting) documents the earlier retests. Original conversations and applicable share links belong in [ai-chats](ai-chats/). Their submission status is tracked in the [release checklist](docs/release-checklist.md).
    ✓ • 163ms

## Activity

    file changes: Completed · 1 changes
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\README.md
    @@ -4,3 +4,3 @@
     
    -**Public deployment pending** · [GitHub repository](https://github.com/alma-roxane-pereira/CIN-CHECKER) · [Design reference](docs/design-reference.md) · [QA evidence](docs/frontend-qa.md) · [Release checklist](docs/release-checklist.md)
    +[Live checker](https://cinchecker-eight.vercel.app/) · [GitHub repository](https://github.com/alma-roxane-pereira/CIN-CHECKER) · [Design reference](docs/design-reference.md) · [QA evidence](docs/frontend-qa.md) · [Release checklist](docs/release-checklist.md)
     
    @@ -23,6 +23,7 @@
     1. Paste a batch, select **Try sample**, or select an example chip to append one identifier. The counter updates as you type. Validation starts only when you select **Check identifiers**.
    -2. Inspect the sample's six results. Four pass, two fail and one passing LLPIN also needs review. The unsupported jurisdiction `ZZ` and the misplaced hyphen in `AB-10000` have different explanations.
    +2. The sample starts with the PRD mixed paste. Its 12 lines contain one blank and 11 identifiers. Eight pass, three fail, three need review and one repeats line 1.
     3. Read the segment strip under each identifier. It names every field with the character positions it occupies and marks the faulty ones.
    -4. Choose **All**, **Valid**, **Invalid** or **Needs review**. Counts always describe the whole batch. Changing the filter returns to page one. Pages contain up to 50 results in source order.
    -5. Edit to dismiss stale results or use **Clear** to reset the form and return focus to the input. Submitting blank input displays an error at the field.
    +4. Choose **All**, **Valid**, **Invalid**, **Needs review** or **Duplicates**. Only repeats count as duplicates. Each shows the line number of its first normalized match. Filters reset to page one.
    +5. **Export CSV** downloads all pages of the active filter. Import registration numbers and serials as text to preserve leading zeros. **Copy cleaned column** copies the full normalized batch, including invalid entries, repeats and blank lines. A selectable field appears if clipboard access fails. Both outputs prefix potential formulas with an apostrophe.
    +6. Edit to dismiss stale results or use **Clear** to reset the form and return focus to the input. A downloaded file or clipboard copy can remain on your device.
     
    @@ -35,6 +36,6 @@
     | Reference figures | Facts about this build's own reference data: identifier lengths, 43 jurisdiction codes, 12 company type codes. Not registry statistics. |
    -| Results | Totals, four filters, the MCA trust notice, the table or cards, segments and diagnostics, and pagination. |
    +| Results | Five filters, the MCA notice, spreadsheet actions, duplicate references, warning and error labels, and 50 results per page. |
     | What you get | Six capabilities, including historical code coverage and how uncertainty is reported. |
     | How it works | Three steps: paste, check, work the errors. |
    -| Questions | Six-item accordion. The first answers the question that matters most: a valid result is not proof of registration. |
    +| Questions | Answers about verification, encoded fields, warnings, spreadsheet handling, privacy and batch size. |
     | The formats | Accordion covering CIN fields, LLPIN fields and which codes are recognised. |
    @@ -48,3 +49,3 @@
     
    -All screenshots were regenerated from the current production build on 30 December 2026.
    +See the updated spreadsheet controls on [desktop](docs/qa/features-1440.png) and [mobile](docs/qa/features-360.png). The other captures show the previous release.
     
    @@ -83,3 +84,4 @@
     | [App.tsx](src/App.tsx) and [date.ts](src/utils/date.ts) | Keep input and results in memory. Supply the Asia/Kolkata year once per submission. Compose the page sections. |
    -| [processBatch.ts](src/domain/processBatch.ts) | Process submitted lines and derive verdicts and totals from issues via `statusOf`. |
    +| [processBatch.ts](src/domain/processBatch.ts) | Track source lines, first occurrences, verdicts and totals. |
    +| [spreadsheet.ts](src/domain/spreadsheet.ts) and [SpreadsheetActions.tsx](src/SpreadsheetActions.tsx) | Format filtered CSV and the aligned column in memory. Start a local download or copy on request. |
     | [classify.ts](src/domain/classify.ts) and [validateIdentifier.ts](src/domain/validateIdentifier.ts) | Recognize shapes, validate segments and return decoded fields and diagnostics. |
    @@ -112,17 +114,17 @@
     | --- | --- |
    -| Domain and regression tests | 166 passed, 0 failed (83 in `cin.test.ts`, 83 in `batch.test.ts`) |
    -| Browser regression script | Full pass at 1440, 1024, 768, 390 and 360 CSS pixels |
    -| Responsive sweep, 320–1920 | No page-level horizontal scrolling, no overflowing element, header on one row |
    -| Primary action above the fold | Reachable without scrolling at all five scripted viewports |
    -| Text contrast | 73 distinct text styles measured with alpha compositing, 0 below the WCAG AA threshold |
    -| Keyboard and semantics | Focus order correct through header and form; menu closes on Escape and restores focus; accordions toggle `aria-expanded`; one `h1`, ordered headings, no `aside`, every `svg` hidden from assistive tech |
    +| Domain and regression tests | 179 passed across three test files |
    +| Browser regression script | Passed at 1440, 1024, 960, 768, 390 and 360 CSS pixels |
    +| Additional layout checks | No sampled overflow at 320, 360, 768, 960 or 1440 pixels |
    +| Primary action | Visible without scrolling at all six scripted viewports |
    +| Text contrast | Lowest measured contrast was 4.618 to 1 for normal text and 3.417 to 1 for large text |
    +| Keyboard and semantics | Checked focus, paging and reset at 200% zoom. Warning and error text verified in the accessibility tree. |
     | Action-triggered network requests | Zero in the tested production preview |
     | Browser storage | None written; reload returns an empty form |
    -| 10,000 valid CINs | 71 ms median |
    -| 10,000 malformed CINs | 81–94 ms median |
    -| Production bundle | 20.1 kB CSS (4.8 kB gzip), 260.8 kB JS (82.1 kB gzip) |
    +| 10,000 valid CINs | 64.3 ms median |
    +| 10,000 malformed CINs | 70.1 ms median |
    +| Production bundle | 21.29 kB CSS (5.01 kB gzip), 264.68 kB JS (83.73 kB gzip) |
     
    -Headless Chrome 159.0.8154.113 on Windows x64, Intel Core i7-12700H, 31.7 GiB RAM. Timing starts at Check and ends with totals and the first 50 rows displayed after two animation frames. Each workload had one warm-up and three timed runs. Paste time is excluded. All 200 pages were checked separately for each workload. The figures above are from two separate clean runs; the malformed median moved between them, so it is given as a range. Timings on a loaded machine are materially worse and should not be compared with these.
    +Headless Chrome 159.0.8154.113 on Windows x64, Intel Core i7-12700H, 31.7 GiB RAM. Each median covers three timed runs after warm-up, from Check to the first 50 rows and totals after two animation frames. Paste time is excluded. All 200 pages were checked for each workload.
     
    -Earlier medians of 55.6 ms and 68.1 ms were recorded before the segment strip was added to each rendered row. Rendering each row's segments costs a modest amount; the figures above supersede them. The eight axe-core scans reported in the [QA report](docs/frontend-qa.md) covered the previous interface and **have not been re-run against the redesign**, because the scanner needs a separate dependency install. The contrast, keyboard and semantics rows above were measured directly instead.
    +Eight axe-core scans on the local preview reported zero violations. Contrast was checked separately. The browser tests read temporary CSV downloads and simulated clipboard success and denial to leave the system clipboard unchanged.
     
    @@ -134,3 +136,3 @@
     - Processing runs on the main thread and retains the batch in memory. Timing varies by hardware and input. Pagination limits rendered rows.
    -- Full WCAG compliance, manual screen-reader announcements, physical mobile devices, Firefox and Safari remain unverified. Automated accessibility scanning has not been repeated since the redesign. Public hosting still needs a separate check.
    +- Full WCAG compliance, manual screen-reader announcements, physical mobile devices, Firefox and Safari remain unverified. The live site was checked before the spreadsheet changes.
     - Live-site mobile screenshots of the design reference were not captured; the automated window would not resize below roughly 1674 pixels. Responsive intent was taken from the reference site's own media-query list, and this build's behaviour was measured directly from 320 to 1920.

## Activity

    $ Set-Location filesure-cin-checker; git status --short; git diff --check -- ../README.md README.md src tests; rg -n 'remaining|workflow|pending|Deployment|duplicate|clipboard|export' docs/release-checklist.md; Get-Content -Encoding utf8 README.md | Select-Object -Last 12
    warning: unable to access 'C:\Users\Alma/.config/git/ignore': Permission denied
    warning: unable to access 'C:\Users\Alma/.config/git/ignore': Permission denied
     M ../README.md
     M README.md
     M "ai-chats/CIN Checker Guidance.md"
     M src/Anatomy.tsx
     M src/App.tsx
     M src/Content.tsx
     M src/Icon.tsx
     M src/Results.tsx
     M src/ResultsList.tsx
     M src/domain/processBatch.ts
     M src/styles.css
     M tests/batch.test.ts
     M tests/browser.mjs
    ?? "ai-chats/Build FileSure Replica.md"
    ?? docs/qa/features-1440.png
    ?? docs/qa/features-360.png
    ?? src/SpreadsheetActions.tsx
    ?? src/domain/spreadsheet.ts
    ?? tests/spreadsheet.test.ts
    warning: in the working copy of 'filesure-cin-checker/src/App.tsx', LF will be replaced by CRLF the next time Git touches it
    warning: in the working copy of 'filesure-cin-checker/src/Icon.tsx', LF will be replaced by CRLF the next time Git touches it
    warning: in the working copy of 'filesure-cin-checker/src/domain/processBatch.ts', LF will be replaced by CRLF the next time Git touches it
    warning: in the working copy of 'filesure-cin-checker/tests/batch.test.ts', LF will be replaced by CRLF the next time Git touches it
    3:**30 December 2026 · GO for the local build. Submission is pending.** Product features are frozen. Publication requires explicit authorization. The [assessment](assessment.md) deadline is **Saturday, 2 January 2027 at 11:59 pm IST**.
    5:**Public deployment URL pending.**
    13:- [x] Kept duplicate detection and filter persistence out of the existing batch workflow. Export, dark mode and additional navigation remain outside the authorized scope.
    21:- [x] Reviewed tracked and untracked release files and the existing commit for common credential patterns and unrelated personal data. No private environment files or credential matches identified. The existing public commit includes an author email outside GitHub's noreply domain. Check the author identity before the next commit. Review new exports separately.
    24:- [x] Verified decoded fields, independent row errors and warnings, duplicate and line preservation, trust notice, filters, keyboard focus, page boundaries, stale-result invalidation and reset. The 10,000-line workloads met the two-second target.
    52:- [ ] Confirm completeness of the ChatGPT exports in [ai-chats](../ai-chats/). A Markdown file named `CIN Checker Guidance.md` is present.
    53:- [ ] Confirm coverage of the two Codex session files and include any later sessions. The Claude Code implementation file is empty. The independent evaluation transcript could not be identified in this checkout. Preserve the original unedited export when available.
    54:- [ ] Match each ChatGPT and any Claude.ai conversation to its share link and Markdown file. The [index](../ai-chats/chat-links.md) contains one ChatGPT link. Its accessibility and coverage remain unverified. Open links signed out and check that each export contains the complete user prompts and replies.
    55:- [ ] Review original exports for secrets and unrelated private information before making them public. If sensitive material appears, stop and resolve the disclosure issue with the owner. Do not fabricate, summarize or silently edit the transcripts.
    57:- [ ] Deploy and test a public production URL. Replace the pending text in both READMEs and this checklist with the actual URL after verification.
    73:The expected remote is `https://github.com/alma-roxane-pereira/CIN-CHECKER.git`. At review both counts were zero. If the first count is nonzero, reconcile the remote changes and retest before continuing. Never force-push. Confirm the release files and genuine exports are safe to share. Inspect the staged files locally.
    85:Check for unexpected paths, credentials or alterations to the originals. Preserve exact exported chat content if it contains significant Markdown whitespace. Once authorized and reviewed, publish the release.
    - Full WCAG compliance, manual screen-reader announcements, physical mobile devices, Firefox and Safari remain unverified. The live site was checked before the spreadsheet changes.
    - Live-site mobile screenshots of the design reference were not captured; the automated window would not resize below roughly 1674 pixels. Responsive intent was taken from the reference site's own media-query list, and this build's behaviour was measured directly from 320 to 1920.
    
    ## AI-assisted engineering
    
    ChatGPT supported planning, research and review. Codex supported implementation, regression tests, adversarial QA and release preparation. Claude supported the independent product evaluation and the frontend redesign, including the live visual research. The owner reviewed the [assessment](docs/assessment.md), [original PRD](docs/PRD.md) and [approved amendments](docs/approved-amendments.md). The amendments govern conflicting draft policies.
    
    Review exposed a displaced LLPIN hyphen, missed concatenated identifiers and shifted CIN fields. Regression tests reproduced the failures before targeted fixes. Browser QA then caught a stale large paste, focus timing, low focus contrast and a nested landmark.
    
    The redesign repeated that pattern. Six regressions were found by running the build rather than reading it: header overflow at 390 pixels, a wrapping navigation label, overflow at 320–360 after that fix, segments mislabelled when a hyphen is displaced, a lookalike hyphen glyph shown in place of the real character, and seven contrast failures. Each was fixed and re-measured. One browser-test assertion was deliberately extended rather than relaxed, because adding navigation necessarily places header controls ahead of the form in the focus order; the [design reference](docs/design-reference.md) records that change and the reasoning.
    
    The [defect record](docs/frontend-qa.md#9-execution-record-and-defect-reporting) documents the earlier retests. Original conversations and applicable share links belong in [ai-chats](ai-chats/). Their submission status is tracked in the [release checklist](docs/release-checklist.md).
    ✓ • 689ms

## Assistant

The final browser run passed at six widths and at 200% zoom. Both 10,000-row batches showed their first page in under 100 ms, and the tests found no action-triggered network requests. I’m updating the release checklist to distinguish this local build from the earlier version on Vercel.

## Activity

    $ Get-Content -Encoding utf8 filesure-cin-checker/docs/release-checklist.md
    # Release and submission checklist
    
    **30 December 2026 · GO for the local build. Submission is pending.** Product features are frozen. Publication requires explicit authorization. The [assessment](assessment.md) deadline is **Saturday, 2 January 2027 at 11:59 pm IST**.
    
    **Public deployment URL pending.**
    
    ## Latest targeted verification
    
    - [x] Recorded the owner-reported second Claude Code evaluation (conditional GO, provisional 80–84/100), decisions and [current QA evidence](frontend-qa.md#11-targeted-corrections). D-01 remains unconfirmed. The published illustration and statutory definition supply no authoritative CIN-specific exclusion. Listing and type remain independent.
    - [x] Applied D-02, D-04, D-05 and D-07 through D-09. Verified unverified-field labels, Unicode and year explanations, the first-load MCA limitation, character counts, accessible summaries, labelled examples and FAQ help.
    - [x] 166/166 tests passed. Strict TypeScript, production build, Playwright and Git whitespace checks passed. Eight axe scans reported zero violations. Visually inspected desktop and mobile captures. Zero action-triggered requests were observed.
    - [x] The 10,000-row medians were 71.6 ms valid and 83.7 ms malformed. Both workloads passed the two-second target and all 200 pages.
    - [x] Kept duplicate detection and filter persistence out of the existing batch workflow. Export, dark mode and additional navigation remain outside the authorized scope.
    
    The clean installation and 154-test record below describe the earlier baseline.
    
    ## Local release evidence
    
    - [x] Complete local frontend, engine, tests, lockfile, Vite entry point, TypeScript configuration, fonts, licences and icon present. The [application guide](../README.md) covers setup, screenshots, policies and limitations.
    - [x] Preserved the [original assessment](assessment.md), [PRD](PRD.md) and all existing [chat files](../ai-chats/) during the targeted corrections.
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
    
    - [x] [GitHub repository](https://github.com/alma-roxane-pereira/CIN-CHECKER) verified public without authentication. At review, [main at 070d913](https://github.com/alma-roxane-pereira/CIN-CHECKER/commit/070d91360ad3bd1eb31b0540aeb4bb40b54f93eb) contained the engine phase only.
    - [ ] Confirm completeness of the ChatGPT exports in [ai-chats](../ai-chats/). A Markdown file named `CIN Checker Guidance.md` is present.
    - [ ] Confirm coverage of the two Codex session files and include any later sessions. The Claude Code implementation file is empty. The independent evaluation transcript could not be identified in this checkout. Preserve the original unedited export when available.
    - [ ] Match each ChatGPT and any Claude.ai conversation to its share link and Markdown file. The [index](../ai-chats/chat-links.md) contains one ChatGPT link. Its accessibility and coverage remain unverified. Open links signed out and check that each export contains the complete user prompts and replies.
    - [ ] Review original exports for secrets and unrelated private information before making them public. If sensitive material appears, stop and resolve the disclosure issue with the owner. Do not fabricate, summarize or silently edit the transcripts.
    - [ ] Publish the complete reviewed release to GitHub and verify it signed out.
    - [ ] Deploy and test a public production URL. Replace the pending text in both READMEs and this checklist with the actual URL after verification.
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
    git add -- filesure-cin-checker/public filesure-cin-checker/src filesure-cin-checker/tests
    git add -- filesure-cin-checker/ai-chats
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
    2. Select the [Vite preset](https://vercel.com/docs/frameworks/frontend/vite). Set **Root Directory** to `filesure-cin-checker`, the folder containing `package.json`. Under [build settings](https://vercel.com/docs/builds/configure-a-build), use install command `npm ci`, build command `npm run build` and output directory `dist` relative to that folder. Use [Node.js 24.x](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions). No environment variables are needed.
    3. Choose **Deploy**. Check the build log and confirm that the deployment uses the reviewed commit. Copy the assigned production domain from Vercel.
    4. Open that address in a signed-out private window. Verify public access, local fonts, the six-line sample (4 valid, 2 invalid, 1 review), Clear, mobile layout and network activity after page load. Resolve any protection or privacy issue before submission.
    5. Record the verified URL, update the release checklist and publish the documentation update only with authorization. Check the public page again after any automatic redeployment.
    ✓ • 102ms

## Activity

    file changes: Completed · 1 changes
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\docs\release-checklist.md
    @@ -2,8 +2,15 @@
     
    -**30 December 2026 · GO for the local build. Submission is pending.** Product features are frozen. Publication requires explicit authorization. The [assessment](assessment.md) deadline is **Saturday, 2 January 2027 at 11:59 pm IST**.
    +**30 December 2026 · Local build verified. Submission is pending.** Publication requires explicit authorization. The [assessment](assessment.md) deadline is **Saturday, 2 January 2027 at 11:59 pm IST**.
     
    -**Public deployment URL pending.**
    +[Public checker](https://cinchecker-eight.vercel.app/) verified signed out on desktop and mobile before the local accessibility and spreadsheet updates.
     
    -## Latest targeted verification
    +## Local spreadsheet and accessibility update
     
    +- [x] Added duplicate references and filtering, expanded sample, local filtered CSV export and full-column copy with a manual fallback. Warning labels now distinguish review cases from errors.
    +- [x] Passed 179 tests, strict TypeScript and production build. Chrome passed six viewport widths, including the 960 px table breakpoint. Local downloads and simulated clipboard writes triggered zero network requests.
    +- [x] Verified 200% zoom, keyboard navigation and warning text in the accessibility tree. Eight automated scans reported zero violations. See the [measurements](../README.md#local-qa-results).
    +- [ ] After publication, repeat signed-out smoke tests on the new build.
    +
    +## Earlier targeted verification
    +
     - [x] Recorded the owner-reported second Claude Code evaluation (conditional GO, provisional 80–84/100), decisions and [current QA evidence](frontend-qa.md#11-targeted-corrections). D-01 remains unconfirmed. The published illustration and statutory definition supply no authoritative CIN-specific exclusion. Listing and type remain independent.
    @@ -56,3 +63,3 @@
     - [ ] Publish the complete reviewed release to GitHub and verify it signed out.
    -- [ ] Deploy and test a public production URL. Replace the pending text in both READMEs and this checklist with the actual URL after verification.
    +- [ ] Verify the updated sample, duplicate references, download, clipboard and warning labels on the public site once the new build is deployed.
     - [ ] Record a demonstration of about five minutes, maximum ten. No video or verified video link was found in this checkout. Show the mixed sample, invalid and review cases, mobile layout, architecture, tests, limitations and examples of AI steering. Verify viewer access.
    @@ -100,3 +107,3 @@
     3. Choose **Deploy**. Check the build log and confirm that the deployment uses the reviewed commit. Copy the assigned production domain from Vercel.
    -4. Open that address in a signed-out private window. Verify public access, local fonts, the six-line sample (4 valid, 2 invalid, 1 review), Clear, mobile layout and network activity after page load. Resolve any protection or privacy issue before submission.
    +4. Open that address in a signed-out private window. Verify public access, local fonts, the expanded sample (11 results, 8 valid, 3 invalid, 3 needing review, 1 duplicate), Clear, mobile layout and network activity after page load. Resolve any protection or privacy issue before submission.
     5. Record the verified URL, update the release checklist and publish the documentation update only with authorization. Check the public page again after any automatic redeployment.

## Activity

    $ Set-Location filesure-cin-checker; git diff --check -- ../README.md README.md docs src tests; Get-ChildItem src/SpreadsheetActions.tsx,src/domain/spreadsheet.ts,tests/spreadsheet.test.ts | Select-String -Pattern "\s+$"; git status --short
    warning: in the working copy of 'filesure-cin-checker/docs/release-checklist.md', LF will be replaced by CRLF the next time Git touches it
    warning: in the working copy of 'filesure-cin-checker/src/App.tsx', LF will be replaced by CRLF the next time Git touches it
    warning: in the working copy of 'filesure-cin-checker/src/Icon.tsx', LF will be replaced by CRLF the next time Git touches it
    warning: in the working copy of 'filesure-cin-checker/src/domain/processBatch.ts', LF will be replaced by CRLF the next time Git touches it
    warning: in the working copy of 'filesure-cin-checker/tests/batch.test.ts', LF will be replaced by CRLF the next time Git touches it
    warning: unable to access 'C:\Users\Alma/.config/git/ignore': Permission denied
    warning: unable to access 'C:\Users\Alma/.config/git/ignore': Permission denied
     M ../README.md
     M README.md
     M "ai-chats/CIN Checker Guidance.md"
     M docs/release-checklist.md
     M src/Anatomy.tsx
     M src/App.tsx
     M src/Content.tsx
     M src/Icon.tsx
     M src/Results.tsx
     M src/ResultsList.tsx
     M src/domain/processBatch.ts
     M src/styles.css
     M tests/batch.test.ts
     M tests/browser.mjs
    ?? "ai-chats/Build FileSure Replica.md"
    ?? docs/qa/features-1440.png
    ?? docs/qa/features-360.png
    ?? src/SpreadsheetActions.tsx
    ?? src/domain/spreadsheet.ts
    ?? tests/spreadsheet.test.ts
    ✓ • 249ms

## Assistant

**All four remaining PRD enhancements are now implemented locally.**

| Feature | Status |
|---|---|
| Duplicate badges with original line references | ✅ Complete |
| Clickable Duplicates filter | ✅ Complete |
| Safe CSV export across filtered pages | ✅ Complete |
| Copy cleaned column with blank-line preservation | ✅ Complete |
| Expanded PRD sample dataset | ✅ Complete |
| Accessibility correction | ✅ Complete |

### Verification

- **179/179 tests passed**
- Production build passed
- Six responsive screen sizes tested
- Eight accessibility scans with zero violations
- 10,000 identifiers processed in approximately 64–70 ms
- Zero action-triggered network requests

### Preview

[Desktop screenshot](filesure-cin-checker/docs/qa/features-1440.png) · [Mobile screenshot](filesure-cin-checker/docs/qa/features-360.png)

**The remaining work is publishing these changes to GitHub and Vercel.** The live website still serves the previous version.

The separate V2 roadmap remains outside this release.

## User

Can you act as a) genuine user who has no idea about this site and use this website b)expertise who is well aware about fileshare

## Assistant

I’ll use the live site first as a newcomer, then review it from the perspective of someone familiar with FileSure’s tools. I’ll treat “fileshare” as FileSure and keep findings about the live site separate from the newer local build.

## Activity

    $ Set-Location filesure-cin-checker; git status --short; Get-Content dist/index.html; git log -2 --oneline
    warning: unable to access 'C:\Users\Alma/.config/git/ignore': Permission denied
    warning: unable to access 'C:\Users\Alma/.config/git/ignore': Permission denied
     M ../README.md
    <!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>CIN &amp; LLPIN Checker | Free format checker</title>
        <meta name="description" content="Check Indian CIN and LLPIN identifiers in a batch. Decodes listing, state, year and company type, and reports the exact position of any error. Runs entirely in your browser." />
        <link rel="icon" href="/checker.svg" type="image/svg+xml" />
        <link rel="preload" href="/fonts/geist.woff2" as="font" type="font/woff2" crossorigin />
        <link rel="preload" href="/fonts/geist-mono.woff2" as="font" type="font/woff2" crossorigin />
        <script type="module" crossorigin src="/assets/index-QQk0WxiY.js"></script>
        <link rel="stylesheet" crossorigin href="/assets/index-DAw7KT3m.css">
      </head>
      <body>
        <div id="root"></div>
    
      </body>
    </html>
    f57c1d1 Features
    350478a Trigger Vercel deployment
    ✓ • 195ms

## Activity

    Opened https://cinchecker-eight.vercel.app/

## Activity

    $ Set-Location filesure-cin-checker; @'
        import { chromium } from 'playwright'
        import { readFileSync } from 'node:fs'
        const browser=await chromium.launch({channel:'chrome'})
        const url='https://cinchecker-eight.vercel.app/'
        try {
        for(const [width,height] of [[1366,768],[360,800]]) {
        const ctx=await browser.newContext({viewport:{width,height},isMobile:width===360,hasTouch:width===360})
        const p=await ctx.newPage()
        p.setDefaultTimeout(4500)
        const req=[],errors=[]
        p.on('pageerror',e=>errors.push(e.message))
        const res=await p.goto(url,{waitUntil:'networkidle',timeout:20000})
        console.log(width,res.status(),p.url(),await p.title(),await p.locator('script[src]').evaluateAll(ns=>ns.map(n=>n.src)))
        ctx.on('request',r=>req.push(new URL(r.url()).hostname))
        const shot=async label=>p.screenshot({path:'test-results/ux-'+width+'-'+label+'.png'})
        const button=name=>p.getByRole('button',{name})
        const field=p.getByRole('textbox',{name:/Enter identifiers/i})
        const submit=async()=>{await button(/Check identifiers/i).click();await p.waitForTimeout(250)}
        const art=p.locator('tbody,article.result-card')
        const stats=async()=>console.log('summary',await p.locator('.filters').innerText(),'view',await p.locator('.range').innerText(),'top',await art.first().evaluate(e=>e.getBoundingClientRect().top))
        await shot('start')
        await button(/Try sample/).click()
        console.log('sample click results',await art.count(),await p.locator('output').innerText())
        await submit()
        await stats()
        await shot('sample')
        if(await button(/Duplicates/).count()) {
         await button(/Duplicates/).click()
         console.log('duplicates',await art.first().innerText())
         await button(/Invalid \d/).click()
         if(width>400){
          const [download]=await Promise.all([p.waitForEvent('download'),button(/Export CSV/).click()])
          const raw=readFileSync(await download.path(),'utf8').trimEnd().split(/\r?\n/)
          console.log('download',download.suggestedFilename(),raw.length-1,raw[0],raw.slice(1).map(s=>s.slice(0,48)))
          await download.delete()
         }
        }
        await field.fill('AAA1234')
        await submit()
        await stats()
        console.log('typo',await art.first().innerText())
        await shot('typo')
        await art.first().scrollIntoViewIfNeeded()
        console.log('typo CTAs',await art.first().locator('button,a').allInnerTexts(),'textarea y',await field.evaluate(e=>e.getBoundingClientRect().top))
        await field.fill('AAA-1234')
        console.log('after correction',await art.count())
        await submit()
        console.log('corrected',await art.first().innerText())
        await field.fill('U62013MH2023PTC411571\n\n  u62013mh2023ptc411571  \nAAA-2020\nU62011ZZ2020PTC123456\nX17A10MH1973PLC01978B\nAAA–1234\nAAA-0000')
        await submit()
        await stats()
        if(width>400)console.log('expert cases',await art.allInnerTexts())
        await field.fill('AAA-1234\nAAA-0000\nAAA1234')
        await button(/Try sample/).click()
        console.log('sample over own data',await field.inputValue())
        await field.fill(Array(52).fill('AAA-1111').concat('AAA1234').join('\n'))
        await submit()
        await button(/^Next$/).click()
        console.log('page2 source',await art.last().innerText(),'controls',await p.locator('.results button').allInnerTexts())
        await button(/Invalid \d/).click()
        await stats()
        await shot('filter')
        await field.fill('AAA–1000')
        await submit()
        console.log('unicode',await art.first().innerText())
        await button(/^Clear$/).click()
        console.log('actions',req,'JS errors',errors,'cleared',await field.inputValue(),await art.count())
        await ctx.close()
        }
        } finally {await browser.close()}
        '@ | node --input-type=module
    1366 200 https://cinchecker-eight.vercel.app/ CIN & LLPIN Checker | Free format checker [ 'https://cinchecker-eight.vercel.app/assets/index-QQk0WxiY.js' ]
    sample click results 0 11 identifiers
    summary All
    11
    Valid
    8
    Invalid
    3
    Needs review
    3
    Duplicates
    1 view All · Showing 1–11 of 11 top 451.03125
    duplicates 4
    L17110MH1973PLC019786
    Industry 17110
    Registration 019786
    
    Valid format
    Duplicate of line 1
        Company    Listed    Maharashtra    1973    Public limited company
    
    LISTING
    L
    1
    INDUSTRY
    17110
    2–6
    STATE
    MH
    7–8
    YEAR
    1973
    9–12
    TYPE
    PLC
    13–15
    NUMBER
    019786
    16–21
    download cin-checker-invalid.csv 3 ﻿"Line","Original","Normalized","Verdict","Needs review","Duplicate of line","Entity","Listing","State / Territory","State note","Year","Company type","Industry","Registration","LLPIN serial","Issues" [
      '"6","AAA1234","AAA1234","Invalid format","No",""',
      '"10","U62011ZZ2020PTC123456","U62011ZZ2020PTC123',
      '"12","AB-10000","AB-10000","Invalid format","No"'
    ]
    summary All
    1
    Valid
    0
    Invalid
    1
    Needs review
    0
    Duplicates
    0 view All · Showing 1–1 of 1 top 422.453125
    typo 1
    AAA1234
    Readable fields from input only · Unverified
    
    Invalid format
        LLP    Not applicable    Not encoded    Not encoded    Not applicable
    
    Error · Insert an ASCII hyphen (-) at position 4, after the three letters.
    typo CTAs [] textarea y -443.84375
    after correction 0
    corrected 1
    AAA-1234
    Serial 1234
    
    Valid format
        LLP    Not applicable    Not encoded    Not encoded    Not applicable
    
    PREFIX
    AAA
    1–3
    SEPARATOR
    -
    4
    SERIAL
    1234
    5–8
    summary All
    7
    Valid
    4
    Invalid
    3
    Needs review
    1
    Duplicates
    1 view All · Showing 1–7 of 7 top 451.03125
    expert cases [
      '1\t\n' +
        'U62013MH2023PTC411571\n' +
        'Industry 62013\n' +
        'Registration 411571\n' +
        '\t\n' +
        'Valid format\n' +
        '\tCompany\tUnlisted\tMaharashtra\t2023\tPrivate limited company\n' +
        '\n' +
        'LISTING\n' +
        'U\n' +
        '1\n' +
        'INDUSTRY\n' +
        '62013\n' +
        '2–6\n' +
        'STATE\n' +
        'MH\n' +
        '7–8\n' +
        'YEAR\n' +
        '2023\n' +
        '9–12\n' +
        'TYPE\n' +
        'PTC\n' +
        '13–15\n' +
        'NUMBER\n' +
        '411571\n' +
        '16–21\n' +
        '\n',
      '3\t\n' +
        'U62013MH2023PTC411571\n' +
        'Industry 62013\n' +
        'Registration 411571\n' +
        '\t\n' +
        'Valid format\n' +
        'Duplicate of line 1\n' +
        '\tCompany\tUnlisted\tMaharashtra\t2023\tPrivate limited company\n' +
        '\n' +
        'LISTING\n' +
        'U\n' +
        '1\n' +
        'INDUSTRY\n' +
        '62013\n' +
        '2–6\n' +
        'STATE\n' +
        'MH\n' +
        '7–8\n' +
        'YEAR\n' +
        '2023\n' +
        '9–12\n' +
        'TYPE\n' +
        'PTC\n' +
        '13–15\n' +
        'NUMBER\n' +
        '411571\n' +
        '16–21\n' +
        '\n',
      '4\t\n' +
        'AAA-2020\n' +
        'Serial 2020\n' +
        '\t\n' +
        'Valid format\n' +
        '\tLLP\tNot applicable\tNot encoded\tNot encoded\tNot applicable\n' +
        '\n' +
        'PREFIX\n' +
        'AAA\n' +
        '1–3\n' +
        'SEPARATOR\n' +
        '-\n' +
        '4\n' +
        'SERIAL\n' +
        '2020\n' +
        '5–8\n' +
        '\n',
      '5\t\n' +
        'U62011ZZ2020PTC123456\n' +
        'Readable fields from input only · Unverified\n' +
        'Industry 62011\n' +
        'Registration 123456\n' +
        '\t\n' +
        'Invalid under supported rules\n' +
        '\tCompany\tUnlisted\tUnresolved\t2020\tPrivate limited company\n' +
        '\n' +
        'LISTING\n' +
        'U\n' +
        '1\n' +
        'INDUSTRY\n' +
        '62011\n' +
        '2–6\n' +
        'STATE · ERROR\n' +
        'ZZ\n' +
        '7–8\n' +
        'YEAR\n' +
        '2020\n' +
        '9–12\n' +
        'TYPE\n' +
        'PTC\n' +
        '13–15\n' +
        'NUMBER\n' +
        '123456\n' +
        '16–21\n' +
        '\n' +
        '\n' +
        'Error · Unsupported jurisdiction code ZZ at position 7. Invalid under supported rules. Historical coverage may be incomplete. Verify with MCA.\n' +
        '\n',
      '6\t\n' +
        'X17A10MH1973PLC01978B\n' +
        'Readable fields from input only · Unverified\n' +
        '\t\n' +
        'Invalid format\n' +
        '\tCompany\tUnavailable\tMaharashtra\t1973\tPublic limited company\n' +
        '\n' +
        'LISTING · ERROR\n' +
        'X\n' +
        '1\n' +
        'INDUSTRY · ERROR\n' +
        '17A10\n' +
        '2–6\n' +
        'STATE\n' +
        'MH\n' +
        '7–8\n' +
        'YEAR\n' +
        '1973\n' +
        '9–12\n' +
        'TYPE\n' +
        'PLC\n' +
        '13–15\n' +
        'NUMBER · ERROR\n' +
        '01978B\n' +
        '16–21\n' +
        '\n' +
        '\n' +
        'Error · Position 1 (listing) expected L or U, received “X”.\n' +
        'Error · Position 4 (industry) expected 0–9, received “A”.\n' +
        'Error · Position 21 (registration) expected 0–9, received “B”.\n' +
        '\n',
      '7\t\n' +
        'AAA?1234\n' +
        'Readable fields from input only · Unverified\n' +
        'Serial 1234\n' +
        '\t\n' +
        'Invalid format\n' +
        '\tLLP\tNot applicable\tNot encoded\tNot encoded\tNot applicable\n' +
        '\n' +
        'Error · Position 4 (separator) expected an ASCII hyphen (-), received “?”.\n' +
        '\n',
      '8\t\n' +
        'AAA-0000\n' +
        'Serial 0000\n' +
        '\t\n' +
        'Valid format\n' +
        'Needs review\n' +
        '\tLLP\tNot applicable\tNot encoded\tNot encoded\tNot applicable\n' +
        '\n' +
        'PREFIX\n' +
        'AAA\n' +
        '1–3\n' +
        'SEPARATOR\n' +
        '-\n' +
        '4\n' +
        'SERIAL · NEEDS REVIEW\n' +
        '0000\n' +
        '5–8\n' +
        '\n' +
        '\n' +
        'Warning · Verify the all-zero LLPIN serial with MCA.'
    ]
    sample over own data   l17110mh1973plc019786
    
    AAA-2020
    L17110MH1973PLC019786
    U74999LH2021GOI011282
    AAA1234
    U62011KA2020FLC123456
    U46593JK2024PTC016378
    U60231TZ1978PTC000801
    U62011ZZ2020PTC123456
    AAA-0000
    AB-10000
    page2 source 53
    AAA1234
    Readable fields from input only · Unverified
    
    Invalid format
        LLP    Not applicable    Not encoded    Not encoded    Not applicable
    
    Error · Insert an ASCII hyphen (-) at position 4, after the three letters. controls [
      'All\n53',
      'Valid\n52',
      'Invalid\n1',
      'Needs review\n0',
      'Duplicates\n51',
      'Copy cleaned column',
      'Export CSV (53)',
      '',
      'Previous',
      'Next',
      ''
    ]
    summary All
    53
    Valid
    52
    Invalid
    1
    Needs review
    0
    Duplicates
    51 view Invalid · Showing 1–1 of 1 top 684.03125
    unicode 1
    AAA?1000
    Readable fields from input only · Unverified
    Serial 1000
    
    Invalid format
        LLP    Not applicable    Not encoded    Not encoded    Not applicable
    
    Error · Position 4 (separator) expected an ASCII hyphen (-), received “?”.
    actions [] JS errors [] cleared  0
    360 200 https://cinchecker-eight.vercel.app/ CIN & LLPIN Checker | Free format checker [ 'https://cinchecker-eight.vercel.app/assets/index-QQk0WxiY.js' ]
    sample click results 0 11 identifiers
    summary All
    11
    Valid
    8
    Invalid
    3
    Needs review
    3
    Duplicates
    1 view All · Showing 1–11 of 11 top 660.5625
    duplicates Line 4
    Valid format
    Duplicate of line 1
    L17110MH1973PLC019786
    Industry 17110
    Registration 019786
    Entity
    Company
    Listing
    Listed
    State / Territory
    Maharashtra
    Year
    1973
    Company type
    Public limited company
    LISTING
    L
    1
    INDUSTRY
    17110
    2–6
    STATE
    MH
    7–8
    YEAR
    1973
    9–12
    TYPE
    PLC
    13–15
    NUMBER
    019786
    16–21
    summary All
    1
    Valid
    0
    Invalid
    1
    Needs review
    0
    Duplicates
    0 view All · Showing 1–1 of 1 top 561.40625
    typo Line 1
    Invalid format
    AAA1234
    Readable fields from input only · Unverified
    Entity
    LLP
    Listing
    Not applicable
    State / Territory
    Not encoded
    Year
    Not encoded
    Company type
    Not applicable
    Error · Insert an ASCII hyphen (-) at position 4, after the three letters.
    typo CTAs [] textarea y -1258.234375
    after correction 0
    corrected Line 1
    Valid format
    AAA-1234
    Serial 1234
    Entity
    LLP
    Listing
    Not applicable
    State / Territory
    Not encoded
    Year
    Not encoded
    Company type
    Not applicable
    PREFIX
    AAA
    1–3
    SEPARATOR
    -
    4
    SERIAL
    1234
    5–8
    summary All
    7
    Valid
    4
    Invalid
    3
    Needs review
    1
    Duplicates
    1 view All · Showing 1–7 of 7 top 608.5625
    sample over own data   l17110mh1973plc019786
    
    AAA-2020
    L17110MH1973PLC019786
    U74999LH2021GOI011282
    AAA1234
    U62011KA2020FLC123456
    U46593JK2024PTC016378
    U60231TZ1978PTC000801
    U62011ZZ2020PTC123456
    AAA-0000
    AB-10000
    page2 source Line 53
    Invalid format
    AAA1234
    Readable fields from input only · Unverified
    Entity
    LLP
    Listing
    Not applicable
    State / Territory
    Not encoded
    Year
    Not encoded
    Company type
    Not applicable
    Error · Insert an ASCII hyphen (-) at position 4, after the three letters. controls [
      'All\n53',
      'Valid\n52',
      'Invalid\n1',
      'Needs review\n0',
      'Duplicates\n51',
      'Copy cleaned column',
      'Export CSV (53)',
      '',
      'Previous',
      'Next',
      ''
    ]
    summary All
    53
    Valid
    52
    Invalid
    1
    Needs review
    0
    Duplicates
    51 view Invalid · Showing 1–1 of 1 top 862.5625
    unicode Line 1
    Invalid format
    AAA?1000
    Readable fields from input only · Unverified
    Serial 1000
    Entity
    LLP
    Listing
    Not applicable
    State / Territory
    Not encoded
    Year
    Not encoded
    Company type
    Not applicable
    Error · Position 4 (separator) expected an ASCII hyphen (-), received “?”.
    actions [] JS errors [] cleared  0
    ✓ • 9.23s

## Activity

    Viewed image C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\test-results\ux-1366-start.png

## Activity

    Viewed image C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\test-results\ux-360-start.png

## Activity

    Viewed image C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\test-results\ux-360-typo.png

## Activity

    Viewed image C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\test-results\ux-360-filter.png

## Assistant

The live site now serves the updated build, including the duplicate filter and CSV export. I verified that filtering the sample to Invalid downloads exactly three rows. On a 360 × 800 screen, the missing-hyphen explanation was below the visible area, so I’m checking how easy it is to find and correct that mistake.

## Activity

    $ Set-Location filesure-cin-checker; @'
        import {chromium} from 'playwright'
        const browser=await chromium.launch({channel:'chrome'})
        try {
        const p=await browser.newPage({viewport:{width:360,height:800},hasTouch:true,isMobile:true})
        await p.goto('https://cinchecker-eight.vercel.app/',{waitUntil:'networkidle'})
        p.setDefaultTimeout(5000)
        const input=p.getByRole('textbox',{name:'Enter identifiers'})
        const run=async (s)=>{await input.fill(s);await p.getByRole('button',{name:'Check identifiers'}).tap();await p.waitForTimeout(400)}
        const position=async s=>p.locator(s).first().evaluate(e=>[e.getBoundingClientRect().top,e.getBoundingClientRect().bottom])
        console.log('help content',await p.locator('body').innerText().then(t=>t.slice(-2450)))
        await run('AAA1234')
        console.log('hyphen error bounds',await position('.issues'),'screen',await p.evaluate(()=>innerHeight),'edit field',await position('#identifiers'))
        await p.locator('.issues').first().scrollIntoViewIfNeeded()
        await p.screenshot({path:'test-results/ux-360-error.png'})
        await run('AAA\u20131234')
        console.log(await p.locator('.issues').first().innerText())
        await run('Reliance Industries Limited')
        console.log('company name',await p.locator('.result-card').innerText())
        await run('AAA-1234\nAAA1234\nAAA-9999')
        await p.getByRole('button',{name:'Try sample'}).tap()
        await input.press('Control+z')
        console.log('after undo replaced batch:',(await input.inputValue()).split('\n').length)
        await p.getByRole('button',{name:'Clear',exact:true}).tap()
        await input.pressSequentially('AAA-9999')
        await p.getByRole('button',{name:'Try sample'}).tap()
        await input.press('Control+z')
        console.log('after undo replaced typed:',(await input.inputValue()).split('\n').length)
        await run(Array(52).fill('AAA-1111').concat('AAA1234').join('\n'))
        console.log('pagination',await position('.pagination'),'first results',await position('.result-card'))
        await p.getByRole('button',{name:'Invalid 1'}).tap()
        await p.waitForTimeout(300)
        console.log('filtered typo bounds',await position('.issues'),'card',await position('.result-card'))
        await p.locator('.issues').scrollIntoViewIfNeeded()
        console.log('line53 back to input',await position('#identifiers'))
        await p.getByRole('button',{name:'Free Tools'}).tap()
        console.log('menu', await p.locator('.menu').innerText())
        }finally {await browser.close()}
        '@ | node --input-type=module
    help content  including invisible characters that survive a copy and paste.
    
    Historical codes kept
    
    Jurisdiction codes retired or renamed over the years still resolve: UR and UT, OR and OD, CT and CG, TS and TG, plus the merged Dadra and Nagar Haveli and Daman and Diu.
    
    Honest uncertainty
    
    Where published sources disagree or a code is ambiguous, the result says so and asks you to confirm with the MCA instead of guessing a confident answer.
    
    Nothing leaves the page
    
    All checking happens in your browser. No upload, no account, no logging, no analytics on what you paste, and nothing kept after you close the tab.
    
    HOW IT WORKS
    
    Three steps, no sign-in
    1
    Step 1.
    Paste your list
    
    One CIN or LLPIN per line. Blank lines are skipped but line numbers are kept, so row 48 stays row 48.
    
    2
    Step 2.
    Check the batch
    
    Everything is parsed in your browser. Large lists are paged 50 at a time with running totals.
    
    3
    Step 3.
    Review your results
    
    Find errors and duplicates, export filtered results to CSV or copy the full cleaned column back into your spreadsheet.
    
    QUESTIONS
    
    Before you trust a result
    Does a valid result mean the company is registered?
    What is the difference between “Invalid format” and “Invalid under supported rules”?
    Why do some fields say “Unavailable” or “Unresolved”?
    What does “Needs review” mean?
    Why was my identifier rejected when it looks right?
    How do duplicates, copy and CSV export work?
    Are my identifiers uploaded anywhere?
    How many can I check at once?
    
    THE FORMATS
    
    What a CIN and an LLPIN actually encode
    CIN
    Corporate Identity Number — 21 characters
    LLPIN
    Limited Liability Partnership Identification Number — 8 characters
    Codes
    Which jurisdiction and type codes are recognised
    FILESURE
    
    CIN & LLPIN Checker — an unaffiliated take-home prototype built to FileSure’s published design.
    
    THIS TOOL
    Check identifiers
    What you get
    How it works
    Questions
    Format reference
    FREE TOOLS
    Compliance Check
    XBRL Viewer
    FILESURE
    Company search
    Pricing
    Docs
    
    Prototype notice. This page is a candidate take-home exercise and is not operated by or affiliated with FileSure India Private Limited. It checks the structure of identifiers you type. It performs no lookup against the Ministry of Corporate Affairs and makes no statement about whether any company or LLP exists, is registered or is active. No identifier leaves your browser.
    
    Built as a take-home project. Reference design observed on filesure.in.
    
    Processed locally · nothing uploaded
    hyphen error bounds [ 842.1875, 899.1875 ] screen 800 edit field [ -1142.234375, -1030.234375 ]
    Error · Position 4 (separator) expected an ASCII hyphen (-), received en dash (U+2013).
    company name Line 1
    Invalid format
    Reliance Industries Limited
    Readable fields from input only · Unverified
    Entity
    Unknown
    Listing
    Unavailable
    State / Territory
    Unavailable
    Year
    Unavailable
    Company type
    Unavailable
    Error · Expected a 21-character CIN or an LLPIN such as AAA-1234. Received 27 characters. Unexpected U+0020 at position 9.
    after undo replaced batch: 12
    after undo replaced typed: 12
    pagination [ 19709.15625, 19749.15625 ] first results [ 660.5625, 1001.78125 ]
    filtered typo bounds [ 889.34375, 946.34375 ] card [ 608.5625, 963.34375 ]
    line53 back to input [ -1660.234375, -1548.234375 ]
    menu CIN & LLPIN Checker
    PROTOTYPE
    Decode and check identifier formats in a batch. You are here.
    Compliance Check
    Every mandatory MCA filing a company owes, year by year. Free.
    XBRL Viewer
    Open an MCA AOC-4 XBRL file as readable financial statements. Free.
    ✓ • 5.02s

## Assistant

I actually used your [live website](https://cinchecker-eight.vercel.app/) in Chrome on desktop and simulated mobile, then compared it with FileSure’s existing products.

Here’s my honest assessment from both perspectives.

# A. As a first-time user

*Imagine I’m a business owner who has received a CIN and wants to check whether it’s correct.*

### My first impression — 8.5/10

The website looks professional, trustworthy and organised. I immediately understood where to paste my number.

**What I liked**
- No login or unnecessary onboarding.
- The example result helps me understand what to expect.
- The Check identifiers button is easy to find.
- The privacy message gives me confidence.
- The interface feels like a professional financial tool.

### Where I struggled

| What I did | My reaction |
|---|---|
| Clicked Try sample | Why do I need to click Check again? |
| Entered `AAA1234` | It told me exactly where the hyphen belongs. Excellent. |
| Entered `AAA-0000` | How can something be valid and need review simultaneously? |
| Entered a company name | The error was too technical for me. |
| Tried correcting an error | Why can't I click the result to edit that line? |
| Clicked Try sample after entering my own data | **My entire input disappeared.** |

That last issue is particularly important. I reproduced it, and Ctrl+Z did not restore my previous input.

### Mobile experience — 7/10

I tested a 360 × 800 screen. When I entered an incorrect LLPIN, the actual error explanation appeared below the visible screen.

I had to scroll through filters, the disclaimer, export controls and decoded fields before discovering what I needed to fix.

[View the mobile experience](filesure-cin-checker/test-results/ux-360-typo.png)

**As a user, I want my answer first, especially when checking a single identifier.**

---

# B. As an expert familiar with FileSure

I compared your application against the actual [FileSure homepage](https://www.filesure.in/), [Compliance Checker](https://www.filesure.in/tools/compliance-check) and [XBRL Viewer](https://www.filesure.in/xbrl-viewer).

### Design and product evaluation

| Category | My rating |
|---|---:|
| FileSure brand consistency | 9/10 |
| Typography and spacing | 8.5/10 |
| Visual hierarchy | 8/10 |
| Validation functionality | 9/10 |
| Error explanations | 8.5/10 |
| Batch processing | 9/10 |
| Mobile usability | 7/10 |
| Professional workflow | 7.5/10 |
| Privacy and transparency | 9.5/10 |

These are my subjective product-review scores, not FileSure’s official assessment.

### What impressed me

I even entered FileSure’s own published CIN, `U62013MH2023PTC411571`.

Your checker correctly decoded it.

| Field | Result |
|---|---|
| Entity | Company |
| Listing | Unlisted |
| State | Maharashtra |
| Year | 2023 |
| Company type | Private limited |

I also tested duplicates, malformed identifiers, Unicode characters, pagination and filtered CSV downloads. They worked correctly, with zero action-triggered network requests observed.

### What I would challenge as a FileSure reviewer

**1. The results consume too much vertical space.**

I tested 53 identifiers on mobile. The pagination controls appeared approximately 19,700 pixels down the page.

A professional reviewing hundreds of identifiers would benefit from compact results with expandable details.

**2. The correction workflow is incomplete.**

The checker identifies mistakes precisely, but correcting them requires manually locating the original line.

A clickable **Edit line 53** action would be extremely useful.

**3. The statistics section feels less useful than FileSure’s.**

Your website displays:

- 21 + 8 characters
- 43 jurisdiction codes
- 12 company type codes

The first statistic especially feels like filler. I would communicate practical benefits such as batch checking, local processing and spreadsheet export.

**4. The terminology could be more approachable.**

For example:

| Current wording | Suggested wording |
|---|---|
| Invalid under supported rules | Unrecognised code or invalid value |
| Readable fields from input only · Unverified | Some details could still be decoded |
| Insert an ASCII hyphen | Add a hyphen (-) after the third letter |

Technical details can remain available underneath.

---

# C. What I recommend improving before submission

| Priority | Improvement | Impact |
|---|---|---|
| 🔴 Critical | Prevent Try sample from accidentally replacing user input | Data protection |
| 🔴 High | Add Edit line or Go to line | Professional usability |
| 🔴 High | Display error explanations earlier on mobile | Faster correction |
| 🟠 High | Compact results with expandable breakdowns | Large-batch usability |
| 🟠 Medium | Simplified single-identifier result layout | First-time experience |
| 🟠 Medium | Make Try sample automatically display results | Discoverability |
| 🟡 Medium | Simplify technical error messages | Accessibility |
| 🟡 Low | Improve the statistics section | Presentation |

## My overall verdict

**As a first-time user: 8/10**  
**As a FileSure product reviewer: 8.5/10**

The strongest part of your application is the validation engine. The biggest opportunity is making the journey from discovering an error to correcting it effortless.

I would prioritise refining that workflow before introducing additional features such as Excel uploads or dark mode.

No application code was changed during this review.

## User

Lets work on the improvement on both the sides

## Assistant

I’ll work through both sets of improvements, starting with protecting pasted data and making errors easier to correct. Then I’ll simplify single checks, compact batch results, and verify both workflows on desktop and mobile.

## Activity

    $ Set-Location filesure-cin-checker; git status --short; Get-Content -Encoding utf8 src/ResultsList.tsx,src/Results.tsx,src/App.tsx; Get-Content -Encoding utf8 tests/browser.mjs | Select-Object -First 200
    warning: unable to access 'C:\Users\Alma/.config/git/ignore': Permission denied
    warning: unable to access 'C:\Users\Alma/.config/git/ignore': Permission denied
     M ../README.md
    import { useSyncExternalStore } from 'react'
    import { entities, statusOf, verdictOf, type BatchRow as Row } from './domain/processBatch'
    import { Anatomy, segmentsFor } from './Anatomy'
    import { Icon } from './Icon'
    const columns = ['Entity', 'Listing', 'State / Territory', 'Year', 'Company type']
    const narrow = window.matchMedia('(max-width: 959px)')
    function subscribe(change: () => void) {
      narrow.addEventListener('change', change)
      return () => narrow.removeEventListener('change', change)
    }
    
    function Identifier({ row }: { row: Row }) {
      const { industry, registration, serial } = row.fields
      const { valid } = statusOf(row)
      // Bound the raw preview too, including lines padded with thousands of tabs.
      const clipped = row.original.length > 80 && Array.from(row.original.slice(0, 162)).length > 80
      return <>
        <bdi className="identifier" dir="ltr">{valid ? row.normalized : clipped ? row.preview : row.original}</bdi>
        {!valid && clipped && <small>Normalized preview · {row.length} {row.length === 1 ? 'character' : 'characters'}</small>}
        {!valid && <small className="field-source">Readable fields from input only · Unverified</small>}
        {industry && <small>Industry <code>{industry}</code></small>}
        {registration && <small>Registration <code>{registration}</code></small>}
        {serial && <small>Serial <code>{serial}</code></small>}
      </>
    }
    
    function Status({ row }: { row: Row }) {
      const { valid, needsReview } = statusOf(row)
      return <div className="badges">
        <span className={valid ? 'success' : 'error'}>
          <Icon name={valid ? 'check' : 'error'} />
          {verdictOf(row)}
        </span>
        {needsReview && <span className="warning"><Icon name="warning" /> Needs review</span>}
        {row.duplicateOf !== undefined && <span className="duplicate">
          <Icon name="copy" /> Duplicate of line {row.duplicateOf}
        </span>}
      </div>
    }
    
    function Issues({ row }: { row: Row }) {
      return <ul className="issues" aria-label={'Issues on line ' + row.lineNumber}>
        {row.issues.map((issue, index) => {
          const warning = issue.category === 'warning'
          return <li className={warning ? 'warning' : 'error'} key={index}>
            <Icon name={warning ? 'warning' : 'error'} />
            <span><strong>{warning ? 'Warning' : 'Error'}</strong> · {issue.message}</span>
          </li>
        })}
      </ul>
    }
    
    function anatomyFor(row: Row) {
      // A length or separator fault shifts every boundary after it, so the slices would
      // label the wrong characters. Show segments only when the boundaries are trustworthy.
      const shifted = row.issues.some(issue =>
        issue.category === 'structural' && (issue.field === 'identifier' || issue.field === 'separator'))
      if (shifted) return null
      return segmentsFor(row.normalized, row.kind, row.issues)
    }
    
    function ResultRow({ row, mobile }: { row: Row, mobile: boolean }) {
      const { fields, lineNumber } = row
      const segments = anatomyFor(row)
      const details = [entities[row.kind], fields.listing, fields.state, fields.year, fields.companyType]
        .map((value, index) => ({
          label: columns[index],
          content: <>{value ?? 'Unavailable'}{index === 2 && fields.stateNote && <small>{fields.stateNote}</small>}</>,
        }))
    
      if (mobile) return <article className="result-card">
        <div className="card-title"><h3>Line {lineNumber}</h3><Status row={row} /></div>
        <Identifier row={row} />
        <dl>{details.map(({ label, content }) =>
          <div key={label}><dt>{label}</dt><dd>{content}</dd></div>
        )}</dl>
        {segments && <Anatomy segments={segments} lineNumber={lineNumber} />}
        {row.issues.length > 0 && <Issues row={row} />}
      </article>
    
      return <tbody>
        <tr>
          <th scope="row">{lineNumber}</th>
          <td><Identifier row={row} /></td>
          <td><Status row={row} /></td>
          {details.map(({ label, content }) => <td key={label}>{content}</td>)}
        </tr>
        {segments && <tr className="anatomy-row"><td colSpan={8}>
          <Anatomy segments={segments} lineNumber={lineNumber} />
        </td></tr>}
        {row.issues.length > 0 && <tr><td colSpan={8}><Issues row={row} /></td></tr>}
      </tbody>
    }
    
    export function ResultsList({ rows }: { rows: Row[] }) {
      const mobile = useSyncExternalStore(subscribe, () => narrow.matches)
      const entries = rows.map(row => <ResultRow key={row.lineNumber} row={row} mobile={mobile} />)
      if (mobile) return <div className="cards">{entries}</div>
      return <div className="table-wrapper">
        <table>
          <caption className="sr-only">Checked identifiers by source line</caption>
          <thead><tr>
            {['Line', 'Identifier', 'Status', ...columns].map(label => <th key={label} scope="col">{label}</th>)}
          </tr></thead>
          {entries}
        </table>
      </div>
    }
    import { useEffect, useMemo, useRef, useState } from 'react'
    import { flushSync } from 'react-dom'
    import { type Batch, statusOf } from './domain/processBatch'
    import { Icon } from './Icon'
    import { ResultsList } from './ResultsList'
    import { SpreadsheetActions } from './SpreadsheetActions'
    
    const pageSize = 50
    const filters = {
      total: 'All',
      valid: 'Valid',
      invalid: 'Invalid',
      needsReview: 'Needs review',
      duplicates: 'Duplicates',
    }
    const filterIcons = { valid: 'check', invalid: 'error', needsReview: 'warning', duplicates: 'copy' } as const
    type Filter = keyof typeof filters
    const number = (value: number) => value.toLocaleString('en-IN')
    
    export function Results({ batch }: { batch: Batch }) {
      const [filter, setFilter] = useState<Filter>('total')
      const [page, setPage] = useState(1)
      const heading = useRef<HTMLHeadingElement>(null)
      const range = useRef<HTMLParagraphElement>(null)
      const { rows, summary } = batch
    
      useEffect(() => {
        setPage(1)
        setFilter('total')
        heading.current?.focus({ preventScroll: true })
        heading.current?.scrollIntoView({ block: 'start' })
      }, [batch])
    
      const matches = useMemo(() => filter === 'total' ? rows : rows.filter(row => {
        if (filter === 'duplicates') return row.duplicateOf !== undefined
        const status = statusOf(row)
        return filter === 'invalid' ? !status.valid : status[filter]
      }), [rows, filter])
    
      const pages = Math.ceil(matches.length / pageSize)
      const start = (page - 1) * pageSize
      const visible = matches.slice(start, start + pageSize)
    
      function changeFilter(next: Filter) {
        setFilter(next)
        setPage(1)
      }
    
      function changePage(next: number) {
        // Focus and scroll against the new range, including on a short final page.
        flushSync(() => setPage(next))
        range.current?.focus({ preventScroll: true })
        range.current?.scrollIntoView({ block: 'start' })
      }
    
      return <section className="results" aria-labelledby="results-heading">
        <div className="shell">
        <h2 id="results-heading" tabIndex={-1} ref={heading} aria-describedby="totals">Results</h2>
        <span id="totals" className="sr-only">
          {number(summary.total)} checked, {number(summary.valid)} valid, {number(summary.invalid)} invalid,{' '}
          {number(summary.needsReview)} {summary.needsReview === 1 ? 'needs' : 'need'} review,{' '}
          {number(summary.duplicates)} {summary.duplicates === 1 ? 'duplicate' : 'duplicates'}.
        </span>
        <div className="filters" role="group" aria-label="Filter results">
          {(Object.keys(filters) as Filter[]).map(key =>
            <button type="button" key={key} aria-pressed={filter === key} onClick={() => changeFilter(key)}>
              {key !== 'total' && <Icon name={filterIcons[key]} />}
              {filters[key]} <strong>{number(summary[key])}</strong>
            </button>
          )}
        </div>
        {(summary.needsReview > 0 || summary.duplicates > 0) && <p className="overlap">
          Review and duplicate counts can overlap with valid and invalid results. Only repeats count as duplicates.
        </p>}
        <div className="trust" role="note">
          <Icon name="info" />
          <div><strong>Format check only</strong>
            <p>This tool validates identifier formats and supported encoded values. It does not confirm issuance, registration or current status with the Ministry of Corporate Affairs (MCA). Historical reference coverage may be incomplete.</p>
          </div>
        </div>
    
        <SpreadsheetActions key={filter} batch={batch} matches={matches} filterLabel={filters[filter]} />
        <p className="range" ref={range} tabIndex={-1} role="status" aria-atomic="true">
          {filters[filter]} · {matches.length
            ? 'Showing ' + number(start + 1) + '–' + number(start + visible.length) + ' of ' + number(matches.length)
            : 'No matching identifiers'}
        </p>
        {matches.length ? <ResultsList rows={visible} /> :
          <div className="no-matches">
            <p>No identifiers match this filter.</p>
            <button type="button" onClick={() => {
              changeFilter('total')
              heading.current?.focus()
            }}>Show all results</button>
          </div>}
        {pages > 1 && <nav className="pagination" aria-label="Result pages">
          <button aria-label="First page" disabled={page === 1} onClick={() => changePage(1)}><Icon name="first" /></button>
          <button disabled={page === 1} onClick={() => changePage(page - 1)}>Previous</button>
          <span>Page {page} of {pages}</span>
          <button disabled={page === pages} onClick={() => changePage(page + 1)}>Next</button>
          <button aria-label="Last page" disabled={page === pages} onClick={() => changePage(pages)}><Icon name="last" /></button>
        </nav>}
        </div>
      </section>
    }
    import { useRef, useState, type ClipboardEvent, type FormEvent } from 'react'
    import { processBatch } from './domain/processBatch'
    import { kolkataYear } from './utils/date'
    import { Icon } from './Icon'
    import { Results } from './Results'
    import { SiteHeader } from './SiteHeader'
    import { SiteFooter } from './SiteFooter'
    import { PreviewCard, WhatYouGet, HowItWorks, Faq, FormatGuide } from './Content'
    
    const sample = [
      '  l17110mh1973plc019786',
      '',
      'AAA-2020',
      'L17110MH1973PLC019786',
      'U74999LH2021GOI011282',
      'AAA1234',
      'U62011KA2020FLC123456',
      'U46593JK2024PTC016378',
      'U60231TZ1978PTC000801',
      'U62011ZZ2020PTC123456',
      'AAA-0000',
      'AB-10000',
    ].join('\n')
    
    const examples = [['CIN', 'L17110MH1973PLC019786'], ['LLPIN', 'AAA-1234']] as const
    
    // Facts about this tool's own reference data, not registry statistics.
    const stats = [
      ['21 + 8', 'Characters in a CIN and an LLPIN'],
      ['43', 'Jurisdiction codes, historical included'],
      ['12', 'Company type codes decoded'],
    ]
    
    // Count lines containing something besides ASCII spaces and tabs.
    // Unicode whitespace remains significant, just as it does in processBatch.
    function countEntries(text: string) {
      return text.match(/[^\r\n \t][^\r\n]*/g)?.length ?? 0
    }
    
    export default function App() {
      const [text, setText] = useState('')
      const [batch, setBatch] = useState<ReturnType<typeof processBatch> | null>(null)
      const [error, setError] = useState('')
      const input = useRef<HTMLTextAreaElement>(null)
      const count = countEntries(text)
    
      function edit(value: string) {
        setText(value)
        setBatch(null)
        setError('')
      }
    
      function replaceInput(value: string) {
        edit(value)
        input.current?.focus()
        input.current?.setSelectionRange(0, 0)
        if (input.current) input.current.scrollTop = 0
      }
    
      function appendExample(value: string) {
        const separator = text && !text.endsWith('\n') ? '\n' : ''
        edit(text + separator + value)
        input.current?.focus()
      }
    
      function pasteBatch(event: ClipboardEvent<HTMLTextAreaElement>) {
        // Chrome can process long multiline insertions one line at a time.
        // Apply large pastes in one edit, preserving the text outside the selection.
        const pasted = event.clipboardData.getData('text/plain')
        if (pasted.length < 4096 || !/[\r\n]/.test(pasted)) return
        event.preventDefault()
        const field = event.currentTarget
        field.setRangeText(pasted, field.selectionStart, field.selectionEnd, 'end')
        // setRangeText does not fire input. Let React track this edit so a later
        // deletion back to the pre-paste value is also recognized as a change.
        field.dispatchEvent(new Event('input', { bubbles: true }))
      }
    
      function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        try {
          const result = processBatch(text, kolkataYear())
          if (result.summary.total > 0) {
            setBatch(result)
            setError('')
            return
          }
          setError('Enter at least one CIN or LLPIN to check.')
        } catch {
          setError("We couldn't process this batch. Please try a smaller batch.")
        }
        setBatch(null)
        input.current?.focus()
      }
    
      return <>
        <SiteHeader />
        <main>
          <section className="intro" aria-labelledby="title">
            <div className="shell hero">
              <div className="hero-copy">
                <header>
                  <span className="eyebrow">
                    <span className="dot" aria-hidden="true" />
                    Free tool <span aria-hidden="true">·</span> No account required
                  </span>
                  <h1 id="title">Check a CIN or LLPIN, <span>free.</span></h1>
                  <p className="lede">
                    Paste a column of Indian company and LLP identifiers. Each one is checked
                    character by character and read out field by field, with the exact position
                    of anything that is wrong.
                  </p>
                </header>
    
                <form onSubmit={submit} autoComplete="off">
                  <div className="form-heading">
                    <div>
                      <label htmlFor="identifiers">Enter identifiers</label>
                      <p id="hint">One CIN or LLPIN per line</p>
                    </div>
                    <button type="button" className="sample" onClick={() => replaceInput(sample)}>
                      <Icon name="sample" /> Try sample
                    </button>
                  </div>
                  <textarea id="identifiers" ref={input} value={text} spellCheck={false} onPaste={pasteBatch}
                    autoCapitalize="off" autoCorrect="off" autoComplete="off"
                    aria-invalid={!!error} aria-describedby={error ? 'hint input-error' : 'hint'}
                    placeholder="Paste identifiers here…" onChange={event => edit(event.target.value)} />
                  {error && <p id="input-error" role="alert"><Icon name="error" />{error}</p>}
                  <div className="actions">
                    <output htmlFor="identifiers" aria-live="off">
                      <Icon name="list" /> {count.toLocaleString('en-IN')} {count === 1 ? 'identifier' : 'identifiers'}
                    </output>
                    <button type="button" className="clear" onClick={() => replaceInput('')}>
                      <Icon name="clear" /> Clear
                    </button>
                    <button type="submit" className="primary">Check identifiers <Icon name="arrow" /></button>
                  </div>
                </form>
    
                <div className="examples">
                  <span>Examples</span>
                  {examples.map(([kind, value]) =>
                    <button type="button" key={value} className="example" onClick={() => appendExample(value)}>
                      {kind} <code>{value}</code>
                    </button>
                  )}
                </div>
                <p className="privacy">
                  <Icon name="shield" /> Checked in your browser. No uploads, storage or logging. No MCA registry verification.
                </p>
              </div>
    
              <PreviewCard />
            </div>
    
            <div className="shell">
              <ul className="stats">
                {stats.map(([figure, label]) =>
                  <li key={label}><strong>{figure}</strong><span>{label}</span></li>
                )}
              </ul>
            </div>
          </section>
    
          {batch && <Results batch={batch} />}
    
          <WhatYouGet />
          <HowItWorks />
          <Faq />
          <FormatGuide />
        </main>
        <SiteFooter />
      </>
    }
    // Run npm run build first. Smoke-test the production bundle on loopback only.
    import assert from 'node:assert/strict'
    import { existsSync, readFileSync } from 'node:fs'
    import { chromium } from 'playwright'
    import { preview } from 'vite'
    
    const sample = [
      '  l17110mh1973plc019786', '', 'AAA-2020', 'L17110MH1973PLC019786',
      'U74999LH2021GOI011282', 'AAA1234', 'U62011KA2020FLC123456', 'U46593JK2024PTC016378',
      'U60231TZ1978PTC000801',
      'U62011ZZ2020PTC123456', 'AAA-0000', 'AB-10000',
    ].join('\n')
    const trust = 'This tool validates identifier formats and supported encoded values. It does not confirm issuance, registration or current status with the Ministry of Corporate Affairs (MCA). Historical reference coverage may be incomplete.'
    const server = await preview({ preview: { host: '127.0.0.1', port: 4173, open: false } })
    const url = server.resolvedUrls.local[0]
    let browser
    try {
      browser = await chromium.launch(existsSync(chromium.executablePath()) ? {} : { channel: 'chrome' })
      console.log('Browser', browser.version())
      const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
      page.setDefaultTimeout(5000)
      const errors = []
      const staticFiles = []
      let requests = 0
      let watching = false
      page.on('pageerror', e => errors.push(e.message))
      page.on('console', m => { if (watching) errors.push('Unexpected console message: ' + m.type()) })
      page.on('websocket', () => errors.push('Unexpected websocket'))
      page.on('dialog', async dialog => {
        errors.push('Unexpected dialog')
        await dialog.dismiss()
      })
      page.on('request', r => {
        if (watching || !r.url().startsWith(url)) requests++
        else staticFiles.push(r.url().slice(url.length) || '/')
      })
    
      await page.goto(url, { waitUntil: 'networkidle' })
      await page.evaluate(() => document.fonts.ready)
      console.log('Initial local requests', staticFiles.join(', '))
      watching = true
      const input = page.getByLabel('Enter identifiers')
      const check = page.getByRole('button', { name: 'Check identifiers' })
      const clear = page.getByRole('button', { name: 'Clear' })
      const load = page.getByRole('button', { name: 'Try sample' })
      const entries = page.locator('tbody, .result-card')
      const filters = page.locator('.filters button')
      const counts = () => page.locator('.filters strong').allTextContents()
      const countText = () => page.locator('output').innerText()
      const shot = name => page.screenshot({ path: 'test-results/' + name + '.png', fullPage: true })
      const focused = locator => locator.evaluate(el => el === document.activeElement)
      const visibleFocus = locator => locator.evaluate(el =>
        el === document.activeElement && el.matches(':focus-visible') && parseFloat(getComputedStyle(el).outlineWidth) >= 2)
      const layout = async () => {
        const overflow = await page.evaluate(() => {
          const nodes = document.querySelectorAll('html, form, button, .table-wrapper, td, th, .result-card, .identifier, .trust')
          return [...nodes].filter(el => el.scrollWidth > el.clientWidth + 1).map(el => el.tagName + '.' + el.className)
        })
        assert.deepEqual(overflow, [])
      }
      const empty = async () => {
        assert.equal(await entries.count(), 0)
        assert.equal(await page.locator('.results').count(), 0)
        assert.equal(await input.inputValue(), '')
        assert.equal(await countText(), '0 identifiers')
        assert.equal(await page.getByRole('alert').count(), 0)
      }
    
      await empty()
      // Site navigation precedes the form, so the header controls come first in the
      // focus order, then the form controls. Every one must show a visible ring.
      const banner = page.getByRole('banner')
      const header = [
        banner.getByRole('link', { name: 'FILESURE', exact: true }),
        banner.getByRole('button', { name: 'Free Tools' }),
        banner.getByRole('link', { name: 'Pricing' }),
        banner.getByRole('link', { name: 'Open FileSure' }),
      ]
      for (const control of [...header, load, input, clear, check]) {
        await page.keyboard.press('Tab')
        assert(await visibleFocus(control))
      }
      await page.keyboard.press('Enter')
      assert(await focused(input))
      assert.match(await page.getByRole('alert').innerText(), /at least one/)
      assert.equal(await input.getAttribute('aria-describedby'), 'hint input-error')
      assert.equal(await input.evaluate(el => getComputedStyle(el).outlineColor), 'rgb(134, 77, 148)')
      await page.keyboard.press('Enter')
      assert.equal(await input.inputValue(), '\n')
      assert.equal(await page.getByRole('alert').count(), 0)
      await input.fill(' \t \n\n\t')
      await check.click()
      assert(await focused(input))
      assert.equal(await page.getByRole('alert').count(), 1)
      await input.fill('\u00a0\n \t\n\u200b\n\t')
      assert.equal(await countText(), '2 identifiers')
      await check.click()
      assert.equal(await entries.count(), 2)
      await clear.click()
      assert(await focused(input))
      await empty()
      console.log('Initial, focus order, keyboard submit, blank, Unicode and clear passed')
    
      for (const [width, height] of [[1440,900], [1024,768], [960,900], [768,1024], [390,844], [360,800]]) {
        await page.setViewportSize({ width, height })
        await page.evaluate(() => { document.activeElement.blur(); window.scrollTo(0, 0) })
        await layout()
        assert(await check.evaluate(el => el.getBoundingClientRect().bottom <= innerHeight))
        assert.match(await page.locator('.privacy').innerText(), /No MCA registry verification/)
        assert(await page.locator('.privacy').isVisible())
        assert.deepEqual(await page.locator('.example').allTextContents(), ['CIN L17110MH1973PLC019786', 'LLPIN AAA-1234'])
        await shot('empty-' + width)
        await load.click()
        assert.equal(await input.inputValue(), sample)
        assert.equal(await countText(), '11 identifiers')
        assert.equal(await entries.count(), 0)
        await check.click()
        await page.locator('#results-heading:focus').waitFor()
        assert(await page.evaluate(() => document.querySelector('#results-heading').getBoundingClientRect().top >=
          document.querySelector('.site-header').getBoundingClientRect().bottom))
        assert.equal(await entries.count(), 11)
        assert.equal(await page.locator('table').count(), width >= 960 ? 1 : 0)
        assert.equal(await page.locator('.trust p').innerText(), trust)
        assert.equal(await page.getByRole('complementary').count(), 0)
        assert.equal(await page.locator('thead th[scope=col]').count(), width >= 960 ? 8 : 0)
        assert.equal(await page.locator('article dt').count(), width >= 960 ? 0 : 55)
        assert.deepEqual(await counts(), ['11','8','3','3','1'])
        assert.equal(await entries.locator('.field-source').count(), 3)
        for (const i of [4, 8, 10]) {
          assert.match(await entries.nth(i).locator('.field-source').innerText(), /fields from input only.*Unverified/)
        }
        assert.equal(await page.locator('#totals').textContent(), '11 checked, 8 valid, 3 invalid, 3 need review, 1 duplicate.')
        assert.match(await entries.first().innerText(), /019786/)
        assert.match(await entries.nth(3).innerText(), /Ladakh/)
        assert.equal((await entries.nth(1).innerText()).match(/Not applicable/g)?.length, 2)
        assert.equal((await entries.nth(1).innerText()).match(/Not encoded/g)?.length, 2)
        assert.match(await entries.nth(1).innerText(), /Valid format/)
        assert.match(await entries.nth(2).innerText(), /Duplicate of line 1/)
        assert.match(await entries.nth(4).innerText(), /Insert an ASCII hyphen/)
        assert.match(await entries.nth(8).innerText(), /Invalid under supported rules/)
        assert.match(await entries.nth(9).innerText(), /Needs review/)
        const zeroSerial = await entries.nth(9).locator('.anatomy').ariaSnapshot()
        assert.match(zeroSerial, /Serial.*Needs review/i)
        assert.doesNotMatch(zeroSerial, /error/i)
        assert.doesNotMatch(await entries.nth(1).locator('.anatomy').ariaSnapshot(), /needs review|error/i)
        assert.match(await entries.last().innerText(), /Invalid format/)
        assert.equal(await entries.last().locator('.warning').count(), 0)
        assert.match(await entries.last().innerText(), /position 4.*position 3/)
        assert.doesNotMatch(await entries.last().innerText(), /Serial/)
        await layout()
        await shot('results-' + width)
        await page.keyboard.press('Tab')
        assert(await visibleFocus(filters.first()))
        await page.keyboard.press('Tab')
        await page.keyboard.press('Space')
        assert.equal(await entries.count(), 8)
        for (const [i, lines] of [[1, [1,3,4,5,7,8,9,11]], [2, [6,10,12]], [3, [7,8,11]], [4, [4]], [0, [1,3,4,5,6,7,8,9,10,11,12]]]) {
          await filters.nth(i).click()
          assert.equal(await filters.nth(i).getAttribute('aria-pressed'), 'true')
          assert.deepEqual(await counts(), ['11','8','3','3','1'])
          const displayed = await page.locator('tbody th, .card-title h3').allInnerTexts()
          assert.deepEqual(displayed.map(v => Number(v.replace('Line ', ''))), lines)
        }
        await input.fill('x'.repeat(100000) + '\n<script>window.testInjected=true</script>')
        assert.equal(await entries.count(), 0)
        await check.click()
        assert.equal(await entries.count(), 2)
        assert.equal((await page.locator('.identifier').first().innerText()).length, 80)
        assert.match(await entries.first().innerText(), /100000/)
        assert.equal((await input.inputValue()).split('\n')[0].length, 100000)
        assert(await input.isEditable())
        assert.match(await entries.last().innerText(), /<script>/)
        assert.equal(await page.evaluate(() => window.testInjected), undefined)
        await layout()
        await clear.click()
        console.log(width + 'px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed')
      }
    
      await input.fill('U62011ZZ2099FLC000000\n\nX17A10MH1973PLC01978B\n  abc-12o4\t\nU22211PN1872PTC000006')
      await check.click()
      assert.deepEqual(await counts(), ['4','1','3','1','0'])
      assert.equal(await entries.first().locator('.issues li').count(), 4)
      assert.equal(await entries.first().locator('.badges span').count(), 2)
      assert.equal(await entries.nth(1).locator('.issues li').count(), 3)
      assert.equal(await entries.nth(2).locator('.identifier').textContent(), '  abc-12o4\t')
      assert.match(await entries.last().innerText(), /Pune jurisdiction/)
      await filters.nth(3).click()
      assert.equal(await entries.count(), 1)
      assert.match(await entries.first().innerText(), /Invalid under supported rules/)
      await input.fill('AAA-1234')
      await check.click()
      await filters.nth(2).click()
      assert.equal(await entries.count(), 0)
      await page.getByRole('button', { name: 'Show all results' }).click()
      assert.equal(await entries.count(), 1)
      console.log('Overlapping warnings, ordered issues, raw text, historical notes and empty filter passed')
    
      // Exercise the independent release fixtures on both result layouts.
      const submitLines = async (lines, expected, duplicates = 0) => {
        await input.fill(lines.join('\n'))
    ✓ • 287ms

## Activity

    $ Set-Location filesure-cin-checker; Get-Content -Encoding utf8 src/styles.css | Select-Object -Skip 310 -First 172; Get-Content -Encoding utf8 src/styles.css | Select-Object -Skip 700 -First 78; rg -n 'Invalid under|ASCII hyphen|Unsupported|unexpected|UNKNOWN_FORMAT|Expected |whitespace|[Pp]osition|\.sample|\.primary|\.filters|AAA-1234|nth\(' tests/scan.mjs tests/batch.test.ts tests/cin.test.ts tests/browser.mjs | Select-Object -Last 94; Get-Content -Encoding utf8 src/domain/validateIdentifier.ts | Select-Object -Skip 65 -First 98
      align-items: flex-start;
      justify-content: space-between;
      gap: 16px;
      margin-bottom: 12px;
    }
    label { display: block; font-size: 15px; }
    #hint { margin-top: 2px; font-size: 13px; color: var(--muted); }
    
    textarea {
      display: block;
      width: 100%;
      min-height: 148px;
      padding: 12px 14px;
      border: 1px solid var(--input-border);
      border-radius: var(--r-field);
      font: 400 14px/1.6 var(--mono);
      color: var(--ink);
      background: var(--paper);
      resize: vertical;
    }
    textarea::placeholder { font-family: Geist, system-ui, sans-serif; color: var(--muted); }
    textarea:focus-visible {
      outline: 2px solid var(--action);
      outline-offset: 0;
      border-color: var(--action);
      box-shadow: var(--ring);
    }
    
    #input-error {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 10px;
      padding: 9px 12px;
      border-radius: var(--r-control);
      background: var(--error-bg);
      border: 1px solid var(--error-line);
      color: var(--error);
      font-weight: 500;
    }
    
    .actions {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-top: 14px;
    }
    output {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      margin-right: auto;
      font-size: 13px;
      color: var(--muted);
    }
    
    button {
      font: inherit;
      cursor: pointer;
    }
    .sample, .clear {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 8px 13px;
      border: 1px solid var(--border);
      border-radius: var(--r-control);
      background: var(--paper);
      color: var(--body);
      font-weight: 500;
    }
    .sample:hover, .clear:hover { background: var(--surface-2); color: var(--ink); }
    .sample { background: var(--surface-2); }
    
    .primary {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 22px;
      border: 0;
      border-radius: var(--r-control);
      background: var(--action);
      color: #fff;
      font-weight: 600;
    }
    .primary:hover { background: var(--action-deep); }
    
    .examples {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 16px;
      font-size: 13px;
      color: var(--muted);
    }
    .example {
      padding: 5px 10px;
      border: 1px solid var(--border);
      border-radius: var(--r-pill);
      background: var(--paper);
      color: var(--ink);
    }
    .example:hover { border-color: var(--lavender-400); background: var(--lavender-hover); }
    .example code { font-size: 12px; }
    
    .privacy {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 12px;
      font-size: 13px;
      color: var(--muted);
    }
    .privacy svg { color: var(--brand); }
    
    /* ------------------------------------------------------------- preview card */
    
    .preview {
      padding: 20px;
      background: var(--paper);
      border: 1px solid var(--border);
      border-radius: var(--r-card);
      box-shadow: var(--shadow-card);
    }
    .preview-id { margin-top: 14px; }
    .preview-id code {
      font-size: 15px;
      font-weight: 500;
      color: var(--ink);
      word-break: break-all;
    }
    .preview .anatomy { margin-top: 12px; }
    .preview-fields {
      margin-top: 16px;
      border-top: 1px solid var(--border);
    }
    .preview-fields > div {
      display: flex;
      justify-content: space-between;
      gap: 16px;
      padding: 7px 0;
      border-bottom: 1px solid var(--border);
    }
    .preview-fields dt { font-size: 13px; font-weight: 400; color: var(--muted); }
    .preview-fields dd { font-size: 13px; font-weight: 500; color: var(--ink); text-align: right; }
    .preview-foot {
      margin-top: 14px;
      font-size: 12px;
      line-height: 1.5;
      color: var(--muted);
    }
    
    /* ------------------------------------------------------------------ stats */
    
    .stats {
      display: flex;
      flex-wrap: wrap;
      gap: 40px;
      margin-top: 48px;
      padding-top: 28px;
      border-top: 1px solid var(--border);
    }
    .stats li { display: flex; flex-direction: column; gap: 3px; }
    .stats strong { font-size: 24px; letter-spacing: -0.4px; }
    .stats span { font-size: 12px; color: var(--muted); }
    
    /* ---------------------------------------------------------------- anatomy */
    
    .anatomy {
      display: flex;
      flex-wrap: wrap;
    .card-title h3 { font-size: 13px; font-weight: 600; color: var(--muted); }
    .result-card .identifier { margin-bottom: 2px; }
    .result-card small { display: block; font-size: 11px; color: var(--muted); }
    .results .field-source { color: var(--body); font-size: 12px; font-weight: 500; }
    .result-card dl {
      margin-top: 12px;
      border-top: 1px solid var(--border);
    }
    .result-card dl > div {
      display: flex;
      justify-content: space-between;
      gap: 16px;
      padding: 7px 0;
      border-bottom: 1px solid var(--border);
    }
    .result-card dt { font-size: 12px; font-weight: 400; color: var(--muted); }
    .result-card dd { margin: 0; font-size: 13px; color: var(--ink); text-align: right; }
    .result-card dd small { font-size: 11px; }
    .result-card .anatomy { margin-top: 12px; }
    .result-card .issues { margin-top: 12px; }
    
    .no-matches {
      padding: 32px 20px;
      text-align: center;
      background: var(--surface-2);
      border: 1px dashed var(--border);
      border-radius: var(--r-card);
    }
    .no-matches p { color: var(--muted); }
    .no-matches button {
      margin-top: 12px;
      padding: 8px 16px;
      border: 1px solid var(--border);
      border-radius: var(--r-control);
      background: var(--paper);
      color: var(--action);
      font-weight: 600;
    }
    
    .pagination {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 20px;
    }
    .pagination button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 40px;
      min-height: 40px;
      padding: 0 14px;
      border: 1px solid var(--border);
      border-radius: var(--r-control);
      background: var(--paper);
      color: var(--body);
      font-weight: 500;
    }
    .pagination button:hover:not(:disabled) { background: var(--surface-2); }
    .pagination button:disabled { color: var(--hint); cursor: not-allowed; }
    .pagination span { margin: 0 6px; font-size: 13px; color: var(--muted); }
    
    /* ------------------------------------------------------------------ bands */
    
    .band { padding: 64px 0; border-top: 1px solid var(--border); }
    #what-you-get, #questions { background: var(--surface-1); }
    .band h2 {
      margin-top: 10px;
      font-size: 32px;
      line-height: 1.15;
      letter-spacing: -0.6px;
    }
    .band .lede { margin-top: 14px; }
    
    .cards-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 20px;
    tests/batch.test.ts:17:  ['\ufeffAAA-1234', 1, 'byte order mark (BOM)', 'U+FEFF'],
    tests/batch.test.ts:24:] as const)('names the unexpected character in %s without repairing it', (input, position, name, point) => {
    tests/batch.test.ts:26:  expect(row).toMatchObject({ original: input, normalized: input, issues: [{ category: 'structural', position }] })
    tests/batch.test.ts:30:  expect(message.toLowerCase()).toContain('position ' + position)
    tests/batch.test.ts:31:  if (position === 4) expect(message).toContain('ASCII hyphen (-)')
    tests/batch.test.ts:32:  if (position === 8) expect(message).toContain('0–9')
    tests/batch.test.ts:42:  expect(row.issues).toMatchObject([{category:'warning', code:'YEAR_EARLY', position:9}])
    tests/batch.test.ts:47:it.each(['AAA-1234','AAA-0001','AAA-2020','ZZZ-9999','lll-1234'])(
    tests/batch.test.ts:67:] as const)('diagnoses %s', (value, code, position) => {
    tests/batch.test.ts:70:  expect(row.issues[0]).toMatchObject({category: 'structural', code, position})
    tests/batch.test.ts:75:  expect(row.issues.map(i => i.position)).toEqual([3,7])
    tests/batch.test.ts:79:  ['AAA-123','LLPIN_LENGTH'], ['AAA-12345','LLPIN_LENGTH'],
    tests/batch.test.ts:82:  ['AAA-1234,BBB-1234','ONE_PER_LINE'],
    tests/batch.test.ts:90:    expect(check(value)).toMatchObject({kind: 'UNKNOWN', issues: [{code:'UNKNOWN_FORMAT'}]})
    tests/batch.test.ts:94:  ['AAA-12\u200B34','U+200B'], ['\u00a0AAA-1234','U+00A0'],
    tests/batch.test.ts:96:  ['AAA-1234\uFEFF','U+FEFF'], ['AAA–1234','U+2013'],
    tests/batch.test.ts:97:])('explains retained whitespace or Unicode in %s', (value, point) => {
    tests/batch.test.ts:146:  expect(row.issues).toMatchObject([{field: 'industry', position: 4}])
    tests/batch.test.ts:156:  expect(row.issues).toMatchObject([{code:'CIN_ALIGNMENT',position:7}])
    tests/batch.test.ts:166:  expect(row.issues[0]?.message).toMatch(/ASCII hyphen.*position 4/)
    tests/batch.test.ts:167:  expect(row.issues[0]?.message).toContain('position ' + actual)
    tests/batch.test.ts:173:  'AAA-1234BBB-5678',
    tests/batch.test.ts:175:  'L17110MH1973PLC019786AAA-1234',
    tests/batch.test.ts:176:  'AAA-1234L17110MH1973PLC019786',
    tests/batch.test.ts:178:  'AAA-1234 \t U62011KA2020PTC123456',
    tests/batch.test.ts:179:  'AAA-1234\u00a0BBB-5678',
    tests/batch.test.ts:180:  'AAA-1234;BBB-5678CCC-9999',
    tests/batch.test.ts:181:  'AAA-1234' + ' '.repeat(90) + 'BBB-5678',
    tests/batch.test.ts:195:  'AAA-1234,B', 'AAA-1234 random long text', 'L17110MH1973PLC019786,AAA-123',
    tests/batch.test.ts:196:  'AAA-1234BBB-56789', 'X'.repeat(200), 'AAA-1234'.repeat(10) + 'junk',
    tests/batch.test.ts:211:  expect(row.issues).toMatchObject([{code:'CIN_ALIGNMENT',category:'structural',position:12}])
    tests/batch.test.ts:213:  expect(row.issues[0]?.message).toMatch(/whitespace/i)
    tests/batch.test.ts:219:  const result = batch('AB-10000\r\n\nAAA-0000\rU6201KA2020 PTC123456\nAAA-1234BBB-5678\nAB-10000\nX17A10MH1973PLC01978B\nAAA-1234')
    tests/batch.test.ts:222:  expect(result.rows[5]?.issues.map(i => i.position)).toEqual([1,4,21])
    tests/browser.mjs:47:  const filters = page.locator('.filters button')
    tests/browser.mjs:48:  const counts = () => page.locator('.filters strong').allTextContents()
    tests/browser.mjs:111:    assert.deepEqual(await page.locator('.example').allTextContents(), ['CIN L17110MH1973PLC019786', 'LLPIN AAA-1234'])
    tests/browser.mjs:130:      assert.match(await entries.nth(i).locator('.field-source').innerText(), /fields from input only.*Unverified/)
    tests/browser.mjs:134:    assert.match(await entries.nth(3).innerText(), /Ladakh/)
    tests/browser.mjs:135:    assert.equal((await entries.nth(1).innerText()).match(/Not applicable/g)?.length, 2)
    tests/browser.mjs:136:    assert.equal((await entries.nth(1).innerText()).match(/Not encoded/g)?.length, 2)
    tests/browser.mjs:137:    assert.match(await entries.nth(1).innerText(), /Valid format/)
    tests/browser.mjs:138:    assert.match(await entries.nth(2).innerText(), /Duplicate of line 1/)
    tests/browser.mjs:139:    assert.match(await entries.nth(4).innerText(), /Insert an ASCII hyphen/)
    tests/browser.mjs:140:    assert.match(await entries.nth(8).innerText(), /Invalid under supported rules/)
    tests/browser.mjs:141:    assert.match(await entries.nth(9).innerText(), /Needs review/)
    tests/browser.mjs:142:    const zeroSerial = await entries.nth(9).locator('.anatomy').ariaSnapshot()
    tests/browser.mjs:145:    assert.doesNotMatch(await entries.nth(1).locator('.anatomy').ariaSnapshot(), /needs review|error/i)
    tests/browser.mjs:148:    assert.match(await entries.last().innerText(), /position 4.*position 3/)
    tests/browser.mjs:158:      await filters.nth(i).click()
    tests/browser.mjs:159:      assert.equal(await filters.nth(i).getAttribute('aria-pressed'), 'true')
    tests/browser.mjs:184:  assert.equal(await entries.nth(1).locator('.issues li').count(), 3)
    tests/browser.mjs:185:  assert.equal(await entries.nth(2).locator('.identifier').textContent(), '  abc-12o4\t')
    tests/browser.mjs:187:  await filters.nth(3).click()
    tests/browser.mjs:189:  assert.match(await entries.first().innerText(), /Invalid under supported rules/)
    tests/browser.mjs:190:  await input.fill('AAA-1234')
    tests/browser.mjs:192:  await filters.nth(2).click()
    tests/browser.mjs:208:  const messages = index => entries.nth(index).locator('.issues li').allTextContents()
    tests/browser.mjs:211:    await input.fill('AAA-1234\u00a0')
    tests/browser.mjs:212:    await page.getByRole('button', { name: 'LLPIN AAA-1234' }).click()
    tests/browser.mjs:213:    assert.equal(await input.inputValue(), 'AAA-1234\u00a0\nAAA-1234')
    tests/browser.mjs:216:    assert.match((await messages(0))[0], /non-breaking space \(U\+00A0\) at position 9/)
    tests/browser.mjs:220:    assert.match((await messages(3))[0], /ASCII hyphen.*en dash/)
    tests/browser.mjs:235:    assert.match(await entries.nth(1).innerText(), /Serial 2020/)
    tests/browser.mjs:236:    assert.equal((await entries.nth(1).innerText()).match(/Not encoded/g)?.length, 2)
    tests/browser.mjs:242:      'AAA-1234BBB-5678', 'U6201KA2020 PTC123456'], [5,0,5,1])
    tests/browser.mjs:243:    const mixed = await entries.nth(2).locator('.anatomy').ariaSnapshot()
    tests/browser.mjs:248:    assert.match(await entries.nth(1).locator('.anatomy').ariaSnapshot(), /Industry.*Error/i)
    tests/browser.mjs:250:    for (const label of ['Company','Unlisted','Industry 12345','Registration 123456','Invalid under supported rules','Unavailable']) {
    tests/browser.mjs:255:    assert.match((await messages(0)).join(' '), /ZZ at position 7.*9999 exceeds.*XYZ at position 13/)
    tests/browser.mjs:256:    assert.deepEqual((await messages(1)).map(s => Number(/Position (\d+)/.exec(s)[1])), [1,4,21])
    tests/browser.mjs:257:    assert.match(await entries.nth(1).innerText(), /Maharashtra\s+(Year\s+)?1973/)
    tests/browser.mjs:263:    assert.match((await messages(4))[0], /whitespace U\+0020 at position 12.*alignment/)
    tests/browser.mjs:264:    assert.equal((await entries.nth(4).innerText()).match(/Unavailable/g)?.length, 4)
    tests/browser.mjs:266:    await filters.nth(1).click()
    tests/browser.mjs:278:    for (const [i,state] of states.entries()) assert((await entries.nth(i).innerText()).includes(state))
    tests/browser.mjs:279:    assert.match(await entries.nth(5).innerText(), /Historical Dadra and Nagar Haveli/)
    tests/browser.mjs:281:    assert.match(await entries.nth(7).innerText(), /Registration 000002/)
    tests/browser.mjs:287:    assert.match((await messages(0)).join(' '), /Position 3.*U\+1F600.*Position 7/)
    tests/browser.mjs:292:    await submitLines(['AAA-1234\u200b','AAA-1234\u00a0','AAA-1234\ufeff'], [3,0,3,0])
    tests/browser.mjs:334:    await filters.nth(3).click()
    tests/browser.mjs:350:  await input.fill(Array(50).fill('AAA-1234').join('\n'))
    tests/browser.mjs:354:  await input.fill(Array(51).fill('AAA-1234').join('\n'))
    tests/browser.mjs:368:  await filters.nth(1).click()
    tests/browser.mjs:384:  await filters.nth(1).click()
    tests/browser.mjs:392:  await input.fill('AAA-1234')
    tests/browser.mjs:441:            document.querySelector('.filters strong')?.textContent === '10,000' &&
    tests/browser.mjs:442:            onScreen(document.querySelector('.filters')) && onScreen(document.querySelector('tbody'))
    tests/cin.test.ts:85:  expect(row.issues.map(i => [i.category, i.position])).toEqual([['domain',7],['domain',13]])
    tests/cin.test.ts:101:  expect(row.issues.map(i => [i.code, i.position])).toEqual([
    tests/cin.test.ts:108:  expect(row.issues.map(i => i.position)).toEqual([8,15])
    tests/cin.test.ts:116:  expect(row.issues).toMatchObject([{code:'JURISDICTION_UNKNOWN',category:'domain',position:7}])
    tests/cin.test.ts:132:    expect(row.issues).toMatchObject([{code:'JURISDICTION_AMBIGUOUS',category:'warning',position:7}])
    tests/cin.test.ts:143:  expect(row.issues).toMatchObject([{code:'LISTING_INVALID',position:1}])
        message: string, position?: number) => {
        issues.push({ category, code, field, position, message })
      }
    
      if (length >= 16 && multipleIdentifiers.test(fullText ?? text)) {
        issue('structural', 'ONE_PER_LINE', 'identifier', 'Enter one identifier per line.')
        return {kind: 'UNKNOWN', fields, issues}
      }
      const kind = classify(chars)
      const result = {kind, fields, issues}
      const expected = kind === 'CIN' ? 21 : 8
      if (kind === 'LLPIN') {
        fields.listing = fields.companyType = 'Not applicable'
        fields.state = fields.year = 'Not encoded'
      }
    
      // Do not parse positional fields when a delimiter or a length error shifts them.
      if (kind === 'LLPIN' && /^[A-Z]{3}[0-9]{4}$/.test(text)) {
        issue('structural', 'LLPIN_MISSING_HYPHEN', 'separator',
          'Insert an ASCII hyphen (-) at position 4, after the three letters.', 4)
        return result
      }
      if (kind === 'LLPIN' && displacedHyphen(text)) {
        const actual = chars.findIndex((c, index) => c === '-' && index !== 3) + 1
        issue('structural', 'LLPIN_SEPARATOR', 'separator',
          'Use exactly one ASCII hyphen (-) at position 4. Found a misplaced hyphen at position ' +
          actual + '. ' + receivedLength(length), actual)
        return result
      }
      if (kind === 'UNKNOWN' || length !== expected) {
        const bad = chars.findIndex(c => !/^[!-~]$/.test(c))
        const unexpected = chars[bad]
        const extra = unexpected ? ' Unexpected ' + observed(unexpected) + ' at position ' + (bad + 1) + '.' : ''
        const hint = unexpected && /[\u00A0\u202F\u200B\uFEFF]/.test(unexpected)
          ? ' Remove the hidden character and check again.' : ''
        const format = kind === 'UNKNOWN' ? 'a 21-character CIN or an LLPIN such as AAA-1234'
          : (kind === 'LLPIN' ? 'an 8-character LLPIN' : 'a 21-character CIN')
        issue('structural', kind === 'UNKNOWN' ? 'UNKNOWN_FORMAT' : kind + '_LENGTH', 'identifier',
          'Expected ' + format + '. ' + receivedLength(length) + extra + hint, bad < 0 ? undefined : bad + 1)
        return result
      }
    
      // A separator outside a shortened numeric field can leave the total at 21.
      // Use the surrounding shape only for diagnosis, never for decoding.
      if (kind === 'CIN') {
        const gap = chars.findIndex(c => !/[A-Z0-9]/.test(c))
        if (gap >= 0) {
          const surrounding = chars.slice(0, gap).join('') + chars.slice(gap + 1).join('')
          const shortRegistration = gap < 15 && /^[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{5}$/.test(surrounding)
          const shortIndustry = gap >= 6 && /^[LU]\d{4}[A-Z]{2}\d{4}[A-Z]{3}\d{6}$/.test(surrounding)
          if (shortRegistration || shortIndustry) {
            const field = shortIndustry ? 'five-digit industry code' : 'six-digit registration number'
            const separator = chars[gap]!
            const description = /\s/.test(separator) ? 'whitespace ' + observed(separator) : observed(separator)
            issue('structural', 'CIN_ALIGNMENT', 'identifier',
              'Unexpected ' + description + ' at position ' + (gap + 1) +
              '. Check the field alignment and ' + field + '.', gap + 1)
            return result
          }
        }
      }
    
      // 1-based inclusive positions, traversed in the same order as the identifier.
      function segment(start: number, end: number, pattern: RegExp, field: Issue['field'],
        code: string, expectedChar: string) {
        const value = chars.slice(start - 1, end)
        let ok = true
        value.forEach((char, offset) => {
          if (pattern.test(char)) return
          ok = false
          const position = start + offset
          issue('structural', code, field, 'Position ' + position + ' (' + field +
            ') expected ' + expectedChar + ', received ' + observed(char) + '.', position)
        })
        return ok ? value.join('') : undefined
      }
    
      const letter = /[A-Z]/
      const digit = /[0-9]/
      if (kind === 'LLPIN') {
        segment(1, 3, letter, 'prefix', 'LLPIN_PREFIX', 'A–Z')
        segment(4, 4, /-/, 'separator', 'LLPIN_SEPARATOR', 'an ASCII hyphen (-)')
        fields.serial = segment(5, 8, digit, 'serial', 'LLPIN_SERIAL', '0–9')
        if (fields.serial === '0000') {
          issue('warning', 'LLPIN_SERIAL_ZERO', 'serial', 'Verify the all-zero LLPIN serial with MCA.', 5)
        }
        return result
      }
    
      function lookup(field: 'state' | 'companyType', code: string, position: number,
        dictionary: Readonly<Partial<Record<string, string>>>) {
        const value = dictionary[code]
        if (value) return value
        const state = field === 'state'
        issue('domain', state ? 'JURISDICTION_UNKNOWN' : 'TYPE_UNKNOWN', field,
          'Unsupported ' + (state ? 'jurisdiction' : 'company type') + ' code ' + code +
          ' at position ' + position + '. Invalid under supported rules. Historical coverage may be incomplete. Verify with MCA.', position)
        return 'Unresolved'
    ✓ • 257ms

## Reasoning

**Defining sample-state flow**

## Activity

    $ Set-Location filesure-cin-checker; Get-Content tests/scan.mjs | Select-Object -Skip 44 -First 53; rg -n 'Invalid under|ASCII hyphen|Unsupported|Expected |position|registration' tests/spreadsheet.test.ts tests/cin.test.ts src/Content.tsx; Get-Content src/styles.css | Select-Object -Skip 220 -First 91; Get-Content -Encoding utf8 src/SpreadsheetActions.tsx; git branch -vv
    const b=await chromium.launch({channel:'chrome'})
    try{
     const p=await b.newPage()
     await p.goto(server.resolvedUrls.local[0],{waitUntil:'networkidle'})
     await p.addScriptTag({path:'test-results/qa-tools/node_modules/axe-core/axe.min.js'})
     async function scan(state) {
       const result=await p.evaluate(async()=>{
         const r=await axe.run()
         return {axe:axe.version,pass:r.passes.length,review:r.incomplete.map(t=>t.id),violations:r.violations.map(x=>[x.id,x.nodes.length,x.nodes[0].target,x.nodes[0].failureSummary])}
       })
       console.log(state,JSON.stringify(result))
     }
     for (const width of [1440,360]){
       await p.setViewportSize({width,height:900})
       await p.click('.clear')
       await scan(width+' empty')
       await p.click('.primary')
       await scan(width+' error')
       await p.click('.sample')
       await p.click('.primary')
       await scan(width+' sample')
       await contrast(p)
       console.log('min control height',await p.evaluate(()=>Math.min(...[...document.querySelectorAll('button')].map(b=>b.getBoundingClientRect().height))))
       if(width===1440){
         console.log('rendered fg/bg',await p.evaluate(()=>['.primary','h1 span','.success','.error','.warning','#hint','textarea','.filters [aria-pressed=true]'].map(s=>{
           const el=document.querySelector(s);const style=getComputedStyle(el)
           return [s,style.fontSize,style.color,style.backgroundColor]
         })))
         const session=await p.context().newCDPSession(p)
         const {nodes}=await session.send('Accessibility.getFullAXTree')
         console.log('AX',nodes.filter(n=>n.name?.value==='Results'||n.name?.value==='Enter identifiers'||n.role.value==='table'||n.role.value==='status').map(n=>[n.role.value,n.name.value,n.description?.value,n.properties?.find(v=>v.name==='live')?.value.value]))
       }
       await p.fill('textarea','AAA-0000')
       await p.click('.primary')
       await p.click('.filters button:nth-child(3)')
       await scan(width+' no matches')
     }
     for(const width of [390,768,1024]) {
       await p.setViewportSize({width,height:900})
       await p.click('.sample')
       await p.click('.primary')
       console.log('contrast',width)
       await contrast(p)
     }
    }finally{await b.close();await server.close()}
    tests/spreadsheet.test.ts:47:  expect(csv).toContain('"Invalid under supported rules","Yes"')
    tests/spreadsheet.test.ts:48:  expect(csv).toMatch(/Error · Unsupported.*Error · Year.*Warning · Published.*Warning · Verify/)
    src/Content.tsx:15:  const { listing, state, year, companyType, industry, registration } = row.fields
    src/Content.tsx:30:      <div><dt>Registration</dt><dd><code>{registration}</code></dd></div>
    src/Content.tsx:48:    body: 'Listing flag, industry code, state or territory, year of incorporation, company type and registration number — read out of the identifier and labelled, for CINs and LLPINs alike.',
    src/Content.tsx:52:    body: 'Not just “invalid”. The exact position, what was expected there and what was found instead — including invisible characters that survive a copy and paste.',
    src/Content.tsx:151:    q: 'What is the difference between “Invalid format” and “Invalid under supported rules”?',
    src/Content.tsx:153:      <strong> Invalid under supported rules</strong> means the structure fits but a code is unsupported
    src/Content.tsx:176:      <p>The error message names the exact character and position, for example
    src/Content.tsx:187:        Export CSV saves all matching results across pages. Import registration numbers and serials
    src/Content.tsx:223:        <div><dt>Positions 2–6 — Industry</dt><dd>Five digits for the economic activity at registration.</dd></div>
    src/Content.tsx:227:        <div><dt>Positions 16–21 — Number</dt><dd>Six-digit registration number. Leading zeros are significant.</dd></div>
    src/Content.tsx:234:      <p>Issued to LLPs. Three letters, an ASCII hyphen, four digits. Example: <code>AAA-1234</code>.</p>
    src/Content.tsx:237:        <div><dt>Position 4 — Separator</dt><dd>A plain ASCII hyphen. An en dash or minus sign is rejected.</dd></div>
    tests/cin.test.ts:13:      year: '1973', companyType: 'Public limited company', registration: '019786',
    tests/cin.test.ts:85:  expect(row.issues.map(i => [i.category, i.position])).toEqual([['domain',7],['domain',13]])
    tests/cin.test.ts:96:it('warns without rejecting all-zero registration', () => {
    tests/cin.test.ts:101:  expect(row.issues.map(i => [i.code, i.position])).toEqual([
    tests/cin.test.ts:108:  expect(row.issues.map(i => i.position)).toEqual([8,15])
    tests/cin.test.ts:116:  expect(row.issues).toMatchObject([{code:'JURISDICTION_UNKNOWN',category:'domain',position:7}])
    tests/cin.test.ts:132:    expect(row.issues).toMatchObject([{code:'JURISDICTION_AMBIGUOUS',category:'warning',position:7}])
    tests/cin.test.ts:143:  expect(row.issues).toMatchObject([{code:'LISTING_INVALID',position:1}])
    tests/cin.test.ts:145:it('keeps zeros in an observed industry and registration', () => {
    tests/cin.test.ts:147:    .toMatchObject({industry:'00000',registration:'001406'})
      align-items: center;
      gap: 6px;
      padding: 8px 14px;
      border-radius: var(--r-button);
      background: var(--action);
      color: #fff;
      font-weight: 600;
      text-decoration: none;
      white-space: nowrap;
    }
    .header-cta:hover { background: var(--action-deep); }
    .cta-word::after { content: '\00a0'; }
    
    /* ------------------------------------------------------------------- hero */
    
    .intro {
      position: relative;
      padding: 56px 0 48px;
      background:
        radial-gradient(900px 420px at 18% -10%, #f7effa 0%, #fff0 70%),
        radial-gradient(760px 380px at 88% -4%, #fdf3ea 0%, #fff0 72%),
        var(--paper);
    }
    .intro::before {
      content: '';
      position: absolute;
      inset: 0;
      pointer-events: none;
      /* faint plus-marks, matching the reference hero texture */
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Cpath d='M20 16.5v7M16.5 20h7' stroke='%23192839' stroke-opacity='0.085' stroke-width='1' stroke-linecap='round'/%3E%3C/svg%3E");
      background-size: 40px 40px;
      -webkit-mask-image: linear-gradient(to bottom, #000 0%, #0000 88%);
      mask-image: linear-gradient(to bottom, #000 0%, #0000 88%);
    }
    .intro > * { position: relative; }
    
    .hero {
      display: grid;
      grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
      gap: 48px;
      align-items: start;
    }
    .hero-copy > header { margin-bottom: 24px; }
    
    .eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 5px 12px;
      margin-bottom: 16px;
      border-radius: var(--r-pill);
      background: var(--rust-tint);
      border: 1px solid var(--rust-300);
      color: var(--rust-600);
      font-size: 12px;
      font-weight: 500;
    }
    .eyebrow .dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--rust-dot);
    }
    
    h1 {
      font-size: 36px;
      line-height: 1.1;
      letter-spacing: -1.2px;
      font-weight: 600;
    }
    h1 span { color: var(--brand); }
    .lede {
      margin-top: 14px;
      max-width: 54ch;
      font-size: 16px;
      line-height: 1.55;
      color: var(--body);
    }
    
    /* ------------------------------------------------------------------- form */
    
    form {
      padding: 20px;
      background: var(--paper);
      border: 1px solid var(--border);
      border-radius: var(--r-card);
      box-shadow: var(--shadow-card);
    }
    .form-heading {
      display: flex;
      align-items: flex-start;
    import { useState } from 'react'
    import type { Batch } from './domain/processBatch'
    import { cleanedColumn, resultsCsv } from './domain/spreadsheet'
    import { Icon } from './Icon'
    
    type Props = { batch: Batch, matches: Batch['rows'], filterLabel: string }
    
    export function SpreadsheetActions({ batch, matches, filterLabel }: Props) {
      const [notice, setNotice] = useState('')
      const [manualCopy, setManualCopy] = useState('')
      const count = matches.length.toLocaleString('en-IN')
    
      function download() {
        setManualCopy('')
        try {
          const blob = new Blob(['\uFEFF', resultsCsv(matches)], { type: 'text/csv;charset=utf-8' })
          const link = document.createElement('a')
          link.href = URL.createObjectURL(blob)
          link.download = 'cin-checker-' + filterLabel.toLowerCase().replaceAll(' ', '-') + '.csv'
          // Allow the browser to start the download before releasing the local file.
          window.setTimeout(() => URL.revokeObjectURL(link.href), 1000)
          link.click()
          setNotice('CSV prepared for ' + count + (matches.length === 1 ? ' result.' : ' results.'))
        } catch {
          setNotice('Could not prepare the CSV. Try a smaller batch.')
        }
      }
    
      async function copy() {
        const column = cleanedColumn(batch)
        try {
          await navigator.clipboard.writeText(column)
          setManualCopy('')
          setNotice('Copied the full column, including blank lines and repeats.')
        } catch {
          setManualCopy(column)
          setNotice('Clipboard access is unavailable. Select the column below and copy it manually.')
        }
      }
    
      return <div className="spreadsheet">
        <div className="spreadsheet-actions">
          <button type="button" onClick={copy} aria-describedby="copy-scope">
            <Icon name="copy" size={16} /> Copy cleaned column
          </button>
          <button type="button" onClick={download} disabled={!matches.length} aria-describedby="csv-scope">
            <Icon name="download" size={16} /> Export CSV ({count})
          </button>
        </div>
        <p><span id="copy-scope">Copy keeps all lines, including blanks.</span>{' '}
          <span id="csv-scope">CSV includes all pages of the selected filter.</span></p>
        <p role="status">{notice}</p>
        {manualCopy && <textarea readOnly aria-label="Cleaned column" spellCheck={false}
          value={manualCopy} onFocus={event => event.currentTarget.select()} />}
      </div>
    }
    * main f57c1d1 [origin/main] Features
    ✓ • 255ms

## Assistant

I’m making Try sample run immediately and keeping a way back to any list you’ve already entered. Each result will also have an Edit action that rechecks the batch after you save, so you can fix line 53 without searching for it in the input.

## Activity

    file changes: Completed · 1 changes
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\src\App.tsx
    @@ -1,3 +1,3 @@
     import { useRef, useState, type ClipboardEvent, type FormEvent } from 'react'
    -import { processBatch } from './domain/processBatch'
    +import { processBatch, type Batch } from './domain/processBatch'
     import { kolkataYear } from './utils/date'
    @@ -26,8 +26,7 @@
     
    -// Facts about this tool's own reference data, not registry statistics.
    -const stats = [
    -  ['21 + 8', 'Characters in a CIN and an LLPIN'],
    -  ['43', 'Jurisdiction codes, historical included'],
    -  ['12', 'Company type codes decoded'],
    -]
    +const benefits = [
    +  ['list', 'Check a whole column', 'Keep line numbers and spot duplicates.'],
    +  ['shield', 'Keep your data private', 'Checks run entirely in your browser.'],
    +  ['download', 'Work in your spreadsheet', 'Copy the column or export filtered results.'],
    +] as const
     
    @@ -41,3 +40,5 @@
       const [text, setText] = useState('')
    -  const [batch, setBatch] = useState<ReturnType<typeof processBatch> | null>(null)
    +  const [batch, setBatch] = useState<Batch | null>(null)
    +  const [saved, setSaved] = useState<{ text: string, batch: Batch | null } | null>(null)
    +  const [checkId, setCheckId] = useState(0)
       const [error, setError] = useState('')
    @@ -52,4 +53,4 @@
     
    -  function replaceInput(value: string) {
    -    edit(value)
    +  function clear() {
    +    edit('')
         input.current?.focus()
    @@ -59,2 +60,31 @@
     
    +  function trySample() {
    +    if (text && text !== sample) setSaved({ text, batch })
    +    setText(sample)
    +    check(sample)
    +  }
    +
    +  function restore() {
    +    if (!saved) return
    +    setText(saved.text)
    +    setBatch(saved.batch)
    +    setSaved(null)
    +    setError('')
    +    setCheckId(id => id + 1)
    +    if (!saved.batch) {
    +      input.current?.focus()
    +      input.current?.scrollIntoView({ block: 'center' })
    +    }
    +  }
    +
    +  function updateLine(line: number, value: string) {
    +    const lines = text.split('\n')
    +    lines[line - 1] = value
    +    const updated = lines.join('\n')
    +    const result = processBatch(updated, kolkataYear())
    +    setText(updated)
    +    setBatch(result)
    +    return result
    +  }
    +
       function appendExample(value: string) {
    @@ -80,6 +110,11 @@
         event.preventDefault()
    +    check(text)
    +  }
    +
    +  function check(value: string) {
         try {
    -      const result = processBatch(text, kolkataYear())
    +      const result = processBatch(value, kolkataYear())
           if (result.summary.total > 0) {
             setBatch(result)
    +        setCheckId(id => id + 1)
             setError('')
    @@ -108,5 +143,4 @@
                   <p className="lede">
    -                Paste a column of Indian company and LLP identifiers. Each one is checked
    -                character by character and read out field by field, with the exact position
    -                of anything that is wrong.
    +                Check one Indian company or LLP number, or paste a whole column.
    +                See what each part means and where to fix a typo.
                   </p>
    @@ -120,6 +154,7 @@
                     </div>
    -                <button type="button" className="sample" onClick={() => replaceInput(sample)}>
    -                  <Icon name="sample" /> Try sample
    +                <button type="button" className="sample" onClick={saved ? restore : trySample}>
    +                  <Icon name={saved ? 'list' : 'sample'} /> {saved ? 'Restore list' : 'Try sample'}
                     </button>
                   </div>
    +              {saved && <p className="sample-note">Your original list is kept in this tab. Restore list replaces these sample edits.</p>}
                   <textarea id="identifiers" ref={input} value={text} spellCheck={false} onPaste={pasteBatch}
    @@ -133,3 +168,3 @@
                     </output>
    -                <button type="button" className="clear" onClick={() => replaceInput('')}>
    +                <button type="button" className="clear" onClick={clear}>
                       <Icon name="clear" /> Clear
    @@ -156,12 +191,13 @@
     
    -        <div className="shell">
    +        {!batch && <div className="shell">
               <ul className="stats">
    -            {stats.map(([figure, label]) =>
    -              <li key={label}><strong>{figure}</strong><span>{label}</span></li>
    +            {benefits.map(([icon, label, detail]) =>
    +              <li key={label}><Icon name={icon} size={20} /><div><strong>{label}</strong><span>{detail}</span></div></li>
                 )}
               </ul>
    -        </div>
    +        </div>}
           </section>
     
    -      {batch && <Results batch={batch} />}
    +      {batch && <Results key={checkId} batch={batch} onUpdate={updateLine}
    +        onRestore={saved ? restore : undefined} sample={text === sample || !!saved} />}
     

## Activity

    $ Set-Location filesure-cin-checker; Get-Content -Encoding utf8 tests/cin.test.ts | Select-Object -Skip 72 -First 25; Get-Content -Encoding utf8 tests/batch.test.ts | Select-Object -Skip 12 -First 35; Get-Content -Encoding utf8 src/domain/validateIdentifier.ts | Select-Object -Last 42; Get-Content -Encoding utf8 src/domain/processBatch.ts | Select-Object -Last 20; Get-Content -Encoding utf8 src/main.tsx
        const row = check('U62011KA' + year + 'PTC123456')
        expect(row.issues.map(i => i.code)).toEqual([code])
        expect(statusOf(row).valid).toBe(false)
        expect(row.fields.year).toBeUndefined()
      })
    it('uses the Indian year boundary independently of device timezone', () => {
      expect(kolkataYear(new Date('2026-12-31T18:29:59Z'))).toBe(2026)
      expect(kolkataYear(new Date('2026-12-31T18:30:00Z'))).toBe(2027)
    })
    it('fails both unsupported codes and preserves intact fields', () => {
      const row = check('U62011ZZ2020XYZ123456')
      expect(row.fields).toMatchObject({state: 'Unresolved', companyType: 'Unresolved', year: '2020'})
      expect(row.issues.map(i => [i.category, i.position])).toEqual([['domain',7],['domain',13]])
      for (const issue of row.issues) expect(issue.message).toMatch(/historical.*incomplete/i)
      expect(statusOf(row)).toEqual({valid: false, needsReview: false})
    })
    it('keeps overlapping warnings and errors ordered', () => {
      const row = check('U62011ZZ2099FLC000000')
      expect(row.issues.map(i => i.code)).toEqual([
        'JURISDICTION_UNKNOWN','YEAR_FUTURE','TYPE_AMBIGUOUS','REGISTRATION_ZERO',
      ])
      expect(statusOf(row)).toEqual({valid: false, needsReview: true})
    })
    it('warns without rejecting all-zero registration', () => {
      expect(statusOf(check('U62011KA2020PTC000000'))).toEqual({valid: true, needsReview: true})
    
    it.each([
      ['\u00a0AAA-1234', 1, 'non-breaking space', 'U+00A0'],
      ['AAA-12\u200b34', 7, 'zero-width space', 'U+200B'],
      ['\ufeffAAA-1234', 1, 'byte order mark (BOM)', 'U+FEFF'],
      ['AAA-123４', 8, 'full-width digit', 'U+FF14'],
      ['AAA–1234', 4, 'en dash', 'U+2013'],
      ['AAA—1234', 4, 'em dash', 'U+2014'],
      ['AAA‑1234', 4, 'non-breaking hyphen', 'U+2011'],
      ['AAA−1234', 4, 'minus sign', 'U+2212'],
      ['AAA－1234', 4, 'full-width hyphen', 'U+FF0D'],
    ] as const)('names the unexpected character in %s without repairing it', (input, position, name, point) => {
      const row = check(input)
      expect(row).toMatchObject({ original: input, normalized: input, issues: [{ category: 'structural', position }] })
      const message = row.issues[0]!.message
      expect(message).toContain(name)
      expect(message).toContain(point)
      expect(message.toLowerCase()).toContain('position ' + position)
      if (position === 4) expect(message).toContain('ASCII hyphen (-)')
      if (position === 8) expect(message).toContain('0–9')
    })
    
    it('uses singular and plural counts for Unicode code points', () => {
      expect(check('😀').issues[0]?.message).toContain('Received 1 character.')
      expect(check('😀?').issues[0]?.message).toContain('Received 2 characters.')
    })
    
    it('explains early years without claiming a historical cutoff for validity', () => {
      const row = check('U74999RJ1856PLC000649')
      expect(row.issues).toMatchObject([{category:'warning', code:'YEAR_EARLY', position:9}])
      expect(row.issues[0]?.message).toMatch(/1856.*unusually early.*MCA/)
      expect(check('U74999RJ1857PLC000649').issues).toEqual([])
    })
    
    it.each(['AAA-1234','AAA-0001','AAA-2020','ZZZ-9999','lll-1234'])(
      }
    
      const listing = segment(1, 1, /[LU]/, 'listing', 'LISTING_INVALID', 'L or U')
      if (listing) fields.listing = listing === 'L' ? 'Listed' : 'Unlisted'
      fields.industry = segment(2, 6, digit, 'industry', 'INDUSTRY_DIGITS', '0–9')
      const state = segment(7, 8, letter, 'state', 'JURISDICTION_LETTERS', 'A–Z')
      if (state) {
        fields.state = lookup('state', state, 7, jurisdictions)
        fields.stateNote = stateNotes[state]
        if (state === 'JK') {
          issue('warning', 'JURISDICTION_AMBIGUOUS', 'state',
            'JK can also appear for Ladakh. Verify the current registered location with MCA.', 7)
        }
      }
    
      const encodedYear = segment(9, 12, digit, 'year', 'YEAR_DIGITS', '0–9')
      if (encodedYear === '0000') {
        issue('domain', 'YEAR_ZERO', 'year', 'Incorporation year 0000 is invalid.', 9)
      } else if (encodedYear && Number(encodedYear) > year) {
        issue('domain', 'YEAR_FUTURE', 'year', 'Year ' + encodedYear + ' exceeds the current Indian year ' + year + '.', 9)
      } else if (encodedYear) {
        fields.year = encodedYear
        if (Number(encodedYear) < 1857) {
          issue('warning', 'YEAR_EARLY', 'year',
            'Incorporation year ' + encodedYear + ' is unusually early. Check the year against MCA records.', 9)
        }
      }
    
      const type = segment(13, 15, letter, 'companyType', 'TYPE_LETTERS', 'A–Z')
      if (type) {
        fields.companyType = lookup('companyType', type, 13, companyTypes)
        if (type === 'FLC') {
          issue('warning', 'TYPE_AMBIGUOUS', 'companyType',
            'Published FLC meanings differ. Verify the public limited subtype with MCA.', 13)
        }
      }
      fields.registration = segment(16, 21, digit, 'registration', 'REGISTRATION_DIGITS', '0–9')
      if (fields.registration === '000000') {
        issue('warning', 'REGISTRATION_ZERO', 'registration', 'Verify the all-zero registration number with MCA.', 16)
      }
      return result
    }
        if (!status.valid) invalid++
        if (status.needsReview) needsReview++
      })
      const total = rows.length
      return {
        rows, lineCount: lines.length,
        summary: { total, valid: total - invalid, invalid, needsReview, duplicates: total - firstLines.size },
      }
    }
    
    export type Batch = ReturnType<typeof processBatch>
    export type BatchRow = Batch['rows'][number]
    
    export function verdictOf(row: Result) {
      if (statusOf(row).valid) return 'Valid format'
      return row.issues.some(issue => issue.category === 'structural')
        ? 'Invalid format' : 'Invalid under supported rules'
    }
    
    export const entities = { CIN: 'Company', LLPIN: 'LLP', UNKNOWN: 'Unknown' }
    import { createRoot } from 'react-dom/client'
    import App from './App'
    import './styles.css'
    
    createRoot(document.getElementById('root')!).render(<App />)
    ✓ • 238ms

## Activity

    file changes: Completed · 4 changes
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\src\Content.tsx
    @@ -150,6 +150,6 @@
       {
    -    q: 'What is the difference between “Invalid format” and “Invalid under supported rules”?',
    +    q: 'Why is an identifier marked invalid?',
         a: <p><strong>Invalid format</strong> means the length, characters or separators are wrong.
    -      <strong> Invalid under supported rules</strong> means the structure fits but a code is unsupported
    -      or the year is zero or in the future. Check unfamiliar historical codes against MCA records.</p>,
    +      <strong> Unrecognised code</strong> means the state or company type is missing from our reference list.
    +      An <strong>invalid year</strong> is zero or in the future. Check unfamiliar historical codes against MCA records.</p>,
       },
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\src\Icon.tsx
    @@ -1,2 +1,3 @@
     const paths = {
    +  edit: 'm15 5 4 4M4 20l4.5-1L21 6.5 17.5 3 5 15.5 4 20Z',
       copy: 'M9 9h12v12H9zM15 6V3H3v12h3',
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\src\domain\processBatch.ts
    @@ -61,4 +61,6 @@
       if (statusOf(row).valid) return 'Valid format'
    -  return row.issues.some(issue => issue.category === 'structural')
    -    ? 'Invalid format' : 'Invalid under supported rules'
    +  if (row.issues.some(issue => issue.category === 'structural')) return 'Invalid format'
    +  const errors = row.issues.filter(issue => issue.category === 'domain')
    +  if (errors.every(issue => issue.field === 'year')) return 'Invalid year'
    +  return errors.some(issue => issue.field === 'year') ? 'Invalid year and code' : 'Unrecognised code'
     }
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\src\domain\validateIdentifier.ts
    @@ -84,3 +84,3 @@
         issue('structural', 'LLPIN_MISSING_HYPHEN', 'separator',
    -      'Insert an ASCII hyphen (-) at position 4, after the three letters.', 4)
    +      'Add a hyphen (-) after the first three letters, at position 4.', 4)
         return result
    @@ -90,3 +90,3 @@
         issue('structural', 'LLPIN_SEPARATOR', 'separator',
    -      'Use exactly one ASCII hyphen (-) at position 4. Found a misplaced hyphen at position ' +
    +      'Move the hyphen (-) to position 4. It is currently at position ' +
           actual + '. ' + receivedLength(length), actual)
    @@ -97,9 +97,13 @@
         const unexpected = chars[bad]
    -    const extra = unexpected ? ' Unexpected ' + observed(unexpected) + ' at position ' + (bad + 1) + '.' : ''
    +    const extra = unexpected ? ' Unexpected ' + (unexpected === ' ' ? 'space' : observed(unexpected)) +
    +      ' at position ' + (bad + 1) + '.' : ''
         const hint = unexpected && /[\u00A0\u202F\u200B\uFEFF]/.test(unexpected)
           ? ' Remove the hidden character and check again.' : ''
    -    const format = kind === 'UNKNOWN' ? 'a 21-character CIN or an LLPIN such as AAA-1234'
    +    const format = kind === 'UNKNOWN' ? 'a 21-character CIN such as L17110MH1973PLC019786 or an LLPIN such as AAA-1234'
           : (kind === 'LLPIN' ? 'an 8-character LLPIN' : 'a 21-character CIN')
    +    const looksLikeName = kind === 'UNKNOWN' && /^[A-Z]+(?: +[A-Z]+)+$/.test(text)
         issue('structural', kind === 'UNKNOWN' ? 'UNKNOWN_FORMAT' : kind + '_LENGTH', 'identifier',
    -      'Expected ' + format + '. ' + receivedLength(length) + extra + hint, bad < 0 ? undefined : bad + 1)
    +      (looksLikeName ? 'Use the identifier instead of a company name. ' : '') +
    +      'Enter ' + format + '. ' + receivedLength(length) + (looksLikeName ? '' : extra) + hint,
    +      bad < 0 || looksLikeName ? undefined : bad + 1)
         return result
    @@ -136,4 +140,5 @@
           const position = start + offset
    -      issue('structural', code, field, 'Position ' + position + ' (' + field +
    -        ') expected ' + expectedChar + ', received ' + observed(char) + '.', position)
    +      const label = field === 'companyType' ? 'company type' : field
    +      issue('structural', code, field, 'Position ' + position + ' (' + label +
    +        ') needs ' + expectedChar + '. Found ' + observed(char) + '.', position)
         })
    @@ -146,3 +151,3 @@
         segment(1, 3, letter, 'prefix', 'LLPIN_PREFIX', 'A–Z')
    -    segment(4, 4, /-/, 'separator', 'LLPIN_SEPARATOR', 'an ASCII hyphen (-)')
    +    segment(4, 4, /-/, 'separator', 'LLPIN_SEPARATOR', 'a plain hyphen (-)')
         fields.serial = segment(5, 8, digit, 'serial', 'LLPIN_SERIAL', '0–9')
    @@ -160,4 +165,4 @@
         issue('domain', state ? 'JURISDICTION_UNKNOWN' : 'TYPE_UNKNOWN', field,
    -      'Unsupported ' + (state ? 'jurisdiction' : 'company type') + ' code ' + code +
    -      ' at position ' + position + '. Invalid under supported rules. Historical coverage may be incomplete. Verify with MCA.', position)
    +      'Unrecognised ' + (state ? 'state or territory' : 'company type') + ' code ' + code +
    +      ' at position ' + position + '. Our historical list may be incomplete. Check the code with MCA.', position)
         return 'Unresolved'

## Activity

    file changes: Completed · 1 changes
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\src\ResultsList.tsx
    @@ -1,2 +1,2 @@
    -import { useSyncExternalStore } from 'react'
    +import { useState, useSyncExternalStore } from 'react'
     import { entities, statusOf, verdictOf, type BatchRow as Row } from './domain/processBatch'
    @@ -12,3 +12,2 @@
     function Identifier({ row }: { row: Row }) {
    -  const { industry, registration, serial } = row.fields
       const { valid } = statusOf(row)
    @@ -19,6 +18,2 @@
         {!valid && clipped && <small>Normalized preview · {row.length} {row.length === 1 ? 'character' : 'characters'}</small>}
    -    {!valid && <small className="field-source">Readable fields from input only · Unverified</small>}
    -    {industry && <small>Industry <code>{industry}</code></small>}
    -    {registration && <small>Registration <code>{registration}</code></small>}
    -    {serial && <small>Serial <code>{serial}</code></small>}
       </>
    @@ -40,3 +35,3 @@
     
    -function Issues({ row }: { row: Row }) {
    +export function Issues({ row }: { row: Row }) {
       return <ul className="issues" aria-label={'Issues on line ' + row.lineNumber}>
    @@ -61,5 +56,8 @@
     
    -function ResultRow({ row, mobile }: { row: Row, mobile: boolean }) {
    +type Edit = (row: Row) => void
    +
    +function ResultRow({ row, mobile, single, onEdit }: { row: Row, mobile: boolean, single: boolean, onEdit: Edit }) {
       const { fields, lineNumber } = row
    -  const segments = anatomyFor(row)
    +  const [expanded, setExpanded] = useState(single)
    +  const segments = expanded ? anatomyFor(row) : null
       const details = [entities[row.kind], fields.listing, fields.state, fields.year, fields.companyType]
    @@ -70,2 +68,20 @@
     
    +  const edit = <button className="row-edit" type="button" aria-label={'Edit line ' + lineNumber}
    +    onClick={() => onEdit(row)}><Icon name="edit" size={14} /> Edit</button>
    +  const hasExtra = fields.industry || fields.serial || fields.registration || anatomyForAvailable(row)
    +  const toggle = (mobile || hasExtra) && <button type="button" className="row-toggle"
    +    aria-expanded={expanded} aria-label={(expanded ? 'Hide details' : 'Show details') + ' for line ' + lineNumber}
    +    onClick={() => setExpanded(!expanded)}>
    +    {expanded ? 'Hide details' : 'Show details'} <Icon name="chevron" size={15} />
    +  </button>
    +  const extra = <>
    +    {!statusOf(row).valid && row.kind !== 'UNKNOWN' &&
    +      <p className="field-source">Decoded from the input only. Check these details before using them.</p>}
    +    <div className="extra-fields">
    +      {fields.industry && <span>Industry <code>{fields.industry}</code></span>}
    +      {fields.registration && <span>Registration <code>{fields.registration}</code></span>}
    +      {fields.serial && <span>Serial <code>{fields.serial}</code></span>}
    +    </div>
    +    {segments && <Anatomy segments={segments} lineNumber={lineNumber} />}
    +  </>
       if (mobile) return <article className="result-card">
    @@ -73,7 +89,10 @@
         <Identifier row={row} />
    -    <dl>{details.map(({ label, content }) =>
    -      <div key={label}><dt>{label}</dt><dd>{content}</dd></div>
    -    )}</dl>
    -    {segments && <Anatomy segments={segments} lineNumber={lineNumber} />}
         {row.issues.length > 0 && <Issues row={row} />}
    +    <div className="row-actions">{edit}{toggle}</div>
    +    {expanded && <>
    +      <dl>{details.map(({ label, content }) =>
    +        <div key={label}><dt>{label}</dt><dd>{content}</dd></div>
    +      )}</dl>
    +      {extra}
    +    </>}
       </article>
    @@ -83,3 +102,3 @@
           <th scope="row">{lineNumber}</th>
    -      <td><Identifier row={row} /></td>
    +      <td><Identifier row={row} /><div className="row-actions">{edit}{toggle}</div></td>
           <td><Status row={row} /></td>
    @@ -87,6 +106,4 @@
         </tr>
    -    {segments && <tr className="anatomy-row"><td colSpan={8}>
    -      <Anatomy segments={segments} lineNumber={lineNumber} />
    -    </td></tr>}
         {row.issues.length > 0 && <tr><td colSpan={8}><Issues row={row} /></td></tr>}
    +    {expanded && <tr className="anatomy-row"><td colSpan={8}>{extra}</td></tr>}
       </tbody>
    @@ -94,5 +111,5 @@
     
    -export function ResultsList({ rows }: { rows: Row[] }) {
    -  const mobile = useSyncExternalStore(subscribe, () => narrow.matches)
    -  const entries = rows.map(row => <ResultRow key={row.lineNumber} row={row} mobile={mobile} />)
    +export function ResultsList({ rows, single, onEdit }: { rows: Row[], single: boolean, onEdit: Edit }) {
    +  const mobile = useSyncExternalStore(subscribe, () => narrow.matches) || single
    +  const entries = rows.map(row => <ResultRow key={row.lineNumber} row={row} mobile={mobile} single={single} onEdit={onEdit} />)
       if (mobile) return <div className="cards">{entries}</div>

## Activity

    file changes: Completed · 1 changes
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\src\ResultsList.tsx
    @@ -47,9 +47,7 @@
     
    -function anatomyFor(row: Row) {
    +function hasAlignedFields(row: Row) {
       // A length or separator fault shifts every boundary after it, so the slices would
       // label the wrong characters. Show segments only when the boundaries are trustworthy.
    -  const shifted = row.issues.some(issue =>
    +  return row.kind !== 'UNKNOWN' && !row.issues.some(issue =>
         issue.category === 'structural' && (issue.field === 'identifier' || issue.field === 'separator'))
    -  if (shifted) return null
    -  return segmentsFor(row.normalized, row.kind, row.issues)
     }
    @@ -61,3 +59,4 @@
       const [expanded, setExpanded] = useState(single)
    -  const segments = expanded ? anatomyFor(row) : null
    +  const aligned = hasAlignedFields(row)
    +  const segments = expanded && aligned ? segmentsFor(row.normalized, row.kind, row.issues) : null
       const details = [entities[row.kind], fields.listing, fields.state, fields.year, fields.companyType]
    @@ -70,3 +69,3 @@
         onClick={() => onEdit(row)}><Icon name="edit" size={14} /> Edit</button>
    -  const hasExtra = fields.industry || fields.serial || fields.registration || anatomyForAvailable(row)
    +  const hasExtra = fields.industry || fields.serial || fields.registration || aligned
       const toggle = (mobile || hasExtra) && <button type="button" className="row-toggle"

## Activity

    file changes: Completed · 1 changes
    Add: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\src\LineEditor.tsx
    import { useEffect, useRef, useState, type FormEvent } from 'react'
    import type { BatchRow } from './domain/processBatch'
    import { Issues } from './ResultsList'
    
    type Props = { row: BatchRow, onSave: (value: string) => void, onCancel: () => void }
    
    export function LineEditor({ row, onSave, onCancel }: Props) {
      const dialog = useRef<HTMLDialogElement>(null)
      const input = useRef<HTMLTextAreaElement>(null)
      const [error, setError] = useState('')
    
      useEffect(() => {
        const modal = dialog.current!
        modal.showModal()
        input.current?.focus()
        return () => modal.close()
      }, [])
    
      function submit(event: FormEvent) {
        event.preventDefault()
        const value = input.current!.value
        if (/[\r\n]/.test(value) || !/[^ \t]/.test(value)) {
          setError('Enter one identifier. Use the main input to add or remove lines.')
          input.current?.focus()
          return
        }
        try {
          onSave(value)
        } catch {
          setError('Could not recheck this batch. Your list is unchanged.')
        }
      }
    
      return <dialog className="line-editor" ref={dialog} aria-labelledby="edit-title" onCancel={onCancel}>
        <form onSubmit={submit} autoComplete="off">
          <h2 id="edit-title">Edit line {row.lineNumber}</h2>
          {row.issues.length > 0 && <Issues row={row} />}
          <label htmlFor="edit-value">Identifier on line {row.lineNumber}</label>
          <textarea id="edit-value" ref={input} defaultValue={row.original} spellCheck={false}
            autoCapitalize="off" autoCorrect="off" aria-invalid={!!error}
            aria-describedby={error ? 'edit-error' : undefined}
            onChange={() => setError('')}
            onKeyDown={event => {
              if (event.key === 'Enter' && !event.nativeEvent.isComposing) submit(event)
            }} />
          {error && <p role="alert" id="edit-error">{error}</p>}
          <div className="actions">
            <button type="button" className="clear" onClick={onCancel}>Cancel</button>
            <button className="primary" type="submit">Save and recheck</button>
          </div>
        </form>
      </dialog>
    }

## Activity

    file changes: Completed · 1 changes
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\src\Results.tsx
    @@ -2,3 +2,4 @@
     import { flushSync } from 'react-dom'
    -import { type Batch, statusOf } from './domain/processBatch'
    +import { type Batch, type BatchRow, statusOf, verdictOf } from './domain/processBatch'
    +import { LineEditor } from './LineEditor'
     import { Icon } from './Icon'
    @@ -19,3 +20,19 @@
     
    -export function Results({ batch }: { batch: Batch }) {
    +type Props = {
    +  batch: Batch
    +  sample: boolean
    +  onRestore?: () => void
    +  onUpdate: (line: number, value: string) => Batch
    +}
    +
    +function filtered(rows: BatchRow[], filter: Filter) {
    +  if (filter === 'total') return rows
    +  return rows.filter(row => {
    +    if (filter === 'duplicates') return row.duplicateOf !== undefined
    +    const status = statusOf(row)
    +    return filter === 'invalid' ? !status.valid : status[filter]
    +  })
    +}
    +
    +export function Results({ batch, sample, onRestore, onUpdate }: Props) {
       const [filter, setFilter] = useState<Filter>('total')
    @@ -24,16 +41,14 @@
       const range = useRef<HTMLParagraphElement>(null)
    +  const [editing, setEditing] = useState<BatchRow | null>(null)
    +  const [update, setUpdate] = useState('')
    +  const [revision, setRevision] = useState(0)
       const { rows, summary } = batch
    +  const single = rows.length === 1
     
       useEffect(() => {
    -    setPage(1)
    -    setFilter('total')
         heading.current?.focus({ preventScroll: true })
         heading.current?.scrollIntoView({ block: 'start' })
    -  }, [batch])
    +  }, [])
     
    -  const matches = useMemo(() => filter === 'total' ? rows : rows.filter(row => {
    -    if (filter === 'duplicates') return row.duplicateOf !== undefined
    -    const status = statusOf(row)
    -    return filter === 'invalid' ? !status.valid : status[filter]
    -  }), [rows, filter])
    +  const matches = useMemo(() => filtered(rows, filter), [rows, filter])
     
    @@ -44,2 +59,3 @@
       function changeFilter(next: Filter) {
    +    setUpdate('')
         setFilter(next)
    @@ -49,2 +65,3 @@
       function changePage(next: number) {
    +    setUpdate('')
         // Focus and scroll against the new range, including on a short final page.
    @@ -52,8 +69,42 @@
         range.current?.focus({ preventScroll: true })
    -    range.current?.scrollIntoView({ block: 'start' })
    +    range.current?.parentElement?.scrollIntoView({ block: 'start' })
    +  }
    +
    +  function save(value: string) {
    +    if (!editing) return
    +    const line = editing.lineNumber
    +    const next = onUpdate(line, value)
    +    const updated = next.rows.find(row => row.lineNumber === line)!
    +    const remaining = filtered(next.rows, filter)
    +    const index = remaining.indexOf(updated)
    +    const last = Math.max(1, Math.ceil(remaining.length / pageSize))
    +    setPage(index < 0 ? Math.min(page, last) : Math.floor(index / pageSize) + 1)
    +    setRevision(n => n + 1)
    +    setUpdate('Line ' + line + ' updated. ' + verdictOf(updated) + '.' +
    +      (statusOf(updated).needsReview ? ' Needs review.' : '') +
    +      (index < 0 ? ' It no longer matches this filter.' : ''))
    +    setEditing(null)
       }
     
    -  return <section className="results" aria-labelledby="results-heading">
    +  useEffect(() => {
    +    if (!revision) return
    +    const target = single ? heading.current : range.current
    +    target?.focus({ preventScroll: true })
    +    target?.scrollIntoView({ block: 'start' })
    +  }, [revision, single])
    +
    +  const actions = <SpreadsheetActions key={filter + revision} batch={batch} matches={matches} filterLabel={filters[filter]} />
    +  const trust = <div className="trust" role="note">
    +    <Icon name="info" />
    +    <p><strong>Format check only.</strong> This does not confirm registration or current status with the Ministry of Corporate Affairs (MCA). Historical codes may be missing.</p>
    +  </div>
    +
    +  return <section className={single ? 'results single' : 'results'} aria-labelledby="results-heading">
         <div className="shell">
    -    <h2 id="results-heading" tabIndex={-1} ref={heading} aria-describedby="totals">Results</h2>
    +    <div className="results-heading">
    +      <h2 id="results-heading" tabIndex={-1} ref={heading} aria-describedby="totals">
    +        {sample ? 'Sample results' : single ? 'Your result' : 'Results'}
    +      </h2>
    +      {onRestore && <button type="button" className="sample" onClick={onRestore}>Back to my list</button>}
    +    </div>
         <span id="totals" className="sr-only">
    @@ -63,2 +114,3 @@
         </span>
    +    {!single && <>
         <div className="filters" role="group" aria-label="Filter results">
    @@ -74,10 +126,7 @@
         </p>}
    -    <div className="trust" role="note">
    -      <Icon name="info" />
    -      <div><strong>Format check only</strong>
    -        <p>This tool validates identifier formats and supported encoded values. It does not confirm issuance, registration or current status with the Ministry of Corporate Affairs (MCA). Historical reference coverage may be incomplete.</p>
    -      </div>
    -    </div>
    -
    -    <SpreadsheetActions key={filter} batch={batch} matches={matches} filterLabel={filters[filter]} />
    +    {trust}
    +    {actions}
    +    </>}
    +    <p className="update" role="status">{update}</p>
    +    {!single && <div className={pages > 1 ? 'page-bar paged' : 'page-bar'}>
         <p className="range" ref={range} tabIndex={-1} role="status" aria-atomic="true">
    @@ -87,10 +136,2 @@
         </p>
    -    {matches.length ? <ResultsList rows={visible} /> :
    -      <div className="no-matches">
    -        <p>No identifiers match this filter.</p>
    -        <button type="button" onClick={() => {
    -          changeFilter('total')
    -          heading.current?.focus()
    -        }}>Show all results</button>
    -      </div>}
         {pages > 1 && <nav className="pagination" aria-label="Result pages">
    @@ -102,2 +143,13 @@
         </nav>}
    +    </div>}
    +    {matches.length ? <ResultsList rows={visible} single={single} onEdit={setEditing} /> :
    +      <div className="no-matches">
    +        <p>No identifiers match this filter.</p>
    +        <button type="button" onClick={() => {
    +          changeFilter('total')
    +          heading.current?.focus()
    +        }}>Show all results</button>
    +      </div>}
    +    {single && <>{trust}{actions}</>}
    +    {editing && <LineEditor row={editing} onSave={save} onCancel={() => setEditing(null)} />}
         </div>

## Activity

    $ Set-Location filesure-cin-checker; rg -n 'pagination|stats|header-inner|trust |results|button' src/styles.css | Select-Object -Last 70; Get-Content -Encoding utf8 src/Results.tsx | Select-Object -First 155; npm.cmd run typecheck
    66:  --r-button: 7px;
    137:.header-inner {
    224:  border-radius: var(--r-button);
    367:button {
    464:/* ------------------------------------------------------------------ stats */
    466:.stats {
    474:.stats li { display: flex; flex-direction: column; gap: 3px; }
    475:.stats strong { font-size: 24px; letter-spacing: -0.4px; }
    476:.stats span { font-size: 12px; color: var(--muted); }
    529:/* ---------------------------------------------------------------- results */
    531:.results { padding: 40px 0 8px; }
    532:.results h2, .range { scroll-margin-top: 76px; }
    533:.results h2 { font-size: 28px; letter-spacing: -0.6px; }
    534:.results h2:focus-visible { outline-offset: 4px; }
    542:.filters button {
    553:.filters button:hover { background: var(--surface-2); }
    554:.filters button[aria-pressed='true'] {
    560:.filters button:nth-child(2) svg { color: var(--success); }
    561:.filters button:nth-child(3) svg { color: var(--error); }
    562:.filters button:nth-child(4) svg { color: var(--warning); }
    566:.trust {
    575:.trust svg { color: var(--action); margin-top: 2px; }
    576:.trust strong { display: block; margin-bottom: 2px; color: var(--ink); }
    577:.trust p { font-size: 13px; line-height: 1.55; color: var(--body); }
    589:.spreadsheet-actions button {
    598:  border-radius: var(--r-button);
    601:.spreadsheet-actions button:enabled:hover { background: var(--lavender-200); }
    602:.spreadsheet-actions button:disabled { color: var(--muted); border-color: var(--border); cursor: default; }
    704:.results .field-source { color: var(--body); font-size: 12px; font-weight: 500; }
    730:.no-matches button {
    740:.pagination {
    746:.pagination button {
    759:.pagination button:hover:not(:disabled) { background: var(--surface-2); }
    760:.pagination button:disabled { color: var(--hint); cursor: not-allowed; }
    761:.pagination span { margin: 0 6px; font-size: 13px; color: var(--muted); }
    834:.accordion-item button {
    844:.accordion-item button:hover { background: var(--surface-2); }
    846:.accordion-item button > svg { color: var(--muted); transition: transform .15s ease; }
    847:.accordion-item.open button > svg { transform: rotate(180deg); }
    971:  .stats { gap: 24px 32px; margin-top: 36px; }
    975:  .shell, .header-inner, .footer-inner { padding-inline: 16px; }
    988:  .results { padding-top: 32px; }
    989:  .results h2 { font-size: 24px; }
    991:  .spreadsheet-actions button { flex: 1 0 auto; min-height: 44px; }
    997:  .header-inner { gap: 12px; height: 56px; }
    1012:  .header-inner { padding-inline: 14px; gap: 10px; }
    1017:  .accordion-item button { padding: 14px; gap: 9px; }
    1031:  .header-inner { gap: 8px; padding-inline: 12px; }
    1042:  .filters button[aria-pressed='true'] { border: 2px solid Highlight; }
    import { useEffect, useMemo, useRef, useState } from 'react'
    import { flushSync } from 'react-dom'
    import { type Batch, type BatchRow, statusOf, verdictOf } from './domain/processBatch'
    import { LineEditor } from './LineEditor'
    import { Icon } from './Icon'
    import { ResultsList } from './ResultsList'
    import { SpreadsheetActions } from './SpreadsheetActions'
    
    const pageSize = 50
    const filters = {
      total: 'All',
      valid: 'Valid',
      invalid: 'Invalid',
      needsReview: 'Needs review',
      duplicates: 'Duplicates',
    }
    const filterIcons = { valid: 'check', invalid: 'error', needsReview: 'warning', duplicates: 'copy' } as const
    type Filter = keyof typeof filters
    const number = (value: number) => value.toLocaleString('en-IN')
    
    type Props = {
      batch: Batch
      sample: boolean
      onRestore?: () => void
      onUpdate: (line: number, value: string) => Batch
    }
    
    function filtered(rows: BatchRow[], filter: Filter) {
      if (filter === 'total') return rows
      return rows.filter(row => {
        if (filter === 'duplicates') return row.duplicateOf !== undefined
        const status = statusOf(row)
        return filter === 'invalid' ? !status.valid : status[filter]
      })
    }
    
    export function Results({ batch, sample, onRestore, onUpdate }: Props) {
      const [filter, setFilter] = useState<Filter>('total')
      const [page, setPage] = useState(1)
      const heading = useRef<HTMLHeadingElement>(null)
      const range = useRef<HTMLParagraphElement>(null)
      const [editing, setEditing] = useState<BatchRow | null>(null)
      const [update, setUpdate] = useState('')
      const [revision, setRevision] = useState(0)
      const { rows, summary } = batch
      const single = rows.length === 1
    
      useEffect(() => {
        heading.current?.focus({ preventScroll: true })
        heading.current?.scrollIntoView({ block: 'start' })
      }, [])
    
      const matches = useMemo(() => filtered(rows, filter), [rows, filter])
    
      const pages = Math.ceil(matches.length / pageSize)
      const start = (page - 1) * pageSize
      const visible = matches.slice(start, start + pageSize)
    
      function changeFilter(next: Filter) {
        setUpdate('')
        setFilter(next)
        setPage(1)
      }
    
      function changePage(next: number) {
        setUpdate('')
        // Focus and scroll against the new range, including on a short final page.
        flushSync(() => setPage(next))
        range.current?.focus({ preventScroll: true })
        range.current?.parentElement?.scrollIntoView({ block: 'start' })
      }
    
      function save(value: string) {
        if (!editing) return
        const line = editing.lineNumber
        const next = onUpdate(line, value)
        const updated = next.rows.find(row => row.lineNumber === line)!
        const remaining = filtered(next.rows, filter)
        const index = remaining.indexOf(updated)
        const last = Math.max(1, Math.ceil(remaining.length / pageSize))
        setPage(index < 0 ? Math.min(page, last) : Math.floor(index / pageSize) + 1)
        setRevision(n => n + 1)
        setUpdate('Line ' + line + ' updated. ' + verdictOf(updated) + '.' +
          (statusOf(updated).needsReview ? ' Needs review.' : '') +
          (index < 0 ? ' It no longer matches this filter.' : ''))
        setEditing(null)
      }
    
      useEffect(() => {
        if (!revision) return
        const target = single ? heading.current : range.current
        target?.focus({ preventScroll: true })
        target?.scrollIntoView({ block: 'start' })
      }, [revision, single])
    
      const actions = <SpreadsheetActions key={filter + revision} batch={batch} matches={matches} filterLabel={filters[filter]} />
      const trust = <div className="trust" role="note">
        <Icon name="info" />
        <p><strong>Format check only.</strong> This does not confirm registration or current status with the Ministry of Corporate Affairs (MCA). Historical codes may be missing.</p>
      </div>
    
      return <section className={single ? 'results single' : 'results'} aria-labelledby="results-heading">
        <div className="shell">
        <div className="results-heading">
          <h2 id="results-heading" tabIndex={-1} ref={heading} aria-describedby="totals">
            {sample ? 'Sample results' : single ? 'Your result' : 'Results'}
          </h2>
          {onRestore && <button type="button" className="sample" onClick={onRestore}>Back to my list</button>}
        </div>
        <span id="totals" className="sr-only">
          {number(summary.total)} checked, {number(summary.valid)} valid, {number(summary.invalid)} invalid,{' '}
          {number(summary.needsReview)} {summary.needsReview === 1 ? 'needs' : 'need'} review,{' '}
          {number(summary.duplicates)} {summary.duplicates === 1 ? 'duplicate' : 'duplicates'}.
        </span>
        {!single && <>
        <div className="filters" role="group" aria-label="Filter results">
          {(Object.keys(filters) as Filter[]).map(key =>
            <button type="button" key={key} aria-pressed={filter === key} onClick={() => changeFilter(key)}>
              {key !== 'total' && <Icon name={filterIcons[key]} />}
              {filters[key]} <strong>{number(summary[key])}</strong>
            </button>
          )}
        </div>
        {(summary.needsReview > 0 || summary.duplicates > 0) && <p className="overlap">
          Review and duplicate counts can overlap with valid and invalid results. Only repeats count as duplicates.
        </p>}
        {trust}
        {actions}
        </>}
        <p className="update" role="status">{update}</p>
        {!single && <div className={pages > 1 ? 'page-bar paged' : 'page-bar'}>
        <p className="range" ref={range} tabIndex={-1} role="status" aria-atomic="true">
          {filters[filter]} · {matches.length
            ? 'Showing ' + number(start + 1) + '–' + number(start + visible.length) + ' of ' + number(matches.length)
            : 'No matching identifiers'}
        </p>
        {pages > 1 && <nav className="pagination" aria-label="Result pages">
          <button aria-label="First page" disabled={page === 1} onClick={() => changePage(1)}><Icon name="first" /></button>
          <button disabled={page === 1} onClick={() => changePage(page - 1)}>Previous</button>
          <span>Page {page} of {pages}</span>
          <button disabled={page === pages} onClick={() => changePage(page + 1)}>Next</button>
          <button aria-label="Last page" disabled={page === pages} onClick={() => changePage(pages)}><Icon name="last" /></button>
        </nav>}
        </div>}
        {matches.length ? <ResultsList rows={visible} single={single} onEdit={setEditing} /> :
          <div className="no-matches">
            <p>No identifiers match this filter.</p>
            <button type="button" onClick={() => {
              changeFilter('total')
              heading.current?.focus()
            }}>Show all results</button>
          </div>}
        {single && <>{trust}{actions}</>}
        {editing && <LineEditor row={editing} onSave={save} onCancel={() => setEditing(null)} />}
        </div>
    
    > filesure-cin-checker@0.1.0 typecheck
    > tsc --noEmit
    
    ✓ • 2.24s

## Activity

    file changes: Completed · 2 changes
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\src\Results.tsx
    @@ -41,2 +41,3 @@
       const range = useRef<HTMLParagraphElement>(null)
    +  const anchor = useRef<HTMLParagraphElement>(null)
       const [editing, setEditing] = useState<BatchRow | null>(null)
    @@ -69,3 +70,3 @@
         range.current?.focus({ preventScroll: true })
    -    range.current?.parentElement?.scrollIntoView({ block: 'start' })
    +    anchor.current?.scrollIntoView({ block: 'start' })
       }
    @@ -90,3 +91,3 @@
         if (!revision) return
    -    const target = single ? heading.current : range.current
    +    const target = single ? heading.current : anchor.current
         target?.focus({ preventScroll: true })
    @@ -129,3 +130,3 @@
         </>}
    -    <p className="update" role="status">{update}</p>
    +    <p className="update" ref={anchor} tabIndex={-1} role="status">{update}</p>
         {!single && <div className={pages > 1 ? 'page-bar paged' : 'page-bar'}>
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\src\styles.css
    @@ -473,5 +473,8 @@
     }
    -.stats li { display: flex; flex-direction: column; gap: 3px; }
    -.stats strong { font-size: 24px; letter-spacing: -0.4px; }
    -.stats span { font-size: 12px; color: var(--muted); }
    +.stats li { display: flex; gap: 12px; flex: 1 1 240px; }
    +.stats svg { color: var(--action); margin-top: 2px; }
    +.stats strong { font-size: 16px; }
    +.stats span { display: block; margin-top: 3px; font-size: 13px; color: var(--body); }
    +.sample-note { margin: 0 0 10px; font-size: 13px; color: var(--action-deep); }
    +.form-heading .sample { flex-shrink: 0; }
     
    @@ -531,3 +534,10 @@
     .results { padding: 40px 0 8px; }
    -.results h2, .range { scroll-margin-top: 76px; }
    +.results h2, .range, .update { scroll-margin-top: 76px; }
    +.results-heading { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; justify-content: space-between; }
    +.update:not(:empty) { color: var(--action-deep); font-weight: 500; margin-top: 14px; }
    +.single .shell { max-width: 820px; }
    +.single .cards { margin-top: 14px; }
    +.single .identifier { font-size: 16px; }
    +.single .badges { flex-direction: row; flex-wrap: wrap; }
    +.single .row-actions { justify-content: flex-start; gap: 18px; }
     .results h2 { font-size: 28px; letter-spacing: -0.6px; }
    @@ -575,3 +585,3 @@
     .trust svg { color: var(--action); margin-top: 2px; }
    -.trust strong { display: block; margin-bottom: 2px; color: var(--ink); }
    +.trust strong { color: var(--ink); }
     .trust p { font-size: 13px; line-height: 1.55; color: var(--body); }
    @@ -603,3 +613,13 @@
     .spreadsheet [role='status']:not(:empty) { flex-basis: 100%; color: var(--action-deep); }
    -.range { margin: 14px 0 10px; font-size: 13px; color: var(--muted); }
    +.range { font-size: 13px; color: var(--muted); }
    +.page-bar {
    +  display: flex;
    +  gap: 8px;
    +  justify-content: space-between;
    +  align-items: center;
    +  flex-wrap: wrap;
    +  padding: 12px 0;
    +  background: var(--paper);
    +}
    +.page-bar.paged { position: sticky; top: 60px; z-index: 2; border-bottom: 1px solid var(--border); }
     .range:focus-visible { outline-offset: 4px; }
    @@ -636,3 +656,3 @@
     tbody td {
    -  padding: 14px 16px;
    +  padding: 10px 16px;
       vertical-align: top;
    @@ -688,3 +708,3 @@
     .result-card {
    -  padding: 16px;
    +  padding: 12px 16px;
       background: var(--paper);
    @@ -703,3 +723,31 @@
     .result-card small { display: block; font-size: 11px; color: var(--muted); }
    -.results .field-source { color: var(--body); font-size: 12px; font-weight: 500; }
    +.results .field-source { margin-top: 10px; color: var(--body); font-size: 12px; font-weight: 500; }
    +.extra-fields { display: flex; flex-wrap: wrap; gap: 4px 18px; font-size: 13px; }
    +.extra-fields:not(:empty) { margin: 8px 0; }
    +.row-actions { display: flex; flex-wrap: wrap; gap: 0 14px; align-items: center; }
    +.result-card .row-actions { margin-top: 6px; justify-content: space-between; }
    +.row-actions button {
    +  display: inline-flex;
    +  align-items: center;
    +  gap: 5px;
    +  color: var(--action);
    +  font-size: 12px;
    +  letter-spacing: 0;
    +  font-weight: 600;
    +  background: transparent;
    +  border: 0;
    +  padding: 4px 0;
    +  scroll-margin-top: 165px;
    +}
    +.result-card .row-actions button { min-height: 34px; font-size: 13px; }
    +.row-actions button:hover { text-decoration: underline; }
    +.row-toggle[aria-expanded=true] svg { transform: rotate(180deg); }
    +.line-editor { border: none; padding: 0; width: min(460px, 92vw); border-radius: var(--r-card); }
    +.line-editor::backdrop { background: rgb(16 24 40 / 40%); }
    +.line-editor h2 { margin-bottom: 14px; font-size: 22px; }
    +.line-editor label { margin-top: 16px; }
    +.line-editor textarea { min-height: 64px; margin-top: 6px; }
    +.line-editor .actions { justify-content: flex-end; }
    +.line-editor .primary { flex: none; padding-inline: 14px; }
    +#edit-error { color: var(--error); margin-top: 8px; }
     .result-card dl {
    @@ -743,3 +791,2 @@
       gap: 8px;
    -  margin-top: 20px;
     }
    @@ -989,4 +1036,13 @@
       .results h2 { font-size: 24px; }
    +  .page-bar.paged { top: 56px; padding: 8px 0; }
    +  .pagination { gap: 4px; width: 100%; justify-content: space-between; }
    +  .pagination span { margin: 0; text-align: center; font-size: 12px; }
    +  .pagination button { padding-inline: 8px; min-width: 32px; font-size: 13px; }
    +  .filters { gap: 6px; margin-top: 10px; }
    +  .filters button { font-size: 13px; padding: 8px 10px; gap: 6px; }
    +  .trust { margin-top: 12px; padding: 10px 12px; gap: 8px; }
    +  .trust p { line-height: 1.4; }
    +  .spreadsheet { margin-top: 12px; gap: 6px; }
       .spreadsheet-actions { width: 100%; }
    -  .spreadsheet-actions button { flex: 1 0 auto; min-height: 44px; }
    +  .spreadsheet-actions button { flex: 1 0 auto; min-height: 40px; padding: 8px; }
       .card-title { flex-wrap: wrap; }

## Assistant

Single checks now show the verdict and correction before the decoded fields. Batch rows keep errors visible and let you expand the breakdown. I’ve moved pagination above the list so it stays within reach while you scroll. I’m testing edits across pages and filters now.

## Activity

    $ Set-Location filesure-cin-checker; rg -n 'AAA|filters|\.primary|\.sample|\.range|querySelector|assert.match' tests/browser.mjs | Select-Object -Last 60; npm.cmd test
    212:    await page.getByRole('button', { name: 'LLPIN AAA-1234' }).click()
    213:    assert.equal(await input.inputValue(), 'AAA-1234\u00a0\nAAA-1234')
    216:    assert.match((await messages(0))[0], /non-breaking space \(U\+00A0\) at position 9/)
    217:    await submitLines(['L01631KA2010PTC096843','U74999RJ1856PLC000649','?', 'AAA–1234', 'AAA-１２３４'], [5,2,3,1])
    218:    assert.match((await messages(1))[0], /1856.*unusually early.*MCA/)
    219:    assert.match((await messages(2))[0], /Received 1 character\./)
    220:    assert.match((await messages(3))[0], /ASCII hyphen.*en dash/)
    221:    assert.match((await messages(4))[0], /0–9.*full-width digit/)
    227:    assert.match(await page.locator('.accordion-panel:visible').innerText(), /Unavailable.*Unresolved[\s\S]*Not encoded.*Not applicable/)
    230:    await submitLines(['  l17110mh1973plc019786', '', 'AAA-2020', 'L17110MH1973PLC019786'], [3,3,0,0], 1)
    232:      ['L17110MH1973PLC019786', 'AAA-2020', 'L17110MH1973PLC019786'])
    235:    assert.match(await entries.nth(1).innerText(), /Serial 2020/)
    242:      'AAA-1234BBB-5678', 'U6201KA2020 PTC123456'], [5,0,5,1])
    244:    assert.match(mixed, /State.*Error/i)
    245:    assert.match(mixed, /Year.*Error/i)
    246:    assert.match(mixed, /Type.*Needs review/i)
    247:    assert.match(mixed, /Number.*Needs review/i)
    248:    assert.match(await entries.nth(1).locator('.anatomy').ariaSnapshot(), /Industry.*Error/i)
    255:    assert.match((await messages(0)).join(' '), /ZZ at position 7.*9999 exceeds.*XYZ at position 13/)
    257:    assert.match(await entries.nth(1).innerText(), /Maharashtra\s+(Year\s+)?1973/)
    259:    assert.match((await messages(2)).join(' '), /Error.*ZZ.*Error.*2099.*Warning.*FLC.*Warning.*all-zero/)
    261:    assert.match((await messages(3))[0], /one identifier per line/i)
    263:    assert.match((await messages(4))[0], /whitespace U\+0020 at position 12.*alignment/)
    266:    await filters.nth(1).click()
    268:    assert.match(await page.locator('.no-matches').innerText(), /No identifiers match/)
    279:    assert.match(await entries.nth(5).innerText(), /Historical Dadra and Nagar Haveli/)
    280:    assert.match((await messages(6))[0], /JK.*Ladakh.*registered location/)
    281:    assert.match(await entries.nth(7).innerText(), /Registration 000002/)
    282:    assert.match(await entries.last().innerText(), /Industry 00000/)
    284:    const unicode = ['AA😀-12O4','AAA–1234','АAA-1234','AAA-１２３４','AAſ-1234','<script>alert(1)</script>']
    287:    assert.match((await messages(0)).join(' '), /Position 3.*U\+1F600.*Position 7/)
    292:    await submitLines(['AAA-1234\u200b','AAA-1234\u00a0','AAA-1234\ufeff'], [3,0,3,0])
    314:    const source = ['', ' aaa-0001 ', '', ...Array(51).fill('AAA-0001'), '=1+1', '']
    319:    await filters.last().click()
    320:    assert.equal(await page.locator('.range').innerText(), 'Duplicates · Showing 1–50 of 51')
    322:    assert.match(await entries.first().innerText(), /Duplicate of line 2/)
    325:    assert.match(repeats[0], /^"4","AAA-0001","AAA-0001","Valid format","No","2"/)
    326:    assert.match(repeats.at(-1), /^"54",/)
    329:      ['', 'AAA-0001', '', ...Array(51).fill('AAA-0001'), "'=1+1", ''].join('\n'))
    330:    await filters.first().click()
    333:    assert.match(all.at(-1), /^"55","'=1\+1","'=1\+1"/)
    334:    await filters.nth(3).click()
    350:  await input.fill(Array(50).fill('AAA-1234').join('\n'))
    354:  await input.fill(Array(51).fill('AAA-1234').join('\n'))
    357:  await page.locator('.range').evaluate(el => {
    360:  for (const control of [...await filters.all(), ...await page.locator('.spreadsheet-actions button').all(), page.getByRole('button', {name:'Next'})]) {
    365:  assert.equal(await page.locator('.range').getAttribute('data-at-focus'), 'All · Showing 51–51 of 51')
    368:  await filters.nth(1).click()
    369:  assert.equal(await page.locator('.range').innerText(), 'Valid · Showing 1–50 of 51')
    383:  assert(await focused(page.locator('.range')))
    384:  await filters.nth(1).click()
    387:  await filters.first().click()
    392:  await input.fill('AAA-1234')
    405:  await paste('AAA-1000\n'.repeat(550))
    440:          const ready = document.querySelectorAll('tbody').length === 50 &&
    441:            document.querySelector('.filters strong')?.textContent === '10,000' &&
    442:            onScreen(document.querySelector('.filters')) && onScreen(document.querySelector('tbody'))
    471:        const rows = document.querySelectorAll('tbody')
    474:          if (Number(row.querySelector('th').textContent) !== ++line ||
    475:              row.querySelectorAll('.issues .error').length !== errorCount) {
    
    > filesure-cin-checker@0.1.0 test
    > vitest run
    
    
     RUN  v4.1.12 C:/Users/Alma/OneDrive/Desktop/CIN-CHECKER/filesure-cin-checker
    
     ❯ tests/spreadsheet.test.ts (13 tests | 1 failed) 18ms
       × exports only supplied rows and retains their original status, line numbers and issues 8ms
     ❯ tests/batch.test.ts (83 tests | 10 failed) 154ms
       × names the unexpected character in AAA–1234 without repairing it 6ms
       × names the unexpected character in AAA—1234 without repairing it 1ms
       × names the unexpected character in AAA‑1234 without repairing it 1ms
       × names the unexpected character in AAA−1234 without repairing it 1ms
       × names the unexpected character in AAA－1234 without repairing it 1ms
       × explains retained whitespace or Unicode in U62011 KA2020PTC123456 1ms
       × withholds the serial and locates the displaced hyphen in AB-10000 1ms
       × withholds the serial and locates the displaced hyphen in AB-12345 0ms
       × withholds the serial and locates the displaced hyphen in ABCD-000 0ms
       × withholds the serial and locates the displaced hyphen in AAA1-234 0ms
    
    ⎯⎯⎯⎯⎯⎯ Failed Tests 11 ⎯⎯⎯⎯⎯⎯⎯
    
     FAIL  tests/batch.test.ts > names the unexpected character in AAA–1234 without repairing it
    AssertionError: expected 'Position 4 (separator) needs a plain …' to contain 'ASCII hyphen (-)'
    
    Expected: "ASCII hyphen (-)"
    Received: "Position 4 (separator) needs a plain hyphen (-). Found en dash (U+2013)."
    
     ❯ tests/batch.test.ts:31:39
         29|   expect(message).toContain(point)
         30|   expect(message.toLowerCase()).toContain('position ' + position)
         31|   if (position === 4) expect(message).toContain('ASCII hyphen (-)')
           |                                       ^
         32|   if (position === 8) expect(message).toContain('0–9')
         33| })
    
    ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/11]⎯
    
     FAIL  tests/batch.test.ts > names the unexpected character in AAA—1234 without repairing it
    AssertionError: expected 'Position 4 (separator) needs a plain …' to contain 'ASCII hyphen (-)'
    
    Expected: "ASCII hyphen (-)"
    Received: "Position 4 (separator) needs a plain hyphen (-). Found em dash (U+2014)."
    
     ❯ tests/batch.test.ts:31:39
         29|   expect(message).toContain(point)
         30|   expect(message.toLowerCase()).toContain('position ' + position)
         31|   if (position === 4) expect(message).toContain('ASCII hyphen (-)')
           |                                       ^
         32|   if (position === 8) expect(message).toContain('0–9')
         33| })
    
    ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/11]⎯
    
     FAIL  tests/batch.test.ts > names the unexpected character in AAA‑1234 without repairing it
    AssertionError: expected 'Position 4 (separator) needs a plain …' to contain 'ASCII hyphen (-)'
    
    Expected: "ASCII hyphen (-)"
    Received: "Position 4 (separator) needs a plain hyphen (-). Found non-breaking hyphen (U+2011)."
    
     ❯ tests/batch.test.ts:31:39
         29|   expect(message).toContain(point)
         30|   expect(message.toLowerCase()).toContain('position ' + position)
         31|   if (position === 4) expect(message).toContain('ASCII hyphen (-)')
           |                                       ^
         32|   if (position === 8) expect(message).toContain('0–9')
         33| })
    
    ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/11]⎯
    
     FAIL  tests/batch.test.ts > names the unexpected character in AAA−1234 without repairing it
    AssertionError: expected 'Position 4 (separator) needs a plain …' to contain 'ASCII hyphen (-)'
    
    Expected: "ASCII hyphen (-)"
    Received: "Position 4 (separator) needs a plain hyphen (-). Found minus sign (U+2212)."
    
     ❯ tests/batch.test.ts:31:39
         29|   expect(message).toContain(point)
         30|   expect(message.toLowerCase()).toContain('position ' + position)
         31|   if (position === 4) expect(message).toContain('ASCII hyphen (-)')
           |                                       ^
         32|   if (position === 8) expect(message).toContain('0–9')
         33| })
    
    ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/11]⎯
    
     FAIL  tests/batch.test.ts > names the unexpected character in AAA－1234 without repairing it
    AssertionError: expected 'Position 4 (separator) needs a plain …' to contain 'ASCII hyphen (-)'
    
    Expected: "ASCII hyphen (-)"
    Received: "Position 4 (separator) needs a plain hyphen (-). Found full-width hyphen (U+FF0D)."
    
     ❯ tests/batch.test.ts:31:39
         29|   expect(message).toContain(point)
         30|   expect(message.toLowerCase()).toContain('position ' + position)
         31|   if (position === 4) expect(message).toContain('ASCII hyphen (-)')
           |                                       ^
         32|   if (position === 8) expect(message).toContain('0–9')
         33| })
    
    ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/11]⎯
    
     FAIL  tests/batch.test.ts > explains retained whitespace or Unicode in U62011 KA2020PTC123456
    AssertionError: expected 'Enter a 21-character CIN. Received 22…' to contain 'U+0020'
    
    Expected: "U+0020"
    Received: "Enter a 21-character CIN. Received 22 characters. Unexpected space at position 7."
    
     ❯ tests/batch.test.ts:101:34
         99|   expect(row.normalized).toBe(value)
        100|   expect(row.issues).toHaveLength(1)
        101|   expect(row.issues[0]?.message).toContain(point)
           |                                  ^
        102| })
        103| it('only strips ASCII space and tab, retaining raw text, source lines …
    
    ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/11]⎯
    
     FAIL  tests/batch.test.ts > withholds the serial and locates the displaced hyphen in AB-10000
     FAIL  tests/batch.test.ts > withholds the serial and locates the displaced hyphen in AB-12345
    AssertionError: expected 'Move the hyphen (-) to position 4. It…' to match /ASCII hyphen.*position 4/
    
    - Expected:
    /ASCII hyphen.*position 4/
    
    + Received:
    "Move the hyphen (-) to position 4. It is currently at position 3. Received 8 characters."
    
     ❯ tests/batch.test.ts:166:34
        164|   expect(row.kind).toBe('LLPIN')
        165|   expect(row.issues).toMatchObject([{category:'structural', code:'LLPI…
        166|   expect(row.issues[0]?.message).toMatch(/ASCII hyphen.*position 4/)
           |                                  ^
        167|   expect(row.issues[0]?.message).toContain('position ' + actual)
        168|   expect(row.fields.serial).toBeUndefined()
    
    ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/11]⎯
    
     FAIL  tests/batch.test.ts > withholds the serial and locates the displaced hyphen in ABCD-000
     FAIL  tests/batch.test.ts > withholds the serial and locates the displaced hyphen in AAA1-234
    AssertionError: expected 'Move the hyphen (-) to position 4. It…' to match /ASCII hyphen.*position 4/
    
    - Expected:
    /ASCII hyphen.*position 4/
    
    + Received:
    "Move the hyphen (-) to position 4. It is currently at position 5. Received 8 characters."
    
     ❯ tests/batch.test.ts:166:34
        164|   expect(row.kind).toBe('LLPIN')
        165|   expect(row.issues).toMatchObject([{category:'structural', code:'LLPI…
        166|   expect(row.issues[0]?.message).toMatch(/ASCII hyphen.*position 4/)
           |                                  ^
        167|   expect(row.issues[0]?.message).toContain('position ' + actual)
        168|   expect(row.fields.serial).toBeUndefined()
    
    ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/11]⎯
    
     FAIL  tests/spreadsheet.test.ts > exports only supplied rows and retains their original status, line numbers and issues
    AssertionError: expected '"Line","Original","Normalized","Verdi…' to contain '"Invalid under supported rules","Yes"'
    
    - Expected
    + Received
    
    - "Invalid under supported rules","Yes"
    + "Line","Original","Normalized","Verdict","Needs review","Duplicate of line","Entity","Listing","State / Territory","State note","Year","Company type","Industry","Registration","LLPIN serial","Issues"
    + "3"," aaa-0000 ","AAA-0000","Valid format","Yes","1","LLP","Not applicable","Not encoded","","Not encoded","Not applicable","","","0000","Warning · Verify the all-zero LLPIN serial with MCA."
    + "4","U62011ZZ2099FLC000000","U62011ZZ2099FLC000000","Invalid year and code","Yes","","Company","Unlisted","Unresolved","","","Public limited company","62011","000000","","Error · Unrecognised state or territory code ZZ at position 7. Our historical list may be incomplete. Check the code with MCA. | Error · Year 2099 exceeds the current Indian year 2026. | Warning · Published FLC meanings differ. Verify the public limited subtype with MCA. | Warning · Verify the all-zero registration number with MCA."
    +
    
     ❯ tests/spreadsheet.test.ts:47:15
         45|   expect(csv.split('\r\n')[1]).toMatch(/^"3"," aaa-0000 ","AAA-0000","…
         46|   expect(csv).toContain('"0000","Warning · Verify')
         47|   expect(csv).toContain('"Invalid under supported rules","Yes"')
           |               ^
         48|   expect(csv).toMatch(/Error · Unsupported.*Error · Year.*Warning · Pu…
         49| })
    
    ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/11]⎯
    
    
     Test Files  2 failed | 1 passed (3)
          Tests  11 failed | 168 passed (179)
       Start at  23:21:33
       Duration  643ms (transform 358ms, setup 0ms, import 525ms, tests 189ms, environment 0ms)
    
    ✗ (1) • 1.97s

## Activity

    file changes: Completed · 4 changes
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\tests\batch.test.ts
    @@ -30,3 +30,3 @@
       expect(message.toLowerCase()).toContain('position ' + position)
    -  if (position === 4) expect(message).toContain('ASCII hyphen (-)')
    +  if (position === 4) expect(message).toContain('plain hyphen (-)')
       if (position === 8) expect(message).toContain('0–9')
    @@ -165,3 +165,3 @@
       expect(row.issues).toMatchObject([{category:'structural', code:'LLPIN_SEPARATOR', field:'separator'}])
    -  expect(row.issues[0]?.message).toMatch(/ASCII hyphen.*position 4/)
    +  expect(row.issues[0]?.message).toMatch(/Move the hyphen \(-\) to position 4/)
       expect(row.issues[0]?.message).toContain('position ' + actual)
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\tests\browser.mjs
    @@ -12,3 +12,3 @@
     ].join('\n')
    -const trust = 'This tool validates identifier formats and supported encoded values. It does not confirm issuance, registration or current status with the Ministry of Corporate Affairs (MCA). Historical reference coverage may be incomplete.'
    +const trust = 'Format check only. This does not confirm registration or current status with the Ministry of Corporate Affairs (MCA). Historical codes may be missing.'
     const server = await preview({ preview: { host: '127.0.0.1', port: 4173, open: false } })
    @@ -46,2 +46,3 @@
       const entries = page.locator('tbody, .result-card')
    +  const expand = () => entries.locator('button.row-toggle[aria-expanded=false]').evaluateAll(buttons => buttons.forEach(button => button.click()))
       const filters = page.locator('.filters button')
    @@ -115,4 +116,3 @@
         assert.equal(await countText(), '11 identifiers')
    -    assert.equal(await entries.count(), 0)
    -    await check.click()
    +    assert.equal(await entries.count(), 11)
         await page.locator('#results-heading:focus').waitFor()
    @@ -125,8 +125,10 @@
         assert.equal(await page.locator('thead th[scope=col]').count(), width >= 960 ? 8 : 0)
    +    assert.equal(await entries.locator('.anatomy').count(), 0)
    +    assert.match(await entries.nth(4).innerText(), /Add a hyphen/)
    +    await layout()
    +    await shot('results-' + width)
    +    await expand()
         assert.equal(await page.locator('article dt').count(), width >= 960 ? 0 : 55)
         assert.deepEqual(await counts(), ['11','8','3','3','1'])
    -    assert.equal(await entries.locator('.field-source').count(), 3)
    -    for (const i of [4, 8, 10]) {
    -      assert.match(await entries.nth(i).locator('.field-source').innerText(), /fields from input only.*Unverified/)
    -    }
    +    assert.match(await entries.nth(8).locator('.field-source').innerText(), /Decoded from the input only/)
         assert.equal(await page.locator('#totals').textContent(), '11 checked, 8 valid, 3 invalid, 3 need review, 1 duplicate.')
    @@ -138,4 +140,4 @@
         assert.match(await entries.nth(2).innerText(), /Duplicate of line 1/)
    -    assert.match(await entries.nth(4).innerText(), /Insert an ASCII hyphen/)
    -    assert.match(await entries.nth(8).innerText(), /Invalid under supported rules/)
    +    assert.match(await entries.nth(4).innerText(), /Add a hyphen.*position 4/)
    +    assert.match(await entries.nth(8).innerText(), /Unrecognised code/)
         assert.match(await entries.nth(9).innerText(), /Needs review/)
    @@ -150,3 +152,3 @@
         await layout()
    -    await shot('results-' + width)
    +    await shot('expanded-' + width)
         await page.keyboard.press('Tab')
    @@ -180,2 +182,3 @@
       await check.click()
    +  await expand()
       assert.deepEqual(await counts(), ['4','1','3','1','0'])
    @@ -188,4 +191,4 @@
       assert.equal(await entries.count(), 1)
    -  assert.match(await entries.first().innerText(), /Invalid under supported rules/)
    -  await input.fill('AAA-1234')
    +  assert.match(await entries.first().innerText(), /Invalid year and code/)
    +  await input.fill('AAA-1234\nAAA-2020')
       await check.click()
    @@ -194,3 +197,3 @@
       await page.getByRole('button', { name: 'Show all results' }).click()
    -  assert.equal(await entries.count(), 1)
    +  assert.equal(await entries.count(), 2)
       console.log('Overlapping warnings, ordered issues, raw text, historical notes and empty filter passed')
    @@ -205,2 +208,3 @@
         assert.equal(await entries.count(), expected[0])
    +    await expand()
         await layout()
    @@ -219,3 +223,3 @@
         assert.match((await messages(2))[0], /Received 1 character\./)
    -    assert.match((await messages(3))[0], /ASCII hyphen.*en dash/)
    +    assert.match((await messages(3))[0], /plain hyphen.*en dash/)
         assert.match((await messages(4))[0], /0–9.*full-width digit/)
    @@ -236,5 +240,9 @@
         assert.equal((await entries.nth(1).innerText()).match(/Not encoded/g)?.length, 2)
    +    const original = await input.inputValue()
         await load.click()
    -    assert.equal(await entries.count(), 0)
    +    assert.equal(await entries.count(), 11)
         assert.equal(await input.inputValue(), sample)
    +    await page.getByRole('button', {name:'Back to my list'}).click()
    +    assert.equal(await input.inputValue(), original)
    +    assert.equal(await entries.count(), 3)
     
    @@ -249,3 +257,3 @@
         const domain = await entries.first().innerText()
    -    for (const label of ['Company','Unlisted','Industry 12345','Registration 123456','Invalid under supported rules','Unavailable']) {
    +    for (const label of ['Company','Unlisted','Industry 12345','Registration 123456','Invalid year and code','Unavailable']) {
           assert(domain.includes(label), label)
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\tests\scan.mjs
    @@ -63,4 +63,8 @@
        await p.click('.sample')
    -   await p.click('.primary')
        await scan(width+' sample')
    +   await p.click('.row-toggle')
    +   await scan(width+' expanded')
    +   await p.click('.row-edit')
    +   await scan(width+' editor')
    +   await p.keyboard.press('Escape')
        await contrast(p)
    @@ -76,3 +80,6 @@
        }
    -   await p.fill('textarea','AAA-0000')
    +   await p.fill('#identifiers','AAA-0000')
    +   await p.click('.primary')
    +   await scan(width+' single')
    +   await p.fill('#identifiers','AAA-0000\nAAA-1234')
        await p.click('.primary')
    @@ -83,4 +90,4 @@
        await p.setViewportSize({width,height:900})
    +   await p.click('.clear')
        await p.click('.sample')
    -   await p.click('.primary')
        console.log('contrast',width)
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\tests\spreadsheet.test.ts
    @@ -46,4 +46,4 @@
       expect(csv).toContain('"0000","Warning · Verify')
    -  expect(csv).toContain('"Invalid under supported rules","Yes"')
    -  expect(csv).toMatch(/Error · Unsupported.*Error · Year.*Warning · Published.*Warning · Verify/)
    +  expect(csv).toContain('"Invalid year and code","Yes"')
    +  expect(csv).toMatch(/Error · Unrecognised.*Error · Year.*Warning · Published.*Warning · Verify/)
     })

## Activity

    $ Set-Location filesure-cin-checker; npm.cmd test; npm.cmd run build
    
    > filesure-cin-checker@0.1.0 test
    > vitest run
    
    
     RUN  v4.1.12 C:/Users/Alma/OneDrive/Desktop/CIN-CHECKER/filesure-cin-checker
    
     ❯ tests/batch.test.ts (83 tests | 1 failed) 138ms
       × explains retained whitespace or Unicode in U62011 KA2020PTC123456 6ms
    
    ⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
    
     FAIL  tests/batch.test.ts > explains retained whitespace or Unicode in U62011 KA2020PTC123456
    AssertionError: expected 'Enter a 21-character CIN. Received 22…' to contain 'U+0020'
    
    Expected: "U+0020"
    Received: "Enter a 21-character CIN. Received 22 characters. Unexpected space at position 7."
    
     ❯ tests/batch.test.ts:101:34
         99|   expect(row.normalized).toBe(value)
        100|   expect(row.issues).toHaveLength(1)
        101|   expect(row.issues[0]?.message).toContain(point)
           |                                  ^
        102| })
        103| it('only strips ASCII space and tab, retaining raw text, source lines …
    
    ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
    
    
     Test Files  1 failed | 2 passed (3)
          Tests  1 failed | 178 passed (179)
       Start at  23:22:09
       Duration  568ms (transform 327ms, setup 0ms, import 476ms, tests 165ms, environment 0ms)
    
    
    > filesure-cin-checker@0.1.0 build
    > npm run typecheck && vite build
    
    
    > filesure-cin-checker@0.1.0 typecheck
    > tsc --noEmit
    
    vite v7.3.8 building client environment for production...
    transforming...
    ✓ 45 modules transformed.
    rendering chunks...
    computing gzip size...
    dist/index.html                   0.92 kB │ gzip:  0.48 kB
    dist/assets/index-BM4k-Vcs.css   23.50 kB │ gzip:  5.48 kB
    dist/assets/index-DzWgugcq.js   268.97 kB │ gzip: 85.23 kB
    ✓ built in 916ms
    ✓ • 5.48s

## Activity

    file changes: Completed · 2 changes
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\src\domain\validateIdentifier.ts
    @@ -97,3 +97,3 @@
         const unexpected = chars[bad]
    -    const extra = unexpected ? ' Unexpected ' + (unexpected === ' ' ? 'space' : observed(unexpected)) +
    +    const extra = unexpected ? ' Unexpected ' + (unexpected === ' ' ? 'space (U+0020)' : observed(unexpected)) +
           ' at position ' + (bad + 1) + '.' : ''
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\tests\batch.test.ts
    @@ -6,2 +6,8 @@
     
    +it('explains how to replace a company name with an identifier', () => {
    +  const row = check('Reliance Industries Limited')
    +  expect(row.issues[0]?.message).toMatch(/company name.*21-character CIN.*LLPIN.*AAA-1234/)
    +  expect(row.issues[0]?.message).not.toContain('U+0020')
    +})
    +
     it('keeps listing and company type independent in the FileSure illustration', () => {

## Activity

    $ Set-Location filesure-cin-checker; npm.cmd run test:browser
    
    > filesure-cin-checker@0.1.0 test:browser
    > node tests/browser.mjs
    
    Browser 159.0.8154.113
    Initial local requests /, fonts/geist.woff2, fonts/geist-mono.woff2, assets/index-DzWgugcq.js, assets/index-BM4k-Vcs.css, checker.svg
    Initial, focus order, keyboard submit, blank, Unicode and clear passed
    1440px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    1024px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    960px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    768px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    390px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    360px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    Overlapping warnings, ordered issues, raw text, historical notes and empty filter passed
    360px: release fixtures B–E and invisible suffixes passed
    1440px: release fixtures B–E and invisible suffixes passed
    Duplicate filtering, local CSV, aligned copy and clipboard fallback passed
    Duplicates, source lines, 50/51, keyboard paging, filter reset and final-page edit passed
    Large paste followed by select-all and deletion cleared the submitted value
    10,000 valid CINs: Check to settled first page in ms [ 59.5, 61.1, 51.2 ]
    valid: all 200 pages verified in order
    10,000 malformed CINs: Check to settled first page in ms [ 65.6, 64.3, 63.4 ]
    malformed: all 200 pages verified in order
    Unexpected or post-load requests: 0
    No action requests, console output, page errors, URL changes or browser storage. Reload empty.
    ✓ • 23.14s

## Activity

    file changes: Completed · 1 changes
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\tests\browser.mjs
    @@ -104,2 +104,78 @@
     
    +  const dialog = page.getByRole('dialog')
    +  const lineInput = dialog.getByRole('textbox')
    +  const save = dialog.getByRole('button', {name: 'Save and recheck'})
    +  const editLine = line => page.getByRole('button', {name: 'Edit line ' + line, exact: true})
    +  for (const width of [360, 1440]) {
    +    await page.setViewportSize({width, height:800})
    +    const draft = '  aaa-1234  \n\nAAA1234\n'
    +    await input.fill(draft)
    +    await load.click()
    +    assert.equal(await entries.count(), 11)
    +    await page.getByRole('button', {name:'Back to my list'}).click()
    +    assert.equal(await input.inputValue(), draft)
    +    assert.equal(await entries.count(), 0)
    +    assert(await focused(input))
    +    await input.fill('AAA1234')
    +    await check.click()
    +    assert.equal(await filters.count(), 0)
    +    assert.equal(await page.locator('.trust p').innerText(), trust)
    +    const issue = page.locator('.result-card .issues')
    +    assert(await issue.evaluate(el => el.getBoundingClientRect().bottom <= innerHeight))
    +    assert.match(await issue.innerText(), /Add a hyphen/)
    +    await layout()
    +    await editLine(1).click()
    +    assert(await focused(lineInput))
    +    await lineInput.fill('AAA-1234')
    +    await page.keyboard.press('Escape')
    +    assert.equal(await input.inputValue(), 'AAA1234')
    +    assert(await focused(editLine(1)))
    +    await editLine(1).click()
    +    for (const invalid of [' ', 'AAA-1234\nBBB-4321']) {
    +      await lineInput.fill(invalid)
    +      await save.click()
    +      assert(await dialog.getByRole('alert').isVisible())
    +      assert.equal(await input.inputValue(), 'AAA1234')
    +    }
    +    await lineInput.fill('AAA-1234')
    +    await lineInput.press('Enter')
    +    assert.equal(await input.inputValue(), 'AAA-1234')
    +    assert.equal(await dialog.count(), 0)
    +    assert.match(await entries.first().innerText(), /Valid format/)
    +    assert.equal(await entries.locator('.anatomy').count(), 1)
    +    await entries.locator('.row-toggle').click()
    +    assert.equal(await entries.locator('.anatomy').count(), 0)
    +    await input.fill(['', ...Array(51).fill('AAA-1111'), 'AAA1234', ''].join('\n'))
    +    await check.click()
    +    assert(await page.locator('.pagination').evaluate(el => el.getBoundingClientRect().bottom <= innerHeight))
    +    await page.getByRole('button', {name:'Next'}).click()
    +    await editLine(53).click()
    +    assert.equal(await lineInput.inputValue(), 'AAA1234')
    +    await lineInput.fill('AAA-1111')
    +    await save.click()
    +    assert.equal(await input.inputValue(), '\n' + 'AAA-1111\n'.repeat(52))
    +    assert.equal(await page.locator('.range').innerText(), 'All · Showing 51–52 of 52')
    +    assert.deepEqual(await counts(), ['52','52','0','0','51'])
    +    assert.match(await entries.last().innerText(), /Duplicate of line 2/)
    +    await filters.last().click()
    +    await page.getByRole('button', {name:'Next'}).click()
    +    await editLine(53).click()
    +    await lineInput.fill('AAA-1112')
    +    await save.click()
    +    assert.match(await page.locator('.update').innerText(), /Line 53 updated.*no longer matches/)
    +    assert.equal(await page.locator('.range').innerText(), 'Duplicates · Showing 1–50 of 50')
    +    await input.fill(draft)
    +    await check.click()
    +    await filters.nth(2).click()
    +    await editLine(3).click()
    +    await lineInput.fill('AAA-1234')
    +    await save.click()
    +    assert.equal(await input.inputValue(), '  aaa-1234  \n\nAAA-1234\n')
    +    assert.deepEqual(await counts(), ['2','2','0','0','1'])
    +    assert.equal(await entries.count(), 0)
    +    assert(await page.locator('.no-matches').isVisible())
    +    await clear.click()
    +    console.log(width + 'px: protected input, single results, dialog edits, filters and duplicate recount passed')
    +  }
    +
       for (const [width, height] of [[1440,900], [1024,768], [960,900], [768,1024], [390,844], [360,800]]) {

## Activity

    $ Set-Location filesure-cin-checker; npm.cmd test; npm.cmd run build
    
    > filesure-cin-checker@0.1.0 test
    > vitest run
    
    
     RUN  v4.1.12 C:/Users/Alma/OneDrive/Desktop/CIN-CHECKER/filesure-cin-checker
    
    
     Test Files  3 passed (3)
          Tests  180 passed (180)
       Start at  23:23:01
       Duration  554ms (transform 317ms, setup 0ms, import 487ms, tests 164ms, environment 0ms)
    
    
    > filesure-cin-checker@0.1.0 build
    > npm run typecheck && vite build
    
    
    > filesure-cin-checker@0.1.0 typecheck
    > tsc --noEmit
    
    vite v7.3.8 building client environment for production...
    transforming...
    ✓ 45 modules transformed.
    rendering chunks...
    computing gzip size...
    dist/index.html                   0.92 kB │ gzip:  0.48 kB
    dist/assets/index-BM4k-Vcs.css   23.50 kB │ gzip:  5.48 kB
    dist/assets/index-C-kslcCm.js   268.98 kB │ gzip: 85.24 kB
    ✓ built in 865ms
    ✓ • 5.38s

## Activity

    $ Set-Location filesure-cin-checker; npm.cmd run test:browser
    
    > filesure-cin-checker@0.1.0 test:browser
    > node tests/browser.mjs
    
    Browser 159.0.8154.113
    Initial local requests /, fonts/geist.woff2, fonts/geist-mono.woff2, assets/index-C-kslcCm.js, assets/index-BM4k-Vcs.css, checker.svg
    Initial, focus order, keyboard submit, blank, Unicode and clear passed
    node:internal/modules/run_main:107
        triggerUncaughtException(
        ^
    
    AssertionError [ERR_ASSERTION]: The expression evaluated to a falsy value:
    
      assert(await focused(editLine(1)))
    
        at file:///C:/Users/Alma/OneDrive/Desktop/CIN-CHECKER/filesure-cin-checker/tests/browser.mjs:132:5 {
      generatedMessage: true,
      code: 'ERR_ASSERTION',
      actual: false,
      expected: true,
      operator: '==',
      diff: 'simple'
    }
    
    Node.js v24.9.0
    ✗ (1) • 3.03s

## Activity

    $ Set-Location filesure-cin-checker; @'
        import {chromium} from 'playwright'
        import {preview} from 'vite'
        const server=await preview({preview:{host:'127.0.0.1',port:4191}})
        const b=await chromium.launch({channel:'chrome'})
        try {
         for (const width of [1366,960,360,320]){
         const p=await b.newPage({viewport:{width,height:width>800?850:800}})
         p.setDefaultTimeout(4000)
         await p.goto(server.resolvedUrls.local[0],{waitUntil:'networkidle'})
         const shot=async name=>{
          await p.waitForTimeout(120)
          const overflow=await p.evaluate(()=>[...document.querySelectorAll('html,.intro *:not(.sr-only),.results *:not(.sr-only)')].filter(n=>n.clientWidth && n.scrollWidth>n.clientWidth+1).map(e=>e.className).slice(0,8))
          if(overflow.length) console.log(width,name,overflow)
          if(width!==960)await p.screenshot({path:'test-results/ux-'+width+'-new-'+name+'.png'})
         }
         await shot('home')
         await p.click('button.sample')
         await shot('batch')
         await p.click('button[aria-label="Edit line 6"]')
         await shot('edit')
         await p.keyboard.press('Escape')
         await p.fill('#identifiers','AAA1234')
         await p.click('button.primary')
         await shot('single')
         console.log(width,'issue ends', await p.locator('.result-card .issues').evaluate(el=>el.getBoundingClientRect().bottom))
         await p.fill('#identifiers',Array(52).fill('AAA-1111').concat('AAA1234').join('\n'))
         await p.click('button.primary')
         await shot('long')
         await p.locator('button[aria-label="Edit line 33"]').scrollIntoViewIfNeeded()
         await p.getByRole('button',{name:'Next'}).click()
         await shot('last')
         console.log(width,await p.evaluate(()=>['.range','.pagination','tbody,.result-card'].map(s=>document.querySelector(s)?.getBoundingClientRect().top)))
         await p.close()
         }
        }finally {await b.close();await server.close()}
        '@ | node --input-type=module
    1366 issue ends 248.09375
    1366 [ 98.578125, 87.875, 182.03125 ]
    960 issue ends 248.28125
    960 [ 98.90625, 88.203125, 182.359375 ]
    360 issue ends 262.15625
    360 [ 84.34375, 110.921875, 159.921875 ]
    320 issue ends 261.890625
    320 [ 83.65625, 110.234375, 159.234375 ]
    ✓ • 9.15s

## Activity

    Viewed image C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\test-results\ux-360-new-single.png

## Activity

    Viewed image C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\test-results\ux-360-new-long.png

## Activity

    Viewed image C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\test-results\ux-360-new-edit.png

## Activity

    Viewed image C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\test-results\ux-1366-new-batch.png

## Activity

    file changes: Completed · 2 changes
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\src\App.tsx
    @@ -54,2 +54,3 @@
       function clear() {
    +    setSaved(null)
         edit('')
    @@ -158,3 +159,3 @@
                   </div>
    -              {saved && <p className="sample-note">Your original list is kept in this tab. Restore list replaces these sample edits.</p>}
    +              {saved && <p className="sample-note">Your original list is safe in this tab. Restore list brings it back. Clear all removes both lists.</p>}
                   <textarea id="identifiers" ref={input} value={text} spellCheck={false} onPaste={pasteBatch}
    @@ -169,3 +170,3 @@
                     <button type="button" className="clear" onClick={clear}>
    -                  <Icon name="clear" /> Clear
    +                  <Icon name="clear" /> {saved ? 'Clear all' : 'Clear'}
                     </button>
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\src\LineEditor.tsx
    @@ -1,2 +1,2 @@
    -import { useEffect, useRef, useState, type FormEvent } from 'react'
    +import { useLayoutEffect, useRef, useState, type FormEvent } from 'react'
     import type { BatchRow } from './domain/processBatch'
    @@ -11,7 +11,11 @@
     
    -  useEffect(() => {
    +  useLayoutEffect(() => {
         const modal = dialog.current!
    +    const trigger = document.activeElement
         modal.showModal()
         input.current?.focus()
    -    return () => modal.close()
    +    return () => {
    +      modal.close()
    +      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true })
    +    }
       }, [])

## Activity

    $ Set-Location filesure-cin-checker; npm.cmd run build
    
    > filesure-cin-checker@0.1.0 build
    > npm run typecheck && vite build
    
    
    > filesure-cin-checker@0.1.0 typecheck
    > tsc --noEmit
    
    vite v7.3.8 building client environment for production...
    transforming...
    ✓ 45 modules transformed.
    rendering chunks...
    computing gzip size...
    dist/index.html                   0.92 kB │ gzip:  0.48 kB
    dist/assets/index-BM4k-Vcs.css   23.50 kB │ gzip:  5.48 kB
    dist/assets/index-gMwtu0LX.js   269.11 kB │ gzip: 85.29 kB
    ✓ built in 880ms
    ✓ • 3.59s

## Activity

    Viewed image C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\test-results\ux-1366-new-home.png

## Activity

    Viewed image C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\test-results\ux-320-new-long.png

## Activity

    Viewed image C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\test-results\ux-360-new-last.png

## Activity

    $ Set-Location filesure-cin-checker; node tests/scan.mjs
    1440 empty {"axe":"4.11.1","pass":42,"review":["color-contrast"],"violations":[]}
    1440 error {"axe":"4.11.1","pass":42,"review":["color-contrast"],"violations":[]}
    1440 sample {"axe":"4.11.1","pass":48,"review":["color-contrast"],"violations":[]}
    1440 expanded {"axe":"4.11.1","pass":48,"review":["color-contrast"],"violations":[]}
    1440 editor {"axe":"4.11.1","pass":20,"review":["color-contrast"],"violations":[]}
    normal 323 BDI.identifier 2.495 below 1
    [ [ 'BDI.identifier', '2.50' ] ]
    large 7 SPAN. 3.455 below 0
    []
    min control height 25.15625
    rendered fg/bg [
      [ '.primary', '14px', 'rgb(255, 255, 255)', 'rgb(134, 77, 148)' ],
      [ 'h1 span', '36px', 'rgb(168, 96, 185)', 'rgba(0, 0, 0, 0)' ],
      [ '.success', '12px', 'rgb(21, 128, 61)', 'rgb(236, 253, 243)' ],
      [ '.error', '12px', 'rgb(185, 28, 28)', 'rgb(254, 242, 242)' ],
      [ '.warning', '12px', 'rgb(167, 87, 7)', 'rgb(255, 246, 237)' ],
      [ '#hint', '13px', 'rgb(107, 110, 120)', 'rgba(0, 0, 0, 0)' ],
      [ 'textarea', '14px', 'rgb(25, 40, 57)', 'rgb(255, 255, 255)' ],
      [
        '.filters [aria-pressed=true]',
        '14px',
        'rgb(134, 77, 148)',
        'rgb(246, 239, 248)'
      ]
    ]
    AX [
      [ 'status', '', undefined, 'polite' ],
      [ 'status', '', undefined, 'polite' ],
      [ 'status', '', undefined, 'polite' ],
      [
        'table',
        'Checked identifiers by source line',
        undefined,
        undefined
      ],
      [
        'textbox',
        'Enter identifiers',
        'One CIN or LLPIN per line',
        undefined
      ],
      [ 'status', '', undefined, undefined ],
      [ 'StaticText', 'Enter identifiers', undefined, undefined ],
      [ 'InlineTextBox', 'Enter identifiers', undefined, undefined ]
    ]
    1440 single {"axe":"4.11.1","pass":44,"review":["color-contrast"],"violations":[]}
    1440 no matches {"axe":"4.11.1","pass":44,"review":["color-contrast"],"violations":[]}
    360 empty {"axe":"4.11.1","pass":43,"review":["color-contrast"],"violations":[]}
    360 error {"axe":"4.11.1","pass":43,"review":["color-contrast"],"violations":[]}
    360 sample {"axe":"4.11.1","pass":44,"review":["color-contrast"],"violations":[]}
    360 expanded {"axe":"4.11.1","pass":44,"review":["color-contrast"],"violations":[]}
    360 editor {"axe":"4.11.1","pass":20,"review":[],"violations":[]}
    normal 323 SPAN.success 4.755 below 0
    []
    large 9 SPAN. 3.440 below 0
    []
    min control height 30.578125
    360 single {"axe":"4.11.1","pass":44,"review":["color-contrast"],"violations":[]}
    360 no matches {"axe":"4.11.1","pass":44,"review":["color-contrast"],"violations":[]}
    contrast 390
    normal 284 SPAN.success 4.755 below 0
    []
    large 9 SPAN. 3.406 below 0
    []
    contrast 768
    normal 254 SPAN. 4.741 below 0
    []
    large 7 SPAN. 3.440 below 0
    []
    contrast 1024
    normal 326 SPAN.success 4.755 below 0
    []
    large 7 SPAN. 3.501 below 0
    []
    ✓ • 7.50s

## Activity

    $ Set-Location filesure-cin-checker; Get-Content -Encoding utf8 src/ResultsList.tsx; Get-Content -Encoding utf8 src/Content.tsx | Select-Object -Skip 37 -First 49; git diff --stat -- src tests; Get-Content -Encoding utf8 tests/scan.mjs | Select-Object -First 45
    import { useState, useSyncExternalStore } from 'react'
    import { entities, statusOf, verdictOf, type BatchRow as Row } from './domain/processBatch'
    import { Anatomy, segmentsFor } from './Anatomy'
    import { Icon } from './Icon'
    const columns = ['Entity', 'Listing', 'State / Territory', 'Year', 'Company type']
    const narrow = window.matchMedia('(max-width: 959px)')
    function subscribe(change: () => void) {
      narrow.addEventListener('change', change)
      return () => narrow.removeEventListener('change', change)
    }
    
    function Identifier({ row }: { row: Row }) {
      const { valid } = statusOf(row)
      // Bound the raw preview too, including lines padded with thousands of tabs.
      const clipped = row.original.length > 80 && Array.from(row.original.slice(0, 162)).length > 80
      return <>
        <bdi className="identifier" dir="ltr">{valid ? row.normalized : clipped ? row.preview : row.original}</bdi>
        {!valid && clipped && <small>Normalized preview · {row.length} {row.length === 1 ? 'character' : 'characters'}</small>}
      </>
    }
    
    function Status({ row }: { row: Row }) {
      const { valid, needsReview } = statusOf(row)
      return <div className="badges">
        <span className={valid ? 'success' : 'error'}>
          <Icon name={valid ? 'check' : 'error'} />
          {verdictOf(row)}
        </span>
        {needsReview && <span className="warning"><Icon name="warning" /> Needs review</span>}
        {row.duplicateOf !== undefined && <span className="duplicate">
          <Icon name="copy" /> Duplicate of line {row.duplicateOf}
        </span>}
      </div>
    }
    
    export function Issues({ row }: { row: Row }) {
      return <ul className="issues" aria-label={'Issues on line ' + row.lineNumber}>
        {row.issues.map((issue, index) => {
          const warning = issue.category === 'warning'
          return <li className={warning ? 'warning' : 'error'} key={index}>
            <Icon name={warning ? 'warning' : 'error'} />
            <span><strong>{warning ? 'Warning' : 'Error'}</strong> · {issue.message}</span>
          </li>
        })}
      </ul>
    }
    
    function hasAlignedFields(row: Row) {
      // A length or separator fault shifts every boundary after it, so the slices would
      // label the wrong characters. Show segments only when the boundaries are trustworthy.
      return row.kind !== 'UNKNOWN' && !row.issues.some(issue =>
        issue.category === 'structural' && (issue.field === 'identifier' || issue.field === 'separator'))
    }
    
    type Edit = (row: Row) => void
    
    function ResultRow({ row, mobile, single, onEdit }: { row: Row, mobile: boolean, single: boolean, onEdit: Edit }) {
      const { fields, lineNumber } = row
      const [expanded, setExpanded] = useState(single)
      const aligned = hasAlignedFields(row)
      const segments = expanded && aligned ? segmentsFor(row.normalized, row.kind, row.issues) : null
      const details = [entities[row.kind], fields.listing, fields.state, fields.year, fields.companyType]
        .map((value, index) => ({
          label: columns[index],
          content: <>{value ?? 'Unavailable'}{index === 2 && fields.stateNote && <small>{fields.stateNote}</small>}</>,
        }))
    
      const edit = <button className="row-edit" type="button" aria-label={'Edit line ' + lineNumber}
        onClick={() => onEdit(row)}><Icon name="edit" size={14} /> Edit</button>
      const hasExtra = fields.industry || fields.serial || fields.registration || aligned
      const toggle = (mobile || hasExtra) && <button type="button" className="row-toggle"
        aria-expanded={expanded} aria-label={(expanded ? 'Hide details' : 'Show details') + ' for line ' + lineNumber}
        onClick={() => setExpanded(!expanded)}>
        {expanded ? 'Hide details' : 'Show details'} <Icon name="chevron" size={15} />
      </button>
      const extra = <>
        {!statusOf(row).valid && row.kind !== 'UNKNOWN' &&
          <p className="field-source">Decoded from the input only. Check these details before using them.</p>}
        <div className="extra-fields">
          {fields.industry && <span>Industry <code>{fields.industry}</code></span>}
          {fields.registration && <span>Registration <code>{fields.registration}</code></span>}
          {fields.serial && <span>Serial <code>{fields.serial}</code></span>}
        </div>
        {segments && <Anatomy segments={segments} lineNumber={lineNumber} />}
      </>
      if (mobile) return <article className="result-card">
        <div className="card-title"><h3>Line {lineNumber}</h3><Status row={row} /></div>
        <Identifier row={row} />
        {row.issues.length > 0 && <Issues row={row} />}
        <div className="row-actions">{edit}{toggle}</div>
        {expanded && <>
          <dl>{details.map(({ label, content }) =>
            <div key={label}><dt>{label}</dt><dd>{content}</dd></div>
          )}</dl>
          {extra}
        </>}
      </article>
    
      return <tbody>
        <tr>
          <th scope="row">{lineNumber}</th>
          <td><Identifier row={row} /><div className="row-actions">{edit}{toggle}</div></td>
          <td><Status row={row} /></td>
          {details.map(({ label, content }) => <td key={label}>{content}</td>)}
        </tr>
        {row.issues.length > 0 && <tr><td colSpan={8}><Issues row={row} /></td></tr>}
        {expanded && <tr className="anatomy-row"><td colSpan={8}>{extra}</td></tr>}
      </tbody>
    }
    
    export function ResultsList({ rows, single, onEdit }: { rows: Row[], single: boolean, onEdit: Edit }) {
      const mobile = useSyncExternalStore(subscribe, () => narrow.matches) || single
      const entries = rows.map(row => <ResultRow key={row.lineNumber} row={row} mobile={mobile} single={single} onEdit={onEdit} />)
      if (mobile) return <div className="cards">{entries}</div>
      return <div className="table-wrapper">
        <table>
          <caption className="sr-only">Checked identifiers by source line</caption>
          <thead><tr>
            {['Line', 'Identifier', 'Status', ...columns].map(label => <th key={label} scope="col">{label}</th>)}
          </tr></thead>
          {entries}
        </table>
      </div>
    }
    
    /* ------------------------------------------------------------- what you get */
    
    const benefits = [
      {
        icon: 'list' as const, title: 'A whole column at once',
        body: 'Paste straight from a spreadsheet, one identifier per line. Every line comes back with its original line number, so you can walk the results and your source side by side.',
      },
      {
        icon: 'segments' as const, title: 'Each field, pulled apart',
        body: 'Listing flag, industry code, state or territory, year of incorporation, company type and registration number — read out of the identifier and labelled, for CINs and LLPINs alike.',
      },
      {
        icon: 'scan' as const, title: 'Errors you can act on',
        body: 'Not just “invalid”. The exact position, what was expected there and what was found instead — including invisible characters that survive a copy and paste.',
      },
      {
        icon: 'pin' as const, title: 'Historical codes kept',
        body: 'Jurisdiction codes retired or renamed over the years still resolve: UR and UT, OR and OD, CT and CG, TS and TG, plus the merged Dadra and Nagar Haveli and Daman and Diu.',
      },
      {
        icon: 'warning' as const, title: 'Honest uncertainty',
        body: 'Where published sources disagree or a code is ambiguous, the result says so and asks you to confirm with the MCA instead of guessing a confident answer.',
      },
      {
        icon: 'lock' as const, title: 'Nothing leaves the page',
        body: 'All checking happens in your browser. No upload, no account, no logging, no analytics on what you paste, and nothing kept after you close the tab.',
      },
    ]
    
    export function WhatYouGet() {
      return <section className="band" id="what-you-get" aria-labelledby="what-you-get-title">
        <div className="shell">
          <p className="caps rust">What you get</p>
          <h2 id="what-you-get-title">Every identifier, read field by field</h2>
          <p className="lede">
            A CIN carries six pieces of information and an LLPIN three. This reads them out, checks
            each one against the rules, and tells you precisely where a line goes wrong.
          </p>
          <ul className="cards-grid">
            {benefits.map(item =>
              <li key={item.title} className="feature">
                <span className="feature-icon"><Icon name={item.icon} /></span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            )}
          </ul>
        </div>
    warning: in the working copy of 'filesure-cin-checker/src/App.tsx', LF will be replaced by CRLF the next time Git touches it
    warning: in the working copy of 'filesure-cin-checker/src/Icon.tsx', LF will be replaced by CRLF the next time Git touches it
    warning: in the working copy of 'filesure-cin-checker/src/domain/processBatch.ts', LF will be replaced by CRLF the next time Git touches it
    warning: in the working copy of 'filesure-cin-checker/src/domain/validateIdentifier.ts', LF will be replaced by CRLF the next time Git touches it
    warning: in the working copy of 'filesure-cin-checker/tests/batch.test.ts', LF will be replaced by CRLF the next time Git touches it
    warning: in the working copy of 'filesure-cin-checker/tests/scan.mjs', LF will be replaced by CRLF the next time Git touches it
    warning: in the working copy of 'filesure-cin-checker/tests/spreadsheet.test.ts', LF will be replaced by CRLF the next time Git touches it
     filesure-cin-checker/src/App.tsx                   |  83 +++++++++++----
     filesure-cin-checker/src/Content.tsx               |   6 +-
     filesure-cin-checker/src/Icon.tsx                  |   1 +
     filesure-cin-checker/src/Results.tsx               | 111 ++++++++++++++------
     filesure-cin-checker/src/ResultsList.tsx           |  64 +++++++-----
     filesure-cin-checker/src/domain/processBatch.ts    |   6 +-
     .../src/domain/validateIdentifier.ts               |  25 +++--
     filesure-cin-checker/src/styles.css                |  78 ++++++++++++--
     filesure-cin-checker/tests/batch.test.ts           |  10 +-
     filesure-cin-checker/tests/browser.mjs             | 116 ++++++++++++++++++---
     filesure-cin-checker/tests/scan.mjs                |  13 ++-
     filesure-cin-checker/tests/spreadsheet.test.ts     |   4 +-
     12 files changed, 392 insertions(+), 125 deletions(-)
    import {chromium} from 'playwright'
    import { preview } from 'vite'
    import bundle from '../node_modules/playwright-core/lib/utilsBundle.js'
    const lum = ([r,g,b]) => [r,g,b].reduce((sum,byte,i) => {
      const x = byte/255
      return sum+[0.2126,0.7152,0.0722][i]*(x<=.04045? x/12.92 : ((x+.055)/1.055)**2.4)
    },0)
    async function contrast(p) {
      await p.mouse.move(0,0)
      await p.evaluate(async()=>{ await document.fonts.ready; window.scrollTo(0,0); await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))) })
      const rects=await p.evaluate(()=>{
        const items=[]
        const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
        let node
        while(node=walk.nextNode()){
          const el=node.parentElement
          if(!node.textContent.trim() || el.closest('.sr-only,script,style,textarea'))continue
          const range=new Range()
          range.selectNodeContents(node)
          const style=getComputedStyle(el)
          for(const {x,y,width,height} of range.getClientRects()){
            if(width>0 && height>0)items.push({x:x+scrollX,y:y+scrollY,width,height,large:parseFloat(style.fontSize)>=24,
               color:style.color.match(/\d+/g).map(Number),label:el.tagName+'.'+el.className})
          }
        }
        return items
      })
      const {width,data}=bundle.PNG.sync.read(await p.screenshot({fullPage:true,style:'*{-webkit-text-fill-color:transparent!important}'}))
      for(const r of rects){
        const fg=lum(r.color)
        r.ratio=22
        for(let x=Math.ceil(r.x);x<Math.floor(r.x+r.width);x++)for(let y=Math.ceil(r.y);y<Math.floor(r.y+r.height);y++){
          const pos=4*(x+width*y)
          const bg=lum(data.subarray(pos,pos+3))
          r.ratio=Math.min(r.ratio,(Math.max(fg,bg)+.05)/(Math.min(fg,bg)+.05))
        }
      }
      for(const large of [false,true]) {
        const sorted=rects.filter(r=>r.large===large).sort((a,b)=>a.ratio-b.ratio)
        console.log(large?'large':'normal',sorted.length,sorted[0].label,sorted[0].ratio.toFixed(3),'below',sorted.filter(r=>r.ratio<(large?3:4.5)).length)
        console.log(sorted.filter(r=>r.ratio<(large?3:4.5)).map(r=>[r.label,r.ratio.toFixed(2)]).slice(0,6))
      }
    }
    const server=await preview({preview:{host:'127.0.0.1',port:4187}})
    const b=await chromium.launch({channel:'chrome'})
    ✓ • 359ms

## Activity

    $ Set-Location filesure-cin-checker; npm.cmd run test:browser
    
    > filesure-cin-checker@0.1.0 test:browser
    > node tests/browser.mjs
    
    Browser 159.0.8154.113
    Initial local requests /, fonts/geist.woff2, fonts/geist-mono.woff2, assets/index-gMwtu0LX.js, assets/index-BM4k-Vcs.css, checker.svg
    Initial, focus order, keyboard submit, blank, Unicode and clear passed
    360px: protected input, single results, dialog edits, filters and duplicate recount passed
    1440px: protected input, single results, dialog edits, filters and duplicate recount passed
    1440px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    1024px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    960px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    768px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    390px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    360px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    Overlapping warnings, ordered issues, raw text, historical notes and empty filter passed
    360px: release fixtures B–E and invisible suffixes passed
    1440px: release fixtures B–E and invisible suffixes passed
    Duplicate filtering, local CSV, aligned copy and clipboard fallback passed
    Duplicates, source lines, 50/51, keyboard paging, filter reset and final-page edit passed
    Large paste followed by select-all and deletion cleared the submitted value
    10,000 valid CINs: Check to settled first page in ms [ 67.3, 64.1, 53.9 ]
    valid: all 200 pages verified in order
    10,000 malformed CINs: Check to settled first page in ms [ 60.9, 57.6, 60.8 ]
    malformed: all 200 pages verified in order
    Unexpected or post-load requests: 0
    No action requests, console output, page errors, URL changes or browser storage. Reload empty.
    ✓ • 24.34s

## Assistant

The mobile retest showed the full missing-hyphen explanation within the first 263 pixels of the screen. It previously started below pixel 842. I also caught and fixed a keyboard issue where Escape closed the editor without returning focus to Edit. I’m checking one contrast finding and making sure edits keep you near the row you changed.

## Activity

    file changes: Completed · 6 changes
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\src\App.tsx
    @@ -59,2 +59,3 @@
         if (input.current) input.current.scrollTop = 0
    +    input.current?.scrollIntoView({ block: 'center' })
       }
    @@ -202,3 +203,3 @@
           {batch && <Results key={checkId} batch={batch} onUpdate={updateLine}
    -        onRestore={saved ? restore : undefined} sample={text === sample || !!saved} />}
    +        onRestore={saved ? restore : undefined} onStart={clear} sample={text === sample || !!saved} />}
     
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\src\Content.tsx
    @@ -47,3 +47,3 @@
         icon: 'segments' as const, title: 'Each field, pulled apart',
    -    body: 'Listing flag, industry code, state or territory, year of incorporation, company type and registration number — read out of the identifier and labelled, for CINs and LLPINs alike.',
    +    body: 'Open the details to see the six parts of a CIN or the prefix, hyphen and serial of an LLPIN. LLPINs do not encode a state or year.',
       },
    @@ -51,3 +51,3 @@
         icon: 'scan' as const, title: 'Errors you can act on',
    -    body: 'Not just “invalid”. The exact position, what was expected there and what was found instead — including invisible characters that survive a copy and paste.',
    +    body: 'See the position of a typo or invisible character. Choose Edit on the affected line to correct it and recheck your list.',
       },
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\src\Results.tsx
    @@ -23,2 +23,3 @@
       sample: boolean
    +  onStart: () => void
       onRestore?: () => void
    @@ -36,3 +37,3 @@
     
    -export function Results({ batch, sample, onRestore, onUpdate }: Props) {
    +export function Results({ batch, sample, onRestore, onStart, onUpdate }: Props) {
       const [filter, setFilter] = useState<Filter>('total')
    @@ -42,2 +43,3 @@
       const anchor = useRef<HTMLParagraphElement>(null)
    +  const editedLine = useRef<number | null>(null)
       const [editing, setEditing] = useState<BatchRow | null>(null)
    @@ -81,2 +83,3 @@
         const last = Math.max(1, Math.ceil(remaining.length / pageSize))
    +    editedLine.current = index < 0 ? null : line
         setPage(index < 0 ? Math.min(page, last) : Math.floor(index / pageSize) + 1)
    @@ -91,5 +94,6 @@
         if (!revision) return
    -    const target = single ? heading.current : anchor.current
    +    const edited = editedLine.current && document.getElementById('edit-line-' + editedLine.current)
    +    const target = single ? heading.current : edited || anchor.current
         target?.focus({ preventScroll: true })
    -    target?.scrollIntoView({ block: 'start' })
    +    target?.scrollIntoView({ block: target === edited ? 'nearest' : 'start' })
       }, [revision, single])
    @@ -108,3 +112,5 @@
           </h2>
    -      {onRestore && <button type="button" className="sample" onClick={onRestore}>Back to my list</button>}
    +      {sample && <button type="button" className="sample" onClick={onRestore ?? onStart}>
    +        {onRestore ? 'Back to my list' : 'Check my own list'}
    +      </button>}
         </div>
    @@ -125,3 +131,4 @@
         {(summary.needsReview > 0 || summary.duplicates > 0) && <p className="overlap">
    -      Review and duplicate counts can overlap with valid and invalid results. Only repeats count as duplicates.
    +      {summary.needsReview > 0 && 'Even a valid format can contain details to verify. '}
    +      {summary.duplicates > 0 && 'Duplicates count only repeats.'}
         </p>}
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\src\ResultsList.tsx
    @@ -67,3 +67,3 @@
     
    -  const edit = <button className="row-edit" type="button" aria-label={'Edit line ' + lineNumber}
    +  const edit = <button className="row-edit" id={'edit-line-' + lineNumber} type="button" aria-label={'Edit line ' + lineNumber}
         onClick={() => onEdit(row)}><Icon name="edit" size={14} /> Edit</button>
    @@ -88,2 +88,4 @@
         <Identifier row={row} />
    +    {single && statusOf(row).valid && statusOf(row).needsReview &&
    +      <p className="review-help">The format is correct. One or more details still need confirmation.</p>}
         {row.issues.length > 0 && <Issues row={row} />}
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\src\styles.css
    @@ -726,3 +726,4 @@
     .extra-fields:not(:empty) { margin: 8px 0; }
    -.row-actions { display: flex; flex-wrap: wrap; gap: 0 14px; align-items: center; }
    +.row-actions { display: flex; flex-wrap: wrap; gap: 0 14px; align-items: center; margin-top: 5px; }
    +.review-help { margin-top: 8px; font-size: 13px; color: var(--body); }
     .result-card .row-actions { margin-top: 6px; justify-content: space-between; }
    @@ -747,2 +748,3 @@
     .line-editor h2 { margin-bottom: 14px; font-size: 22px; }
    +.line-editor .issues { max-height: 28vh; overflow-y: auto; }
     .line-editor label { margin-top: 16px; }
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\tests\browser.mjs
    @@ -230,2 +230,4 @@
         await page.keyboard.press('Tab')
    +    assert(await visibleFocus(page.getByRole('button', {name:'Check my own list'})))
    +    await page.keyboard.press('Tab')
         assert(await visibleFocus(filters.first()))

## Activity

    file changes: Completed · 2 changes
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\tests\browser.mjs
    @@ -147,2 +147,10 @@
         assert.equal(await entries.locator('.anatomy').count(), 0)
    +    await input.fill('AAA-0000')
    +    await check.click()
    +    assert.match(await entries.first().innerText(), /format is correct.*confirmation/)
    +    await clear.click()
    +    await load.click()
    +    await page.getByRole('button', {name:'Check my own list'}).click()
    +    await empty()
    +    assert(await focused(input))
         await input.fill(['', ...Array(51).fill('AAA-1111'), 'AAA1234', ''].join('\n'))
    @@ -157,2 +165,3 @@
         assert.equal(await page.locator('.range').innerText(), 'All · Showing 51–52 of 52')
    +    assert(await focused(editLine(53)))
         assert.deepEqual(await counts(), ['52','52','0','0','51'])
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\tests\scan.mjs
    @@ -78,3 +78,3 @@
          const {nodes}=await session.send('Accessibility.getFullAXTree')
    -     console.log('AX',nodes.filter(n=>n.name?.value==='Results'||n.name?.value==='Enter identifiers'||n.role.value==='table'||n.role.value==='status').map(n=>[n.role.value,n.name.value,n.description?.value,n.properties?.find(v=>v.name==='live')?.value.value]))
    +     console.log('AX',nodes.filter(n=>n.name?.value==='Sample results'||n.name?.value==='Enter identifiers'||n.role.value==='table'||n.role.value==='status').map(n=>[n.role.value,n.name.value,n.description?.value,n.properties?.find(v=>v.name==='live')?.value.value]))
        }

## Activity

    $ Set-Location filesure-cin-checker; npm.cmd run build
    
    > filesure-cin-checker@0.1.0 build
    > npm run typecheck && vite build
    
    
    > filesure-cin-checker@0.1.0 typecheck
    > tsc --noEmit
    
    vite v7.3.8 building client environment for production...
    transforming...
    ✓ 45 modules transformed.
    rendering chunks...
    computing gzip size...
    dist/index.html                   0.92 kB │ gzip:  0.48 kB
    dist/assets/index-CSjRinWM.css   23.63 kB │ gzip:  5.52 kB
    dist/assets/index-DjATz3zR.js   269.41 kB │ gzip: 85.43 kB
    ✓ built in 1.04s
    ✓ • 4.29s

## Activity

    $ Set-Location filesure-cin-checker; git diff -- ../README.md | Select-Object -First 20; rg -n 'sample|compact|Invalid under|[tT]est|single|Results|[Ff]ilter|stats|figure|[Ss]creenshot' README.md; Get-Content -Encoding utf8 src/Results.tsx | Select-Object -Last 83
    diff --git a/README.md b/README.md
    index 68d1c0e..563ab45 100644
    --- a/README.md
    +++ b/README.md
    @@ -2,11 +2,11 @@
    
     Check Indian company and LLP identifiers in batches, decode supported fields, see each identifier split into labelled segments, and locate errors by source line and character position. The application runs in the browser. It cannot verify issuance, registration or current status with the MCA.
    
    -**Public demo pending** · [Application guide and validation policies](filesure-cin-checker/README.md) · [Design reference and redesign notes](filesure-cin-checker/docs/design-reference.md) · [QA report](filesure-cin-checker/docs/frontend-qa.md) · [Release checklist](filesure-cin-checker/docs/release-checklist.md)
    +[Live checker](https://cinchecker-eight.vercel.app/) · [Application guide](filesure-cin-checker/README.md) · [Design reference](filesure-cin-checker/docs/design-reference.md) · [QA report](filesure-cin-checker/docs/frontend-qa.md) · [Release checklist](filesure-cin-checker/docs/release-checklist.md)
    
    -![Desktop checker showing a mixed batch and decoded results](filesure-cin-checker/docs/qa/desktop.png)
    +![Results with duplicate references and spreadsheet controls](filesure-cin-checker/docs/qa/features-1440.png)
    
    -[Mobile results](filesure-cin-checker/docs/qa/mobile.png) · [Detailed diagnostics](filesure-cin-checker/docs/qa/invalid-result.png)
    +[Mobile results](filesure-cin-checker/docs/qa/features-360.png) · [Detailed diagnostics](filesure-cin-checker/docs/qa/invalid-result.png)
    
     ## Run locally
    
    @@ -18,7 +18,7 @@ npm ci
    23:1. Paste a batch, select **Try sample**, or select an example chip to append one identifier. The counter updates as you type. Validation starts only when you select **Check identifiers**.
    24:2. The sample starts with the PRD mixed paste. Its 12 lines contain one blank and 11 identifiers. Eight pass, three fail, three need review and one repeats line 1.
    26:4. Choose **All**, **Valid**, **Invalid**, **Needs review** or **Duplicates**. Only repeats count as duplicates. Each shows the line number of its first normalized match. Filters reset to page one.
    27:5. **Export CSV** downloads all pages of the active filter. Import registration numbers and serials as text to preserve leading zeros. **Copy cleaned column** copies the full normalized batch, including invalid entries, repeats and blank lines. A selectable field appears if clipboard access fails. Both outputs prefix potential formulas with an apostrophe.
    36:| Reference figures | Facts about this build's own reference data: identifier lengths, 43 jurisdiction codes, 12 company type codes. Not registry statistics. |
    37:| Results | Five filters, the MCA notice, spreadsheet actions, duplicate references, warning and error labels, and 50 results per page. |
    44:## Screenshots
    66:| Invalid under supported rules | The shape is intact but a jurisdiction, classification or year fails local rules. |
    80:React 19, strict TypeScript, Vite and plain CSS build a static page. The [architecture](docs/architecture.md) keeps validation independently testable. Domain code has no React, DOM, clock or network dependency, and the presentation layer adds no parsing rules of its own.
    86:| [spreadsheet.ts](src/domain/spreadsheet.ts) and [SpreadsheetActions.tsx](src/SpreadsheetActions.tsx) | Format filtered CSV and the aligned column in memory. Start a local download or copy on request. |
    88:| [Results.tsx](src/Results.tsx) and [ResultsList.tsx](src/ResultsList.tsx) | Filter before pagination, manage focus and display the trust notice, fields, state notes, segments and issues. |
    95:## Test and build
    100:npm test
    103:npm run test:browser
    107:Vitest runs the domain suites. The build repeats strict checking and emits `dist/`. The [Playwright regression script](tests/browser.mjs) starts and stops its own production preview. It uses Playwright Chromium when available, otherwise installed Chrome. If neither is available, install the browser binary with `npx playwright install chromium`. Fresh captures go to ignored `test-results/`. The final preview command is optional for manual inspection.
    115:| Domain and regression tests | 179 passed across three test files |
    117:| Additional layout checks | No sampled overflow at 320, 360, 768, 960 or 1440 pixels |
    121:| Action-triggered network requests | Zero in the tested production preview |
    129:Eight axe-core scans on the local preview reported zero violations. Contrast was checked separately. The browser tests read temporary CSV downloads and simulated clipboard success and denial to leave the system clipboard unchanged.
    131:The [QA report](docs/frontend-qa.md) includes fixtures, corrections, screenshots and supplemental accessibility and zoom checks. Those supplemental probes are separate from the browser regression script. See the [test plan](docs/test-plan.md) for domain-only benchmarks, the [design reference](docs/design-reference.md) for the redesign verification log and the [release checklist](docs/release-checklist.md) for the clean rerun.
    138:- Live-site mobile screenshots of the design reference were not captured; the automated window would not resize below roughly 1674 pixels. Responsive intent was taken from the reference site's own media-query list, and this build's behaviour was measured directly from 320 to 1920.
    142:ChatGPT supported planning, research and review. Codex supported implementation, regression tests, adversarial QA and release preparation. Claude supported the independent product evaluation and the frontend redesign, including the live visual research. The owner reviewed the [assessment](docs/assessment.md), [original PRD](docs/PRD.md) and [approved amendments](docs/approved-amendments.md). The amendments govern conflicting draft policies.
    144:Review exposed a displaced LLPIN hyphen, missed concatenated identifiers and shifted CIN fields. Regression tests reproduced the failures before targeted fixes. Browser QA then caught a stale large paste, focus timing, low focus contrast and a nested landmark.
    146:The redesign repeated that pattern. Six regressions were found by running the build rather than reading it: header overflow at 390 pixels, a wrapping navigation label, overflow at 320–360 after that fix, segments mislabelled when a hyphen is displaced, a lookalike hyphen glyph shown in place of the real character, and seven contrast failures. Each was fixed and re-measured. One browser-test assertion was deliberately extended rather than relaxed, because adding navigation necessarily places header controls ahead of the form in the focus order; the [design reference](docs/design-reference.md) records that change and the reasoning.
    148:The [defect record](docs/frontend-qa.md#9-execution-record-and-defect-reporting) documents the earlier retests. Original conversations and applicable share links belong in [ai-chats](ai-chats/). Their submission status is tracked in the [release checklist](docs/release-checklist.md).
        const last = Math.max(1, Math.ceil(remaining.length / pageSize))
        editedLine.current = index < 0 ? null : line
        setPage(index < 0 ? Math.min(page, last) : Math.floor(index / pageSize) + 1)
        setRevision(n => n + 1)
        setUpdate('Line ' + line + ' updated. ' + verdictOf(updated) + '.' +
          (statusOf(updated).needsReview ? ' Needs review.' : '') +
          (index < 0 ? ' It no longer matches this filter.' : ''))
        setEditing(null)
      }
    
      useEffect(() => {
        if (!revision) return
        const edited = editedLine.current && document.getElementById('edit-line-' + editedLine.current)
        const target = single ? heading.current : edited || anchor.current
        target?.focus({ preventScroll: true })
        target?.scrollIntoView({ block: target === edited ? 'nearest' : 'start' })
      }, [revision, single])
    
      const actions = <SpreadsheetActions key={filter + revision} batch={batch} matches={matches} filterLabel={filters[filter]} />
      const trust = <div className="trust" role="note">
        <Icon name="info" />
        <p><strong>Format check only.</strong> This does not confirm registration or current status with the Ministry of Corporate Affairs (MCA). Historical codes may be missing.</p>
      </div>
    
      return <section className={single ? 'results single' : 'results'} aria-labelledby="results-heading">
        <div className="shell">
        <div className="results-heading">
          <h2 id="results-heading" tabIndex={-1} ref={heading} aria-describedby="totals">
            {sample ? 'Sample results' : single ? 'Your result' : 'Results'}
          </h2>
          {sample && <button type="button" className="sample" onClick={onRestore ?? onStart}>
            {onRestore ? 'Back to my list' : 'Check my own list'}
          </button>}
        </div>
        <span id="totals" className="sr-only">
          {number(summary.total)} checked, {number(summary.valid)} valid, {number(summary.invalid)} invalid,{' '}
          {number(summary.needsReview)} {summary.needsReview === 1 ? 'needs' : 'need'} review,{' '}
          {number(summary.duplicates)} {summary.duplicates === 1 ? 'duplicate' : 'duplicates'}.
        </span>
        {!single && <>
        <div className="filters" role="group" aria-label="Filter results">
          {(Object.keys(filters) as Filter[]).map(key =>
            <button type="button" key={key} aria-pressed={filter === key} onClick={() => changeFilter(key)}>
              {key !== 'total' && <Icon name={filterIcons[key]} />}
              {filters[key]} <strong>{number(summary[key])}</strong>
            </button>
          )}
        </div>
        {(summary.needsReview > 0 || summary.duplicates > 0) && <p className="overlap">
          {summary.needsReview > 0 && 'Even a valid format can contain details to verify. '}
          {summary.duplicates > 0 && 'Duplicates count only repeats.'}
        </p>}
        {trust}
        {actions}
        </>}
        <p className="update" ref={anchor} tabIndex={-1} role="status">{update}</p>
        {!single && <div className={pages > 1 ? 'page-bar paged' : 'page-bar'}>
        <p className="range" ref={range} tabIndex={-1} role="status" aria-atomic="true">
          {filters[filter]} · {matches.length
            ? 'Showing ' + number(start + 1) + '–' + number(start + visible.length) + ' of ' + number(matches.length)
            : 'No matching identifiers'}
        </p>
        {pages > 1 && <nav className="pagination" aria-label="Result pages">
          <button aria-label="First page" disabled={page === 1} onClick={() => changePage(1)}><Icon name="first" /></button>
          <button disabled={page === 1} onClick={() => changePage(page - 1)}>Previous</button>
          <span>Page {page} of {pages}</span>
          <button disabled={page === pages} onClick={() => changePage(page + 1)}>Next</button>
          <button aria-label="Last page" disabled={page === pages} onClick={() => changePage(pages)}><Icon name="last" /></button>
        </nav>}
        </div>}
        {matches.length ? <ResultsList rows={visible} single={single} onEdit={setEditing} /> :
          <div className="no-matches">
            <p>No identifiers match this filter.</p>
            <button type="button" onClick={() => {
              changeFilter('total')
              heading.current?.focus()
            }}>Show all results</button>
          </div>}
        {single && <>{trust}{actions}</>}
        {editing && <LineEditor row={editing} onSave={save} onCancel={() => setEditing(null)} />}
        </div>
      </section>
    }
    ✓ • 386ms

## Activity

    $ Set-Location filesure-cin-checker; node tests/scan.mjs
    1440 empty {"axe":"4.11.1","pass":42,"review":["color-contrast"],"violations":[]}
    1440 error {"axe":"4.11.1","pass":42,"review":["color-contrast"],"violations":[]}
    1440 sample {"axe":"4.11.1","pass":48,"review":["color-contrast"],"violations":[]}
    1440 expanded {"axe":"4.11.1","pass":48,"review":["color-contrast"],"violations":[]}
    1440 editor {"axe":"4.11.1","pass":20,"review":["color-contrast"],"violations":[]}
    normal 323 SPAN.success 4.755 below 0
    []
    large 7 SPAN. 3.455 below 0
    []
    min control height 25.15625
    rendered fg/bg [
      [ '.primary', '14px', 'rgb(255, 255, 255)', 'rgb(134, 77, 148)' ],
      [ 'h1 span', '36px', 'rgb(168, 96, 185)', 'rgba(0, 0, 0, 0)' ],
      [ '.success', '12px', 'rgb(21, 128, 61)', 'rgb(236, 253, 243)' ],
      [ '.error', '12px', 'rgb(185, 28, 28)', 'rgb(254, 242, 242)' ],
      [ '.warning', '12px', 'rgb(167, 87, 7)', 'rgb(255, 246, 237)' ],
      [ '#hint', '13px', 'rgb(107, 110, 120)', 'rgba(0, 0, 0, 0)' ],
      [ 'textarea', '14px', 'rgb(25, 40, 57)', 'rgb(255, 255, 255)' ],
      [
        '.filters [aria-pressed=true]',
        '14px',
        'rgb(134, 77, 148)',
        'rgb(246, 239, 248)'
      ]
    ]
    AX [
      [ 'region', 'Sample results', undefined, undefined ],
      [
        'heading',
        'Sample results',
        '11 checked, 8 valid, 3 invalid, 3 need review, 1 duplicate.',
        undefined
      ],
      [ 'status', '', undefined, 'polite' ],
      [ 'status', '', undefined, 'polite' ],
      [ 'status', '', undefined, 'polite' ],
      [
        'table',
        'Checked identifiers by source line',
        undefined,
        undefined
      ],
      [ 'StaticText', 'Sample results', undefined, undefined ],
      [
        'textbox',
        'Enter identifiers',
        'One CIN or LLPIN per line',
        undefined
      ],
      [ 'status', '', undefined, undefined ],
      [ 'InlineTextBox', 'Sample results', undefined, undefined ],
      [ 'StaticText', 'Enter identifiers', undefined, undefined ],
      [ 'InlineTextBox', 'Enter identifiers', undefined, undefined ]
    ]
    1440 single {"axe":"4.11.1","pass":44,"review":["color-contrast"],"violations":[]}
    1440 no matches {"axe":"4.11.1","pass":44,"review":["color-contrast"],"violations":[]}
    360 empty {"axe":"4.11.1","pass":43,"review":["color-contrast"],"violations":[]}
    360 error {"axe":"4.11.1","pass":43,"review":["color-contrast"],"violations":[]}
    360 sample {"axe":"4.11.1","pass":44,"review":["color-contrast"],"violations":[]}
    360 expanded {"axe":"4.11.1","pass":44,"review":["color-contrast"],"violations":[]}
    360 editor {"axe":"4.11.1","pass":20,"review":[],"violations":[]}
    normal 322 SPAN.success 4.755 below 0
    []
    large 9 SPAN. 3.440 below 0
    []
    min control height 30.578125
    360 single {"axe":"4.11.1","pass":44,"review":["color-contrast"],"violations":[]}
    360 no matches {"axe":"4.11.1","pass":44,"review":["color-contrast"],"violations":[]}
    contrast 390
    normal 284 SPAN.success 4.755 below 0
    []
    large 9 SPAN. 3.406 below 0
    []
    contrast 768
    normal 254 SPAN. 4.741 below 0
    []
    large 7 SPAN. 3.440 below 0
    []
    contrast 1024
    normal 325 SPAN.success 4.755 below 0
    []
    large 7 SPAN. 3.501 below 0
    []
    ✓ • 8.61s

## Activity

    $ Set-Location filesure-cin-checker; @'
        import { chromium } from 'playwright'
        import { preview } from 'vite'
        import path from 'node:path'
        import assert from 'node:assert/strict'
        const server=await preview({preview:{host:'127.0.0.1',port:4190}})
        const ext=path.resolve('test-results/zoom')
        const executablePath=path.join(process.env.LOCALAPPDATA,'ms-playwright','chromium-1234','chrome-win64','chrome.exe')
        const ctx=await chromium.launchPersistentContext('',{executablePath,viewport:null,args:['--headless=new','--window-size=1440,1000','--disable-extensions-except='+ext,'--load-extension='+ext]})
        try {
         const p=ctx.pages()[0]
         p.setDefaultTimeout(4000)
         await p.goto(server.resolvedUrls.local[0],{waitUntil:'networkidle'})
         const w=ctx.serviceWorkers()[0]??await ctx.waitForEvent('serviceworker')
         const zoom=await w.evaluate(async()=>{const [tab]=await chrome.tabs.query({active:true});await chrome.tabs.setZoom(tab.id,2);return chrome.tabs.getZoom(tab.id)})
         assert.equal(zoom,2)
         await p.waitForTimeout(400)
         const key=k=>p.keyboard.press(k)
         const go=async(s,back=false)=>{for(let i=0;i<25;i++){if(await p.locator(s+':focus').count())return;await key(back?'Shift+Tab':'Tab')}throw new Error('failed focus '+s)}
         await go('textarea')
         await key('Control+a')
         await p.keyboard.insertText(Array(51).fill('AAA-1234').join('\n'))
         await go('.primary')
         await key('Enter')
         await p.waitForSelector('#results-heading:focus')
         await go('.pagination button:nth-child(4)')
         await key('Enter')
         await p.waitForSelector('.range:focus')
         console.log('zoom',zoom,'range',await p.locator('.range').innerText(),'dimensions',await p.evaluate(()=>[innerWidth,document.documentElement.scrollWidth]))
         assert.equal(await p.locator('.result-card h3').innerText(),'Line 51')
         assert.equal(await p.evaluate(()=>innerWidth===document.documentElement.scrollWidth),true)
         await go('#edit-line-51')
         await key('Enter')
         await p.waitForSelector('#edit-value:focus')
         await key('Control+a')
         await p.keyboard.insertText('AAA-9999')
         await key('Enter')
         await p.waitForSelector('#edit-line-51:focus')
         assert.equal(await p.locator('.identifier').innerText(),'AAA-9999')
         console.log('Keyboard editor passed')
         await go('.clear',true)
         await key('Enter')
         await p.waitForSelector('textarea:focus')
         assert.equal(await p.locator('textarea').inputValue(),'')
         console.log('keyboard reset passed')
         await p.locator('textarea').fill('AAA-0000\nU62011JK2020FLC123456')
         await p.click('.primary')
         console.log('Review row accessible text',await p.locator('.result-card').first().ariaSnapshot())
        }finally{await ctx.close();await server.close()}
        '@ | node --input-type=module
    zoom 2 range All · Showing 51–51 of 51 dimensions [ 709, 709 ]
    Keyboard editor passed
    keyboard reset passed
    Review row accessible text - article:
      - heading "Line 1" [level=3]
      - text: Valid format Needs review AAA-0000
      - list "Issues on line 1":
        - listitem:
          - strong: Warning
          - text: · Verify the all-zero LLPIN serial with MCA.
      - button "Edit line 1": Edit
      - button "Show details for line 1": Show details
    ✓ • 5.38s

## Activity

    $ Set-Location filesure-cin-checker; npm.cmd run test:browser
    
    > filesure-cin-checker@0.1.0 test:browser
    > node tests/browser.mjs
    
    Browser 159.0.8154.113
    Initial local requests /, fonts/geist.woff2, fonts/geist-mono.woff2, assets/index-DjATz3zR.js, assets/index-CSjRinWM.css, checker.svg
    Initial, focus order, keyboard submit, blank, Unicode and clear passed
    360px: protected input, single results, dialog edits, filters and duplicate recount passed
    1440px: protected input, single results, dialog edits, filters and duplicate recount passed
    1440px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    1024px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    960px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    768px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    390px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    360px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed
    Overlapping warnings, ordered issues, raw text, historical notes and empty filter passed
    360px: release fixtures B–E and invisible suffixes passed
    1440px: release fixtures B–E and invisible suffixes passed
    Duplicate filtering, local CSV, aligned copy and clipboard fallback passed
    Duplicates, source lines, 50/51, keyboard paging, filter reset and final-page edit passed
    Large paste followed by select-all and deletion cleared the submitted value
    10,000 valid CINs: Check to settled first page in ms [ 76.3, 63.5, 90.6 ]
    valid: all 200 pages verified in order
    10,000 malformed CINs: Check to settled first page in ms [ 86, 71.1, 99.2 ]
    malformed: all 200 pages verified in order
    Unexpected or post-load requests: 0
    No action requests, console output, page errors, URL changes or browser storage. Reload empty.
    ✓ • 26.55s

## Activity

    $ Set-Location filesure-cin-checker; @'
        import {chromium} from 'playwright'
        import {preview} from 'vite'
        const server=await preview({preview:{host:'127.0.0.1',port:4191}})
        const b=await chromium.launch({channel:'chrome'})
        try {
         for (const width of [1366,960,360,320]){
         const p=await b.newPage({viewport:{width,height:width>800?850:800}})
         p.setDefaultTimeout(4000)
         await p.goto(server.resolvedUrls.local[0],{waitUntil:'networkidle'})
         const shot=async name=>{
          await p.waitForTimeout(120)
          const overflow=await p.evaluate(()=>[...document.querySelectorAll('html,.intro *:not(.sr-only),.results *:not(.sr-only)')].filter(n=>n.clientWidth && n.scrollWidth>n.clientWidth+1).map(e=>e.className).slice(0,8))
          if(overflow.length) console.log(width,name,overflow)
          if(width!==960)await p.screenshot({path:'test-results/ux-'+width+'-new-'+name+'.png'})
         }
         await shot('home')
         await p.click('button.sample')
         await shot('batch')
         await p.click('button[aria-label="Edit line 6"]')
         await shot('edit')
         await p.keyboard.press('Escape')
         await p.fill('#identifiers','AAA1234')
         await p.click('button.primary')
         await shot('single')
         console.log(width,'issue ends', await p.locator('.result-card .issues').evaluate(el=>el.getBoundingClientRect().bottom))
         await p.fill('#identifiers',Array(52).fill('AAA-1111').concat('AAA1234').join('\n'))
         await p.click('button.primary')
         await shot('long')
         await p.locator('button[aria-label="Edit line 33"]').scrollIntoViewIfNeeded()
         await p.getByRole('button',{name:'Next'}).click()
         await shot('last')
         console.log(width,await p.evaluate(()=>['.range','.pagination','tbody,.result-card'].map(s=>document.querySelector(s)?.getBoundingClientRect().top)))
         await p.close()
         }
        }finally {await b.close();await server.close()}
        '@ | node --input-type=module
    1366 issue ends 248.09375
    1366 [ 98.578125, 87.875, 182.03125 ]
    960 issue ends 248.28125
    960 [ 98.90625, 88.203125, 182.359375 ]
    360 issue ends 262.15625
    360 [ 83.765625, 110.34375, 159.34375 ]
    320 issue ends 261.890625
    320 [ 83.5, 110.078125, 159.078125 ]
    ✓ • 9.16s

## Activity

    $ Set-Location filesure-cin-checker; Get-Content -Encoding utf8 ../README.md | Select-Object -Last 22; Get-Content -Encoding utf8 README.md | Select-Object -Skip 45 -First 24; Get-Content -Encoding utf8 docs/architecture.md | Select-Object -First 19; git status --short
    npm ci
    npm run dev
    ```
    
    Open the address printed by Vite, select **Try sample**, then **Check identifiers**. The local sample has 11 entries. Eight pass, three fail, three need review and one repeats line 1. Use **Duplicates** to find repeats, **Export CSV** for all pages of the selected filter and **Copy cleaned column** for the full column with blank lines preserved.
    
    ## Verification
    
    In the application directory, run the following with Chrome or Playwright Chromium available for the browser check.
    
    ```sh
    npm test
    npm run typecheck
    npm run build
    npm run test:browser
    ```
    
    The [design reference](filesure-cin-checker/docs/design-reference.md) explains how the prototype uses FileSure’s typography, spacing and colour palette.
    
    The local build passed 179 unit tests and browser checks at 1440, 1024, 960, 768, 390 and 360 CSS pixels. The 10,000-row median was 64.3 ms for valid input and 70.1 ms for malformed input. The browser tests verified all 200 pages of each batch, local downloads, simulated clipboard access and zero action-triggered network requests.
    
    Eight automated accessibility scans reported zero violations. Manual screen-reader speech, physical phones and other browser engines remain unverified.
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
    # Local checker architecture
    
    The static application uses React 19, strict TypeScript, Vite and plain CSS. The [approved scope](approved-amendments.md) governs implementation. The [original diagram](architecture.webp) is retained for provenance and includes deferred options.
    
    ## From paste to result
    
    1. [App](../src/App.tsx) keeps the editable text and last submitted batch in React state. The counter skips lines containing only ASCII spaces and tabs. Try sample fills the input. Editing or clearing dismisses the previous results.
    2. On submission, the caller reads [kolkataYear()](../src/utils/date.ts) once and calls [processBatch(text, year)](../src/domain/processBatch.ts). An empty batch returns focus to the input with an alert.
    3. The engine preserves raw lines, duplicates, order and one-based source positions. It normalizes, [classifies](../src/domain/classify.ts) and [validates](../src/domain/validateIdentifier.ts) using [local reference data](../src/domain/reference.ts). The domain has no React, DOM, clock or network dependency.
    4. Each row carries reliable fields and structured issues. `statusOf(row)` derives validity and review independently. The complete batch summary counts each nonblank occurrence once. A warning can overlap an error.
    5. [Results](../src/Results.tsx) filters before slicing up to 50 rows and resets pagination on a filter change. The whole-batch counts and MCA notice stay visible. Keyboard focus moves to the heading after submission and to the updated range after paging.
    6. [ResultsList](../src/ResultsList.tsx) selects a table at 960 CSS pixels and above or labelled cards below. Both render the same data, including state notes and all diagnostics. React renders identifiers as text. Long malformed lines have bounded previews.
    
    ## Operational limits
    
    The main thread processes the full batch in memory. Pagination bounds DOM work. Larger inputs still require more computation and memory. The app does not put identifiers in requests, URLs, analytics, logs or persistent storage. Vite builds static assets including self-hosted fonts. No server, API keys or registry access are needed.
    
    See the [setup and commands](../README.md#test-and-build), [test plan](test-plan.md), [production browser measurements](frontend-qa.md) and [release checklist](release-checklist.md).
    warning: unable to access 'C:\Users\Alma/.config/git/ignore': Permission denied
    warning: unable to access 'C:\Users\Alma/.config/git/ignore': Permission denied
     M ../README.md
     M src/App.tsx
     M src/Content.tsx
     M src/Icon.tsx
     M src/Results.tsx
     M src/ResultsList.tsx
     M src/domain/processBatch.ts
     M src/domain/validateIdentifier.ts
     M src/styles.css
     M tests/batch.test.ts
     M tests/browser.mjs
     M tests/scan.mjs
     M tests/spreadsheet.test.ts
    ?? src/LineEditor.tsx
    ✓ • 318ms

## Activity

    Viewed image C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\test-results\ux-360-new-batch.png

## Activity

    $ Set-Location filesure-cin-checker; Copy-Item -LiteralPath test-results/ux-1366-new-home.png,test-results/ux-1366-new-batch.png,test-results/ux-360-new-single.png,test-results/ux-360-new-edit.png,test-results/ux-360-new-last.png -Destination docs/qa; npm.cmd test
    
    > filesure-cin-checker@0.1.0 test
    > vitest run
    
    
     RUN  v4.1.12 C:/Users/Alma/OneDrive/Desktop/CIN-CHECKER/filesure-cin-checker
    
    
     Test Files  3 passed (3)
          Tests  180 passed (180)
       Start at  23:26:33
       Duration  593ms (transform 315ms, setup 0ms, import 478ms, tests 174ms, environment 0ms)
    
    ✓ • 1.79s

## Activity

    $ Get-Content -Encoding utf8 filesure-cin-checker/README.md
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
    ✓ • 148ms

## Activity

    file changes: Completed · 1 changes
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\README.md
    @@ -22,6 +22,6 @@
     
    -1. Paste a batch, select **Try sample**, or select an example chip to append one identifier. The counter updates as you type. Validation starts only when you select **Check identifiers**.
    +1. Enter one identifier or paste a column and select **Check identifiers**. **Try sample** runs immediately. If you already entered a list, **Back to my list** restores it in this tab. **Clear all** clears both lists.
     2. The sample starts with the PRD mixed paste. Its 12 lines contain one blank and 11 identifiers. Eight pass, three fail, three need review and one repeats line 1.
    -3. Read the segment strip under each identifier. It names every field with the character positions it occupies and marks the faulty ones.
    -4. Choose **All**, **Valid**, **Invalid**, **Needs review** or **Duplicates**. Only repeats count as duplicates. Each shows the line number of its first normalized match. Filters reset to page one.
    +3. Single results open with details visible. In a batch, select **Show details** to see labelled segments when field positions are reliable. Select **Edit** to correct one line. **Save and recheck** updates the full input and recounts duplicates. Escape cancels the edit.
    +4. For batches, choose **All**, **Valid**, **Invalid**, **Needs review** or **Duplicates**. Each repeat shows the first matching source line. Changing filters returns to page one. Pagination stays above the list as you scroll.
     5. **Export CSV** downloads all pages of the active filter. Import registration numbers and serials as text to preserve leading zeros. **Copy cleaned column** copies the full normalized batch, including invalid entries, repeats and blank lines. A selectable field appears if clipboard access fails. Both outputs prefix potential formulas with an apostrophe.
    @@ -35,4 +35,4 @@
     | Hero | Free-tool label, heading, description, the input, and a preview card produced by running the real engine on the documented example. |
    -| Reference figures | Facts about this build's own reference data: identifier lengths, 43 jurisdiction codes, 12 company type codes. Not registry statistics. |
    -| Results | Five filters, the MCA notice, spreadsheet actions, duplicate references, warning and error labels, and 50 results per page. |
    +| Benefits | Batch checking, privacy and spreadsheet actions. |
    +| Results | One expanded result or a compact batch with five filters, editable rows and 50 results per page. |
     | What you get | Six capabilities, including historical code coverage and how uncertainty is reported. |
    @@ -45,7 +45,7 @@
     
    -![Desktop production build showing the hero, input and decoded preview](docs/qa/desktop.png)
    +![Desktop checker showing the input, preview and benefits](docs/qa/ux-1366-new-home.png)
     
    -[Empty input](docs/qa/empty-1440.png) · [Detailed errors](docs/qa/invalid-result.png) · [Tablet](docs/qa/results-768.png) · [Mobile cards](docs/qa/mobile.png) · [360px diagnostics](docs/qa/diagnostics-360.png) · [200% zoom](docs/qa/zoom-viewport.png)
    +[Batch view](docs/qa/ux-1366-new-batch.png) · [Single check](docs/qa/ux-360-new-single.png) · [Edit a line](docs/qa/ux-360-new-edit.png) · [Mobile pagination](docs/qa/ux-360-new-last.png)
     
    -See the updated spreadsheet controls on [desktop](docs/qa/features-1440.png) and [mobile](docs/qa/features-360.png). The other captures show the previous release.
    +These captures show the local build. Earlier releases are documented in the [QA report](docs/frontend-qa.md).
     
    @@ -65,3 +65,4 @@
     | Invalid format | At least one structural check failed. Inspect the row for details. |
    -| Invalid under supported rules | The shape is intact but a jurisdiction, classification or year fails local rules. |
    +| Unrecognised code | A state or company type is missing from the local reference list. Historical coverage may be incomplete. |
    +| Invalid year or Invalid year and code | The year is zero or in the future. Any additional code errors appear on the same row. |
     | Needs review | An independent warning applies. This count can overlap either verdict. |
    @@ -87,3 +88,3 @@
     | [classify.ts](src/domain/classify.ts) and [validateIdentifier.ts](src/domain/validateIdentifier.ts) | Recognize shapes, validate segments and return decoded fields and diagnostics. |
    -| [Results.tsx](src/Results.tsx) and [ResultsList.tsx](src/ResultsList.tsx) | Filter before pagination, manage focus and display the trust notice, fields, state notes, segments and issues. |
    +| [Results.tsx](src/Results.tsx), [ResultsList.tsx](src/ResultsList.tsx) and [LineEditor.tsx](src/LineEditor.tsx) | Filter before pagination, manage keyboard focus, show issues and edit one source line at a time. |
     | [Anatomy.tsx](src/Anatomy.tsx) | Slice an identifier into labelled segments using the positions the domain already reports. Presentation only. |
    @@ -114,3 +115,3 @@
     | --- | --- |
    -| Domain and regression tests | 179 passed across three test files |
    +| Domain and regression tests | 180 passed across three test files |
     | Browser regression script | Passed at 1440, 1024, 960, 768, 390 and 360 CSS pixels |
    @@ -118,9 +119,9 @@
     | Primary action | Visible without scrolling at all six scripted viewports |
    -| Text contrast | Lowest measured contrast was 4.618 to 1 for normal text and 3.417 to 1 for large text |
    -| Keyboard and semantics | Checked focus, paging and reset at 200% zoom. Warning and error text verified in the accessibility tree. |
    +| Text contrast | Lowest sampled ratios were 4.741 to 1 for normal text and 3.406 to 1 for large text |
    +| Keyboard and semantics | Checked navigation, editing line 51 and reset at 200% zoom. Verified warning and error text in the accessibility tree. |
     | Action-triggered network requests | Zero in the tested production preview |
     | Browser storage | None written; reload returns an empty form |
    -| 10,000 valid CINs | 64.3 ms median |
    -| 10,000 malformed CINs | 70.1 ms median |
    -| Production bundle | 21.29 kB CSS (5.01 kB gzip), 264.68 kB JS (83.73 kB gzip) |
    +| 10,000 valid CINs | 76.3 ms median |
    +| 10,000 malformed CINs | 86.0 ms median |
    +| Production bundle | 23.63 kB CSS (5.52 kB gzip), 269.41 kB JS (85.43 kB gzip) |
     
    @@ -128,3 +129,3 @@
     
    -Eight axe-core scans on the local preview reported zero violations. Contrast was checked separately. The browser tests read temporary CSV downloads and simulated clipboard success and denial to leave the system clipboard unchanged.
    +Fourteen axe-core scans on the local preview reported zero violations. Contrast was checked separately. The browser tests read temporary CSV downloads and simulated clipboard success and denial to leave the system clipboard unchanged.
     
    @@ -136,3 +137,3 @@
     - Processing runs on the main thread and retains the batch in memory. Timing varies by hardware and input. Pagination limits rendered rows.
    -- Full WCAG compliance, manual screen-reader announcements, physical mobile devices, Firefox and Safari remain unverified. The live site was checked before the spreadsheet changes.
    +- Full WCAG compliance, manual screen-reader announcements, physical mobile devices, Firefox and Safari remain unverified. The live site was checked before the line editor and layout update.
     - Live-site mobile screenshots of the design reference were not captured; the automated window would not resize below roughly 1674 pixels. Responsive intent was taken from the reference site's own media-query list, and this build's behaviour was measured directly from 320 to 1920.

## Activity

    $ Get-Content -Encoding utf8 filesure-cin-checker/docs/architecture.md
    # Local checker architecture
    
    The static application uses React 19, strict TypeScript, Vite and plain CSS. The [approved scope](approved-amendments.md) governs implementation. The [original diagram](architecture.webp) is retained for provenance and includes deferred options.
    
    ## From paste to result
    
    1. [App](../src/App.tsx) keeps the editable text and last submitted batch in React state. The counter skips lines containing only ASCII spaces and tabs. Try sample fills the input. Editing or clearing dismisses the previous results.
    2. On submission, the caller reads [kolkataYear()](../src/utils/date.ts) once and calls [processBatch(text, year)](../src/domain/processBatch.ts). An empty batch returns focus to the input with an alert.
    3. The engine preserves raw lines, duplicates, order and one-based source positions. It normalizes, [classifies](../src/domain/classify.ts) and [validates](../src/domain/validateIdentifier.ts) using [local reference data](../src/domain/reference.ts). The domain has no React, DOM, clock or network dependency.
    4. Each row carries reliable fields and structured issues. `statusOf(row)` derives validity and review independently. The complete batch summary counts each nonblank occurrence once. A warning can overlap an error.
    5. [Results](../src/Results.tsx) filters before slicing up to 50 rows and resets pagination on a filter change. The whole-batch counts and MCA notice stay visible. Keyboard focus moves to the heading after submission and to the updated range after paging.
    6. [ResultsList](../src/ResultsList.tsx) selects a table at 960 CSS pixels and above or labelled cards below. Both render the same data, including state notes and all diagnostics. React renders identifiers as text. Long malformed lines have bounded previews.
    
    ## Operational limits
    
    The main thread processes the full batch in memory. Pagination bounds DOM work. Larger inputs still require more computation and memory. The app does not put identifiers in requests, URLs, analytics, logs or persistent storage. Vite builds static assets including self-hosted fonts. No server, API keys or registry access are needed.
    
    See the [setup and commands](../README.md#test-and-build), [test plan](test-plan.md), [production browser measurements](frontend-qa.md) and [release checklist](release-checklist.md).
    ✓ • 103ms

## Activity

    file changes: Completed · 1 changes
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\docs\architecture.md
    @@ -6,3 +6,3 @@
     
    -1. [App](../src/App.tsx) keeps the editable text and last submitted batch in React state. The counter skips lines containing only ASCII spaces and tabs. Try sample fills the input. Editing or clearing dismisses the previous results.
    +1. [App](../src/App.tsx) keeps input and checked rows in memory. Try sample immediately checks a demo batch and retains the previous draft and results until the user restores them, clears both lists or leaves the page. Editing the main input dismisses stale results.
     2. On submission, the caller reads [kolkataYear()](../src/utils/date.ts) once and calls [processBatch(text, year)](../src/domain/processBatch.ts). An empty batch returns focus to the input with an alert.
    @@ -11,3 +11,4 @@
     5. [Results](../src/Results.tsx) filters before slicing up to 50 rows and resets pagination on a filter change. The whole-batch counts and MCA notice stay visible. Keyboard focus moves to the heading after submission and to the updated range after paging.
    -6. [ResultsList](../src/ResultsList.tsx) selects a table at 960 CSS pixels and above or labelled cards below. Both render the same data, including state notes and all diagnostics. React renders identifiers as text. Long malformed lines have bounded previews.
    +6. [ResultsList](../src/ResultsList.tsx) uses an expanded card for one result, a table for batches at 960 CSS pixels and above, and compact cards below. Errors and warnings stay visible when details collapse. React renders identifiers as text with bounded previews for long lines.
    +7. [LineEditor](../src/LineEditor.tsx) edits one nonblank source line in a modal. Saving rechecks all lines to update duplicate references, filters, pagination, clipboard text and CSV output. Cancelling leaves the batch unchanged.
     

## Activity

    $ Get-Content -Encoding utf8 README.md
    # CIN & LLPIN Checker
    
    Check Indian company and LLP identifiers in batches, decode supported fields, see each identifier split into labelled segments, and locate errors by source line and character position. The application runs in the browser. It cannot verify issuance, registration or current status with the MCA.
    
    [Live checker](https://cinchecker-eight.vercel.app/) · [Application guide](filesure-cin-checker/README.md) · [Design reference](filesure-cin-checker/docs/design-reference.md) · [QA report](filesure-cin-checker/docs/frontend-qa.md) · [Release checklist](filesure-cin-checker/docs/release-checklist.md)
    
    ![Results with duplicate references and spreadsheet controls](filesure-cin-checker/docs/qa/features-1440.png)
    
    [Mobile results](filesure-cin-checker/docs/qa/features-360.png) · [Detailed diagnostics](filesure-cin-checker/docs/qa/invalid-result.png)
    
    ## Run locally
    
    Use Node.js 24 and npm. From the Git root of the release checkout, run
    
    ```sh
    cd filesure-cin-checker
    npm ci
    npm run dev
    ```
    
    Open the address printed by Vite, select **Try sample**, then **Check identifiers**. The local sample has 11 entries. Eight pass, three fail, three need review and one repeats line 1. Use **Duplicates** to find repeats, **Export CSV** for all pages of the selected filter and **Copy cleaned column** for the full column with blank lines preserved.
    
    ## Verification
    
    In the application directory, run the following with Chrome or Playwright Chromium available for the browser check.
    
    ```sh
    npm test
    npm run typecheck
    npm run build
    npm run test:browser
    ```
    
    The [design reference](filesure-cin-checker/docs/design-reference.md) explains how the prototype uses FileSure’s typography, spacing and colour palette.
    
    The local build passed 179 unit tests and browser checks at 1440, 1024, 960, 768, 390 and 360 CSS pixels. The 10,000-row median was 64.3 ms for valid input and 70.1 ms for malformed input. The browser tests verified all 200 pages of each batch, local downloads, simulated clipboard access and zero action-triggered network requests.
    
    Eight automated accessibility scans reported zero violations. Manual screen-reader speech, physical phones and other browser engines remain unverified.
    ✓ • 125ms

## Activity

    file changes: Completed · 1 changes
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\README.md
    @@ -6,5 +6,5 @@
     
    -![Results with duplicate references and spreadsheet controls](filesure-cin-checker/docs/qa/features-1440.png)
    +![Batch results with one-line editing and expandable details](filesure-cin-checker/docs/qa/ux-1366-new-batch.png)
     
    -[Mobile results](filesure-cin-checker/docs/qa/features-360.png) · [Detailed diagnostics](filesure-cin-checker/docs/qa/invalid-result.png)
    +[Mobile results](filesure-cin-checker/docs/qa/ux-360-new-last.png) · [Single result](filesure-cin-checker/docs/qa/ux-360-new-single.png) · [Line editor](filesure-cin-checker/docs/qa/ux-360-new-edit.png)
     
    @@ -20,3 +20,3 @@
     
    -Open the address printed by Vite, select **Try sample**, then **Check identifiers**. The local sample has 11 entries. Eight pass, three fail, three need review and one repeats line 1. Use **Duplicates** to find repeats, **Export CSV** for all pages of the selected filter and **Copy cleaned column** for the full column with blank lines preserved.
    +Open the address printed by Vite. **Try sample** immediately checks 11 identifiers. Eight pass, three fail, three need review and one repeats line 1. **Back to my list** restores any previous input. Choose **Edit** on line 6 to fix the missing hyphen and recheck. **Export CSV** includes all pages of the selected filter. **Copy cleaned column** keeps every line, including blanks.
     
    @@ -35,4 +35,4 @@
     
    -The local build passed 179 unit tests and browser checks at 1440, 1024, 960, 768, 390 and 360 CSS pixels. The 10,000-row median was 64.3 ms for valid input and 70.1 ms for malformed input. The browser tests verified all 200 pages of each batch, local downloads, simulated clipboard access and zero action-triggered network requests.
    +The local build passed 180 unit tests and browser checks at 1440, 1024, 960, 768, 390 and 360 CSS pixels. The 10,000-row median was 76.3 ms for valid input and 86.0 ms for malformed input. The browser tests verified all 200 pages of each batch, line edits, local downloads, simulated clipboard access and zero action-triggered network requests.
     
    -Eight automated accessibility scans reported zero violations. Manual screen-reader speech, physical phones and other browser engines remain unverified.
    +Fourteen automated accessibility scans reported zero violations. Manual screen-reader speech, physical phones and other browser engines remain unverified.

## Activity

    $ Get-Content -Encoding utf8 filesure-cin-checker/docs/release-checklist.md
    # Release and submission checklist
    
    **30 December 2026 · Local build verified. Submission is pending.** Publication requires explicit authorization. The [assessment](assessment.md) deadline is **Saturday, 2 January 2027 at 11:59 pm IST**.
    
    [Public checker](https://cinchecker-eight.vercel.app/) verified signed out on desktop and mobile before the local accessibility and spreadsheet updates.
    
    ## Local spreadsheet and accessibility update
    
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
    - [x] Preserved the [original assessment](assessment.md), [PRD](PRD.md) and all existing [chat files](../ai-chats/) during the targeted corrections.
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
    
    - [x] [GitHub repository](https://github.com/alma-roxane-pereira/CIN-CHECKER) verified public without authentication. At review, [main at 070d913](https://github.com/alma-roxane-pereira/CIN-CHECKER/commit/070d91360ad3bd1eb31b0540aeb4bb40b54f93eb) contained the engine phase only.
    - [ ] Confirm completeness of the ChatGPT exports in [ai-chats](../ai-chats/). A Markdown file named `CIN Checker Guidance.md` is present.
    - [ ] Confirm coverage of the two Codex session files and include any later sessions. The Claude Code implementation file is empty. The independent evaluation transcript could not be identified in this checkout. Preserve the original unedited export when available.
    - [ ] Match each ChatGPT and any Claude.ai conversation to its share link and Markdown file. The [index](../ai-chats/chat-links.md) contains one ChatGPT link. Its accessibility and coverage remain unverified. Open links signed out and check that each export contains the complete user prompts and replies.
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
    git add -- filesure-cin-checker/public filesure-cin-checker/src filesure-cin-checker/tests
    git add -- filesure-cin-checker/ai-chats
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
    2. Select the [Vite preset](https://vercel.com/docs/frameworks/frontend/vite). Set **Root Directory** to `filesure-cin-checker`, the folder containing `package.json`. Under [build settings](https://vercel.com/docs/builds/configure-a-build), use install command `npm ci`, build command `npm run build` and output directory `dist` relative to that folder. Use [Node.js 24.x](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions). No environment variables are needed.
    3. Choose **Deploy**. Check the build log and confirm that the deployment uses the reviewed commit. Copy the assigned production domain from Vercel.
    4. Open that address in a signed-out private window. Verify public access, local fonts, the expanded sample (11 results, 8 valid, 3 invalid, 3 needing review, 1 duplicate), Clear, mobile layout and network activity after page load. Resolve any protection or privacy issue before submission.
    5. Record the verified URL, update the release checklist and publish the documentation update only with authorization. Check the public page again after any automatic redeployment.
    ✓ • 105ms

## Activity

    file changes: Completed · 1 changes
    Update { move_path: None }: C:\Users\Alma\OneDrive\Desktop\CIN-CHECKER\filesure-cin-checker\docs\release-checklist.md
    @@ -4,5 +4,11 @@
     
    -[Public checker](https://cinchecker-eight.vercel.app/) verified signed out on desktop and mobile before the local accessibility and spreadsheet updates.
    +[Public checker](https://cinchecker-eight.vercel.app/) verified signed out on desktop and mobile with duplicate filtering and CSV export. The following usability changes are local.
    +
    +## Local usability update
    +
    +- [x] Verified sample recovery, single checks, one-line editing, recalculated duplicate references, filter changes and pagination on desktop and mobile.
    +- [x] Passed 180 tests, strict TypeScript, production build and browser regression tests. Fourteen axe scans reported no violations. See [measurements and screenshots](../README.md#local-qa-results).
    +- [ ] After publishing, check the updated sample, line editing, keyboard focus, mobile error messages and spreadsheet controls on the public URL.
     
    -## Local spreadsheet and accessibility update
    +## Earlier spreadsheet and accessibility update
     

## Activity

    $ Set-Location filesure-cin-checker; git diff --check; git status --short; Get-Content src/LineEditor.tsx | Select-String -Pattern '\s+$'
    warning: in the working copy of 'filesure-cin-checker/docs/architecture.md', LF will be replaced by CRLF the next time Git touches it
    warning: in the working copy of 'filesure-cin-checker/docs/release-checklist.md', LF will be replaced by CRLF the next time Git touches it
    warning: in the working copy of 'filesure-cin-checker/src/App.tsx', LF will be replaced by CRLF the next time Git touches it
    warning: in the working copy of 'filesure-cin-checker/src/Icon.tsx', LF will be replaced by CRLF the next time Git touches it
    warning: in the working copy of 'filesure-cin-checker/src/domain/processBatch.ts', LF will be replaced by CRLF the next time Git touches it
    warning: in the working copy of 'filesure-cin-checker/src/domain/validateIdentifier.ts', LF will be replaced by CRLF the next time Git touches it
    warning: in the working copy of 'filesure-cin-checker/tests/batch.test.ts', LF will be replaced by CRLF the next time Git touches it
    warning: in the working copy of 'filesure-cin-checker/tests/scan.mjs', LF will be replaced by CRLF the next time Git touches it
    warning: in the working copy of 'filesure-cin-checker/tests/spreadsheet.test.ts', LF will be replaced by CRLF the next time Git touches it
    warning: unable to access 'C:\Users\Alma/.config/git/ignore': Permission denied
    warning: unable to access 'C:\Users\Alma/.config/git/ignore': Permission denied
     M ../README.md
     M README.md
     M docs/architecture.md
     M docs/release-checklist.md
     M src/App.tsx
     M src/Content.tsx
     M src/Icon.tsx
     M src/Results.tsx
     M src/ResultsList.tsx
     M src/domain/processBatch.ts
     M src/domain/validateIdentifier.ts
     M src/styles.css
     M tests/batch.test.ts
     M tests/browser.mjs
     M tests/scan.mjs
     M tests/spreadsheet.test.ts
    ?? docs/qa/ux-1366-new-batch.png
    ?? docs/qa/ux-1366-new-home.png
    ?? docs/qa/ux-360-new-edit.png
    ?? docs/qa/ux-360-new-last.png
    ?? docs/qa/ux-360-new-single.png
    ?? src/LineEditor.tsx
    ✓ • 263ms

## Assistant

Implemented all eight improvements for both first-time users and professional users.

### For first-time users
- **Try sample** runs instantly and preserves existing input.
- Single identifiers receive a simplified result layout.
- Errors appear immediately, with clearer correction instructions.
- The statistics section now highlights practical benefits.

### For professional users
- **Edit line** lets users correct individual identifiers and automatically recheck the batch.
- Compact results with expandable field breakdowns.
- Sticky pagination makes navigating large batches easier.
- Filters and duplicate counts update after corrections.

### Updated previews

[Homepage](filesure-cin-checker/docs/qa/ux-1366-new-home.png) · [Desktop results](filesure-cin-checker/docs/qa/ux-1366-new-batch.png) · [Mobile results](filesure-cin-checker/docs/qa/ux-360-new-single.png) · [Line editor](filesure-cin-checker/docs/qa/ux-360-new-edit.png)

### Verification

| Check | Result |
|---|---|
| Unit tests | 180/180 passed |
| Production build | Passed |
| Responsive layouts | 6 widths passed |
| Accessibility scans | 14 scans, zero violations |
| Keyboard navigation at 200% zoom | Passed |
| 10,000 identifiers | Under 100 ms median |
| Action-triggered network requests | Zero |

**All changes are implemented and tested locally.** They haven't been pushed to GitHub or deployed to Vercel yet.

## User

Is Try sample needed?

## Assistant

**I would keep Try sample.** It’s optional in the PRD, but valuable for this particular project.

### Why it helps

- **First-time users** can understand the tool without finding a CIN or LLPIN themselves.
- **FileSure evaluators** can experience validation, duplicates, warnings and filtering in one click.
- **Feature discovery** improves because users immediately see what the checker can do.
- It follows FileSure’s approach of providing examples in its existing tools.

### What I would reconsider

We currently have three ways to demonstrate the checker:

- Try sample button
- Clickable CIN and LLPIN examples
- What you get back preview card

There is some redundancy.

**My recommendation:** Keep Try sample, rename it **“Try sample data”**, retain the preview card, and consider removing the clickable example chips to reduce visual clutter.

The sample button has particular value during a take-home assessment, where the evaluator’s first impression matters.
