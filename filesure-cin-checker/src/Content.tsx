import { useId, useMemo, useState, type ReactNode } from 'react'
import { processBatch } from './domain/processBatch'
import { kolkataYear } from './utils/date'
import { segmentsFor } from './Anatomy'
import { Icon } from './Icon'

/* ------------------------------------------------------------------ preview */

const examples = [['CIN', 'L17110MH1973PLC019786'], ['LLPIN', 'AAA-1234']] as const

export function PreviewCard({ onAdd }: { onAdd: (value: string) => void }) {
  const [expanded, setExpanded] = useState(false)
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [hovered, setHovered] = useState<number | null>(null)
  const active = hovered ?? picked
  const [kind, value] = examples[index]!
  const row = useMemo(() => processBatch(value, kolkataYear()).rows[0]!, [value])
  const segments = segmentsFor(row.normalized, row.kind) ?? []
  const activePart = active === null ? undefined : segments[active]
  const { listing, state, year, companyType, industry, registration, serial } = row.fields
  const fields = kind === 'CIN' ? [
    ['Listing status', listing], ['Industry code', industry], ['State', state],
    ['Incorporation year', year], ['Company type', companyType], ['Registration number', registration],
  ] : [
    ['Prefix', segments[0]?.value], ['Separator', 'Hyphen (-)'], ['Serial number', serial],
  ]

  function switchExample(next: number) {
    setHovered(null)
    setPicked(null)
    setIndex(next)
  }

  return <section className="preview" aria-label="Example breakdown"
    onKeyDown={event => {
      if (event.key === 'Escape') {
        setPicked(null)
        setHovered(null)
      }
    }}>
    <div className="preview-body" data-expanded={expanded}>
      <div className="preview-heading">
        <h2><Icon name="layers" size={21} /><span>Example<span className="breakdown-label"> breakdown</span></span></h2>
        <div className="switch" data-kind={kind} role="group" aria-label="Example type">
          {examples.map(([name], i) =>
            <button key={name} type="button" aria-pressed={i === index} onClick={() => switchExample(i)}>{name}</button>
          )}
        </div>
      </div>
      <div className="example-content">
        <p className="preview-caption" aria-live="polite">
          {active !== null && activePart
            ? <>{fields[active]![0]} · <span className="part-meaning">{fields[active]![1]}</span>
                <span className="part-position">{activePart.from === activePart.to
                  ? 'Position ' + activePart.from : 'Positions ' + activePart.from + '–' + activePart.to}</span></>
            : (kind === 'CIN' ? 'Corporate Identity Number' : 'LLP Identification Number') + ' · ' + value.length + ' characters'}
        </p>
        <div className="code-strip" role="group" aria-label={'Explore the parts of this ' + kind}>
          {segments.map((segment, i) => <button key={segment.label} type="button"
            aria-label={segment.value + ', ' + fields[i]![0] + ', ' + fields[i]![1]}
            aria-pressed={picked === i} data-active={active === i}
            onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(i) }}
            onPointerLeave={() => setHovered(null)}
            onClick={() => {
              setHovered(null)
              setPicked(picked === i ? null : i)
            }}>
            {segment.value}
          </button>)}
        </div>
        <button type="button" className="preview-toggle" aria-expanded={expanded}
          aria-controls="example-panel" onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Hide fields' : 'Show all ' + fields.length + ' fields'} <Icon name="chevron" />
        </button>
        <div id="example-panel">
          <dl className="preview-fields">
            {fields.map(([name, meaning], i) => <div key={name} data-active={active === i}
              onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(i) }}
              onPointerLeave={() => setHovered(null)}>
              <dt><span aria-hidden="true" />{name}<span className="sr-only"> ({segments[i]?.value})</span></dt>
              <dd>{meaning}</dd>
            </div>)}
          </dl>
          {kind === 'LLPIN' && <p className="llp-note"><Icon name="info" size={17} />
            An LLPIN identifies a limited liability partnership. The serial number gives no information about its state or year of incorporation.</p>}
        </div>
      </div>
      <button className="example" type="button" onClick={() => {
        setExpanded(false)
        onAdd(value)
      }}>
        <Icon name="plus" size={16} /> Add this {kind} to my list
      </button>
    </div>
  </section>
}

