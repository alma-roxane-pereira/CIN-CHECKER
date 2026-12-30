**You:**

I want to build same replica of [https://www.filesure.in/](https://www.filesure.in/) like how they have presented ex like in their compliance check, i want claude code to work on it

* * *

**ChatGPT:**

I suggest making your **CIN & LLPIN Checker look like another tool within FileSure's existing Free Tools section**, rather than a standalone application with an unrelated design.

I've reviewed both of these pages:

- [filesure.in](https://www.filesure.in/?utm_source=chatgpt.com)
- [filesure.in](https://www.filesure.in/tools/compliance-check?utm_source=chatgpt.com)

Their Compliance Check follows a product-oriented structure: navigation, a focused search interface, example results, feature explanations, a three-step guide, FAQs, educational content and a footer. 

[FileSure](https://www.filesure.in/tools/compliance-check?utm_source=chatgpt.com) · [FileSure](https://www.filesure.in/?utm_source=chatgpt.com)

Your CIN checker should follow the same design philosophy, making it feel like something FileSure could integrate directly into its website.

## 1. Proposed website structure

FileSure

Developers

Free Tools ⌄

Pricing

Get Started

Free Tool · No sign-in required

Check any CIN or LLPIN.

Validate and understand Indian corporate identifiers.

Enter a CIN or LLPIN

L17110MH1973PLC019786

Check

Try an example: CIN · LLPIN · Invalid identifier

Valid CIN format

Structural validation only · Not an MCA registry check

L

Listing

17110

Industry

MH

State

1973

Year

PLC

Type

019786

Reg. no.

View decoded details and validation checks

HOW IT WORKS

Three steps to understanding a CIN

1

Enter identifier

2

Check format

3

Read the result

Frequently asked questions

What is a CIN?

+

FileSure · CIN & LLPIN Checker · Take-home prototype

Conceptual layout of the proposed checker. Colours and typography are illustrative, not sampled from the actual website.

## 2. Prompt for Claude Code

Open Claude Code inside your existing CIN checker repository. Enable its Chrome integration or provide Playwright browser access, and paste the following prompt.

Claude Code — Frontend redesign prompt · Copy full prompt

**Role:** You are a senior frontend engineer, UI/UX designer and product designer working on my existing FileSure CIN & LLPIN Checker take-home assignment.

**Objective:** Redesign the existing application's frontend so that it looks and feels like a native addition to FileSure's Free Tools ecosystem. The target is high visual fidelity and product consistency, not a generic SaaS template.

**Reference websites:**

- [filesure.in](https://www.filesure.in/?utm_source=chatgpt.com)
- [filesure.in](https://www.filesure.in/tools/compliance-check?utm_source=chatgpt.com)
- [filesure.in](https://www.filesure.in/tools/xbrl-viewer?utm_source=chatgpt.com)

---

**Phase 1 — Live website research**

Use Claude in Chrome, Playwright or an available browser automation tool to visually inspect the reference pages.

Capture desktop and mobile screenshots. Determine the actual:

- Typography, font sizes and weights
- Brand colours and backgrounds
- Spacing and container widths
- Navigation and dropdown menus
- Buttons, cards, borders and shadows
- Input fields and status indicators
- Footer, icons and responsive behaviour

Inspect computed styles where permitted. Do not guess the design system or bypass access restrictions. Document unavailable references.

---

**Phase 2 — Existing project audit**

Inspect the current repository, assignment requirements, README, validation engine, tests and previous independent evaluation if available.

Establish a passing test baseline before making modifications.

Preserve the existing validation logic, historical code handling, normalization, uncertainty handling and detailed error diagnostics. Do not rewrite working business logic for aesthetic reasons.

---

**Phase 3 — Design system**

Create reusable design tokens and components based on the observed FileSure interface.

Match its visual language as closely as possible through an original implementation.

Avoid generic AI-generated design patterns, excessive rounded cards, unnecessary gradients, glassmorphism and decorative animations.

Use brand assets only where authorized, and identify the application as a take-home prototype.

---

**Phase 4 — Frontend implementation**

Implement the following sections:

1. FileSure-style navigation and Free Tools dropdown.
2. Free Tool label and focused hero section.
3. CIN/LLPIN input, check button and clickable examples.
4. In-place validation results.
5. Interactive, accessible identifier anatomy.
6. Decoded field information.
7. Position-specific error diagnostics.
8. Educational result preview.
9. What you get section.
10. Three-step how-it-works section.
11. FAQ accordion.
12. Explanation of CIN and LLPIN formats.
13. Reference-consistent footer.

Clearly distinguish structural validation from official MCA registry verification.

Do not invent company information, registry status, statistics or API functionality. Do not introduce unnecessary authentication or unrelated features.

---

**Phase 5 — Quality assurance**

Test valid, invalid and uncertain identifiers, historical codes, whitespace, lowercase, empty inputs and all existing supported edge cases.

Test responsive layouts at 360, 390, 768, 1024, 1440 and 1920 pixels.

Verify keyboard navigation, accessibility, colour contrast, focus indicators and screen reader semantics.

Run the existing tests, lint, type checks and production build.

Capture before-and-after screenshots and compare them against the reference website. Fix all discovered regressions.

---

**Phase 6 — Final delivery**

Provide the redesigned application, screenshots, design rationale, modified files, actual test results, documented AI-assisted workflow and remaining limitations.

Do not commit, push or deploy without permission.

Start with live visual research, inspect the existing repository, implement the redesign and verify everything end to end. Make reasonable implementation decisions independently and document assumptions and blockers.

Keep the original assignment scope. Prioritize a polished, reliable product over unnecessary features.

## 3. What Claude should preserve

Your previous independent evaluation identified the validation engine as one of the strongest parts of your submission. The redesign should build on that strength, not replace it.

> Interactive content unavailable: MemoryCite

| Component | Action |
| --- | --- |
| CIN validation engine | Preserve |
| LLPIN validation engine | Preserve |
| Historical jurisdiction handling | Preserve |
| Detailed error diagnostics | Preserve |
| Automated tests | Preserve and extend |
| Typography and colours | Match FileSure |
| Navigation and footer | Redesign |
| Results presentation | Improve |
| Mobile experience | Improve |
| Educational content | Match FileSure's presentation style |

## 4. Recommended AI workflow

**Claude in Chrome / Playwright**

Inspect FileSure's real interface and extract design patterns.

↓

**Claude Code**

Implement the redesign in the existing repository.

↓

**Codex or an independent Claude session**

Evaluate functionality, visual fidelity and regressions.

↓

**Your manual review**

Compare both websites side by side before submission.

**Important limitation:** I could retrieve FileSure's page content and section structure, but I haven't verified its live rendered typography, colours or pixel-level layout. That's why the prompt explicitly requires Claude to inspect the actual website before implementing anything.

The impression you want the FileSure evaluator to have is not simply that you built a good CIN checker, but that **you understood their existing product, their design language and how your work could fit into their platform.**