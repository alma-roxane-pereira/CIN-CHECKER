# Implementation and submission checklist

Deadline in the original assessment: Saturday, 2 January 2027, 11:59 PM IST. The following schedule is a proposed three-hour allocation, not a requirement to implement every optional feature.

| Time | Work | Exit criteria |
|---|---|---|
| 0–10 min | Freeze decisions | Approved amendments recorded |
| 10–20 min | Setup | Strict TypeScript and test tooling |
| 20–70 min | Domain and tests | Reference, Unicode, mixed and large batches verified |
| 70–110 min | Future responsive UI | Counts, results, pagination and accessible controls |
| 110–130 min | Future QA | Playwright, keyboard, network and performance |
| 130–145 min | Publication after approval | Verify public access |
| 145–180 min | Submission | Check README, genuine chat exports, video and portal submission |

This is a planning estimate. Current authorization ends after local domain verification and a minimal shell. No commit or public release. Later UI and publication require authorization. Defer exports, clipboard, visual breakdown and uploads. Invalid filtering is optional.

## Product release gate

- [ ] Every assessment field returned or explicitly marked unavailable/not applicable.
- [x] Unknown-code verdict and historical mapping policy reviewed by owner.
- [ ] Precise independent error reporting; malformed lines do not abort batch.
- [x] Local engine fixtures for blank, mixed, Unicode, old-year and long-batch input verified. See [execution record](test-plan.md#test-execution-record).
- [ ] 360px/1440px mobile and desktop behavior; keyboard/focus/live region.
- [ ] Trust boundary visible beside results.
- [ ] Check and clear send no identifier data over network.
- [x] Local shell build, strict type checking and domain tests recorded.
- [ ] Repeat the production build and test the integrated UI before release.
- [ ] README explains architecture, setup, test commands, sources and limitations.

## Mandatory submission evidence (from assessment)

- [ ] Public live link, tested in a private window without signing in.
- [ ] Public GitHub repository containing complete code.
- [ ] Full, original, unedited ChatGPT conversations exported as `.md` with user prompts and AI responses.
- [ ] Share links to each relevant ChatGPT/Claude.ai chat, with Markdown backup.
- [ ] Full Codex/editor chat history exported faithfully into `ai-chats/`; do not ask AI to reconstruct or rewrite conversations.
- [ ] Inspect exports for completeness before submission; never put secrets into AI chats in the first place.
- [ ] Demo video around five minutes, maximum ten.
- [ ] Submit through https://careers.filesure.in/project/send before deadline.

**Without AI chats and video, the project is not reviewed.** Generated project docs are not a substitute for original chat exports.

## Suggested five-minute demo

| Time | Show |
|---|---|
| 0:00–0:30 | User problem and first-load page |
| 0:30–1:30 | Mixed CIN/LLPIN decoding and results |
| 1:30–2:15 | Multiple errors, legacy identifiers and review warnings |
| 2:15–3:00 | Architecture, pure functions, no backend |
| 3:00–3:45 | Actual tests and performance evidence; limitations |
| 3:45–4:30 | Actual AI steering examples and corrections |
| 4:30–5:00 | Mobile view, public deployment, next steps |

Do not report unexecuted tests or fabricated AI interactions as evidence. Explain the choices you actually made.