const highlights = [
  ['building', 'Entity type', 'See whether the number identifies a company or a limited liability partnership (LLP).'],
  ['chart', 'Listing status', 'Read the first letter of a CIN. L means listed and U means unlisted.'],
  ['pin', 'State or territory', 'See which jurisdiction the CIN code represents, including historical codes.'],
  ['calendar', 'Incorporation year', 'Find the four-digit year in a CIN. The last four digits of an LLPIN are a serial number.'],
  ['layers', 'Company type', 'Read the company classification, such as private limited, public limited or one person company.'],
  ['scan', 'Validation and errors', 'Locate typos by line and character position. Edit a line and recheck the whole list.'],
] as const

export function WhatYouGet() {
  const [open, setOpen] = useState(false)
  return <section className="band" id="what-you-get" aria-labelledby="what-you-get-title">
    <div className="shell">
      <p className="caps rust">What you get</p>
      <h2 id="what-you-get-title">Every identifier, read field by field</h2>
      <p className="guide-intro">A CIN has six parts. An LLPIN has three. The checker explains each part and shows you where a line goes wrong.</p>
      <button type="button" className="guide-toggle" aria-controls="field-guide" aria-expanded={open}
        onClick={() => setOpen(!open)}>
        {open ? 'Hide field guide' : 'Explore the fields'} <Icon name="chevron" />
      </button>
      <ul id="field-guide">
        {highlights.map(([icon, title, description]) =>
          <li key={title}>
            <span className="feature-icon"><Icon name={icon} size={20} /></span>
            <div><h3>{title}</h3><p>{description}</p></div>
          </li>
        )}
      </ul>
    </div>
  </section>
}

/* -------------------------------------------------------------- how it works */

const steps = [
  { title: 'Paste your list', body: 'One CIN or LLPIN per line. Blank lines are skipped but line numbers are kept, so row 48 stays row 48.' },
  { title: 'Check the batch', body: 'Everything is parsed in your browser. Large lists are paged 50 at a time with running totals.' },
  { title: 'Review your results', body: 'Find errors and duplicates, export filtered results to CSV or copy the full cleaned column back into your spreadsheet.' },
]

export function HowItWorks() {
  return <section className="band how" id="how-it-works" aria-labelledby="how-it-works-title">
    <div className="shell">
      <p className="caps rust centred">How it works</p>
      <h2 id="how-it-works-title" className="centred">Check a list in three steps</h2>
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
    a: <p>No. A valid result means the format and supported codes passed the checks. Even a number that was never issued can pass. Check the MCA register to confirm registration and current status.</p>,
  },
  {
    q: 'Why is an identifier marked invalid?',
    a: <p><strong>Invalid format</strong> means the length, characters or separators are wrong.
      <strong> Unrecognised code</strong> means the state or company type is missing from our reference list.
      An <strong>invalid year</strong> is zero or in the future. Check unfamiliar historical codes against MCA records.</p>,
  },
  {
    q: 'Why do some fields say “Unavailable” or “Unresolved”?',
    a: <>
      <p><strong>Unavailable</strong> means the field cannot be read reliably.
        <strong> Unresolved</strong> means the code can be read but is missing from this tool’s reference data.</p>
      <p>In CSV exports, <strong>Not encoded</strong> means the LLPIN contains no state or year.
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
      <p>The error message names the exact character and position, for example{' '}
        <code>U+00A0</code> for a non-breaking space. This tool deliberately reports them rather than
        silently deleting them, so what you check is exactly what your spreadsheet holds.</p>
    </>,
  },
  {
    q: 'How do duplicates, copy and CSV export work?',
    a: <>
      <p>We compare entries after trimming outer spaces and tabs and uppercasing English letters.
        Each repeat points to the first matching line. All occurrences stay in the results.</p>
      <p>Copy cleaned column keeps the original order, blank lines and invalid entries.
        Export CSV saves all matching results across pages. Import registration numbers and serials
        as text to keep leading zeros. Both actions prefix potential spreadsheet formulas with an apostrophe.</p>
    </>,
  },
  {
    q: 'Are my identifiers uploaded anywhere?',
    a: <p>Format checks run in your browser. If you choose <strong>Company details</strong> and confirm
      <strong> Look up company</strong>, our server sends that CIN to data.gov.in. We don’t save your list.
      Your clipboard or downloaded files can retain copies.</p>,
  },
  {
    q: 'How many can I check at once?',
    a: <p>There is no fixed limit. Results appear in pages of 50. Large lists use more memory, so try smaller batches if your browser slows down.</p>,
  },
]

