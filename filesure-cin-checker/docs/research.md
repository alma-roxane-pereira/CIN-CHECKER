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
| JK | Jammu and Kashmir / historical jurisdiction | R5 identifies J&K; local policy flags possible Ladakh ambiguity, so no precise current location claim |

Other potential aliases, including OD, TS, CT, LA, etc., are **not approved simply by this list**. Research before adding them; no guessing. This table intentionally does not guarantee exhaustive historical coverage.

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
