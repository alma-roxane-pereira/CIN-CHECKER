import { useState, useSyncExternalStore } from 'react'
import { entities, statusOf, verdictOf, type BatchRow as Row } from './domain/processBatch'
import { Anatomy, segmentsFor } from './Anatomy'
import { Icon } from './Icon'
import { CompanyLookup } from './CompanyLookup'
const llpColumns = ['Entity', 'Prefix', 'Serial number']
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
    {!valid && clipped && <small>{row.length > 80 ? 'Showing the first 80 of ' : 'Normalized preview · '}{row.length} {row.length === 1 ? 'character' : 'characters'}</small>}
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

type RowProps = { row: Row, mobile: boolean, single: boolean, llpTable: boolean, onEdit: Edit, onLookup: (cin: string) => void }

function ResultRow({ row, mobile, single, llpTable, onEdit, onLookup }: RowProps) {
  const { fields, lineNumber } = row
  const llp = row.kind === 'LLPIN'
  const [expanded, setExpanded] = useState(single && !llp)
  const aligned = hasAlignedFields(row)
  const segments = (expanded || llp) && aligned ? segmentsFor(row.normalized, row.kind, row.issues) : null
  // Keep a readable serial even when a substituted separator prevents slicing.
  // Never extract a prefix from a shifted or structurally invalid prefix field.
  const prefix = llp && segments?.[0] && !segments[0].severity ? segments[0].value : undefined
  const llpValues = [
    { label: 'Prefix', value: prefix },
    { label: 'Serial number', value: fields.serial },
  ]
  const company = [entities[row.kind], fields.listing, fields.state, fields.year, fields.companyType]
    .map((value, index) => ({
      label: columns[index],
      content: <>{value ?? 'Unavailable'}{index === 2 && fields.stateNote && <small>{fields.stateNote}</small>}</>,
    }))
  const llpNote = <p className="llp-note">
    <Icon name="info" size={17} />
    <span>Check MCA records for the LLP’s registered state and year of incorporation.
      Listing status and company type don’t apply to LLPs.</span>
  </p>

  const edit = <button className="row-edit" id={'edit-line-' + lineNumber} type="button" aria-label={'Edit line ' + lineNumber}
    onClick={() => onEdit(row)}><Icon name="edit" size={14} /> Edit</button>
  const hasExtra = aligned || fields.industry || fields.registration
  const toggleText = expanded ? 'Hide breakdown' : 'Show breakdown'
  const toggle = hasExtra && <button type="button" className="row-toggle"
    aria-expanded={expanded} aria-label={toggleText + ' for line ' + lineNumber}
    onClick={() => setExpanded(!expanded)}>
    {toggleText} <Icon name="chevron" size={15} />
  </button>
  const actions = <div className="row-actions">
    {edit}{toggle}
    {row.kind === 'CIN' && statusOf(row).valid &&
      <button type="button" className="company-lookup" aria-haspopup="dialog"
        aria-label={'Company details for line ' + lineNumber} onClick={() => onLookup(row.normalized)}>
        <Icon name="building" size={14} /> Company details
      </button>}
  </div>
  const caveat = !statusOf(row).valid && row.kind !== 'UNKNOWN' &&
    <p className="field-source">Decoded from the input only. Check these details before using them.</p>
  const extra = <>
    <div className="extra-fields">
      {fields.industry && <span>Industry <code>{fields.industry}</code></span>}
      {fields.registration && <span>Registration <code>{fields.registration}</code></span>}
    </div>
    {segments && <Anatomy segments={segments} lineNumber={lineNumber} />}
    {llp && !single && llpNote}
  </>
  if (mobile) return <article className="result-card">
    <div className="card-title"><h3>Line {lineNumber}</h3><Status row={row} /></div>
    <Identifier row={row} />
    {single && statusOf(row).valid && statusOf(row).needsReview &&
      <p className="review-help">The format is correct. One or more details still need confirmation.</p>}
    {row.issues.length > 0 && <Issues row={row} />}
    {caveat}
    {llp ? <>
      <dl>
        <div><dt>Entity</dt><dd>{single ? 'Limited Liability Partnership' : 'LLP'}</dd></div>
        {single && <div><dt>Identifier type</dt><dd>LLPIN</dd></div>}
        {llpValues.map(({ label, value }) => value &&
          <div key={label}><dt>{label}</dt><dd><code>{value}</code></dd></div>
        )}
      </dl>
      {single && llpNote}
    </> : row.kind === 'CIN' && <dl>
      {company.map(({ label, content }) =>
        <div key={label}><dt>{label}</dt><dd>{content}</dd></div>
      )}
    </dl>}
    {actions}
    {expanded && hasExtra && extra}
  </article>

  const cellCount = 3 + (llpTable ? llpColumns : columns).length
  return <tbody>
    <tr>
      <th scope="row">{lineNumber}</th>
      <td><Identifier row={row} />{actions}</td>
      <td><Status row={row} /></td>
      {llp ? <>
        <td>LLP</td>
        {llpTable ? llpValues.map(({ label, value }) =>
          <td key={label}>{value ? <code>{value}</code> : 'Unavailable'}</td>
        ) : <td colSpan={4}>
          <div className="llp-values">
            {llpValues.map(({ label, value }) => value &&
              <span key={label}>{label} <code>{value}</code></span>
            )}
          </div>
        </td>}
      </> : company.map(({ label, content }) => <td key={label}>{content}</td>)}
    </tr>
    {(row.issues.length > 0 || caveat) && <tr><td colSpan={cellCount}>
      {row.issues.length > 0 && <Issues row={row} />}
      {caveat}
    </td></tr>}
    {expanded && hasExtra && <tr className="anatomy-row"><td colSpan={cellCount}>{extra}</td></tr>}
  </tbody>
}

export function ResultsList({ rows, single, onEdit }: { rows: Row[], single: boolean, onEdit: Edit }) {
  const [cin, setCin] = useState<string | null>(null)
  const mobile = useSyncExternalStore(subscribe, () => narrow.matches) || single
  const llpTable = !mobile && rows.every(row => row.kind === 'LLPIN')
  const entries = rows.map(row => <ResultRow key={row.lineNumber} row={row} mobile={mobile}
    single={single} llpTable={llpTable} onEdit={onEdit} onLookup={setCin} />)
  const list = mobile ? <div className="cards">{entries}</div> : <div className="table-wrapper">
    <table>
      <caption className="sr-only">Checked identifiers by source line</caption>
      <thead><tr>
        {['Line', 'Identifier', 'Status', ...(llpTable ? llpColumns : columns)].map(label => <th key={label} scope="col">{label}</th>)}
      </tr></thead>
      {entries}
    </table>
  </div>
  return <>{list}{cin && <CompanyLookup cin={cin} onClose={() => setCin(null)} />}</>
}