export function Faq() {
  return <section className="band" id="questions" aria-labelledby="questions-title">
    <div className="shell narrow">
      <p className="caps rust">Questions</p>
      <h2 id="questions-title">Understanding your results</h2>
      <Accordion items={faqs} />
    </div>
  </section>
}

/* --------------------------------------------------------------- format guide */

const formats = [
  {
    chip: 'CIN', q: 'Corporate Identity Number — 21 characters',
    a: <>
      <p>Issued to every company registered with the Registrar of Companies. Six fields, fixed width,
        no separators. Example: <code>L17110MH1973PLC019786</code>.</p>
      <dl className="spec">
        <div><dt>Position 1 — Listing</dt><dd><code>L</code> listed on a stock exchange, <code>U</code> unlisted.</dd></div>
        <div><dt>Positions 2–6 — Industry</dt><dd>Five digits for the economic activity at registration.</dd></div>
        <div><dt>Positions 7–8 — State</dt><dd>Two letters for the registering jurisdiction, such as <code>MH</code> or <code>KA</code>.</dd></div>
        <div><dt>Positions 9–12 — Year</dt><dd>Four-digit year of incorporation.</dd></div>
        <div><dt>Positions 13–15 — Type</dt><dd>Three letters: <code>PLC</code>, <code>PTC</code>, <code>OPC</code>, <code>GOI</code>, <code>SGC</code>, <code>NPL</code> and others.</dd></div>
        <div><dt>Positions 16–21 — Number</dt><dd>Six-digit registration number. Leading zeros are significant.</dd></div>
      </dl>
    </>,
  },
  {
    chip: 'LLPIN', q: 'Limited Liability Partnership Identification Number — 8 characters',
    a: <>
      <p>Issued to LLPs. Three letters, an ASCII hyphen, four digits. Example: <code>AAA-1234</code>.</p>
      <dl className="spec">
        <div><dt>Positions 1–3 — Prefix</dt><dd>Three letters, A to Z.</dd></div>
        <div><dt>Position 4 — Separator</dt><dd>A plain ASCII hyphen. An en dash or minus sign is rejected.</dd></div>
        <div><dt>Positions 5–8 — Serial</dt><dd>Four digits. These are a serial number, not a year.</dd></div>
      </dl>
      <p>Check MCA records for an LLP’s registered state and year of incorporation. Listing status and company type do not apply to LLPs.</p>
    </>,
  },
  {
    chip: 'Codes', q: 'Which jurisdiction and type codes are recognised',
    a: <>
      <p>Forty-three jurisdiction codes, including historical and office-level ones that still appear in
        older records: <code>UR</code> and <code>UT</code> for Uttarakhand, <code>OR</code> and
        <code> OD</code> for Odisha, <code>CT</code> and <code>CG</code> for Chhattisgarh,
        <code> TS</code> and <code>TG</code> for Telangana, <code>DD</code> and <code>DN</code> for the
        merged territory, <code>PN</code> for the Pune jurisdiction and <code>TZ</code> for Coimbatore.</p>
      <p>Twelve company type codes: <code>PLC</code>, <code>PTC</code>, <code>OPC</code>,
        <code> GOI</code>, <code>SGC</code>, <code>FTC</code>, <code>FLC</code>, <code>NPL</code>,
        <code> GAP</code>, <code>GAT</code>, <code>ULL</code> and <code>ULT</code>.</p>
      <p>Coverage is not guaranteed to be complete. A code that is not recognised is reported as such,
        with a prompt to confirm it against the MCA register, rather than being resolved to a guess.</p>
    </>,
  },
]

export function FormatGuide() {
  return <section className="band" id="formats" aria-labelledby="formats-title">
    <div className="shell narrow">
      <p className="caps rust">The formats</p>
      <h2 id="formats-title">CIN and LLPIN formats</h2>
      <Accordion items={formats} />
    </div>
  </section>
}
