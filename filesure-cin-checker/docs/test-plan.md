# Test plan and acceptance criteria

Local engine verification completed 30 December 2026. The browser and publication checks remain future release targets. Use synthetic data except for attributed examples.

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

## Future UI, security, accessibility and performance

Use Playwright for critical workflows after UI authorization. Include page boundaries 50/51 and edits from the final page.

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
| E11 | Change optional filter while on page 2+ | Reset to page 1; announced count; correct range |
| E14 | Reload page | No previous identifiers in app storage/history |

Performance procedure: run a production build, record hardware, browser/version, exact fixture size, time from Check event to visible first page and total (not just pure function runtime), repeat at least three times and report measurements. If slower than target, profile validation vs rendering before considering worker or limits. Do not assert the target is met without results.

## Test execution record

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
