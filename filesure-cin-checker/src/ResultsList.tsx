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

  const edit = <button className="row-edit" id={'edit-line-' + lineNumber} type="button" aria-label={'Edit line ' + lineNumber}
    onClick={() => onEdit(row)}><Icon name="edit" size={14} /> Edit</button>
  const hasExtra = fields.industry || fields.serial || fields.registration || aligned
  const toggle = (mobile || hasExtra) && <button type="button" className="row-toggle"
    aria-expanded={expanded} aria-label={(expanded ? 'Hide details' : 'Show details') + ' for line ' + lineNumber}
    onClick={() => setExpanded(!expanded)}>
    {expanded ? 'Hide details' : 'Show details'} <Icon name="chevron" size={15} />
  </button>
  // Decoded fields stay on screen when the row is collapsed, so the caveat has to as
  // well. Hidden behind the toggle it cannot qualify what the reader is already seeing.
  const caveat = !statusOf(row).valid && row.kind !== 'UNKNOWN' &&
    <p className="field-source">Decoded from the input only. Check these details before using them.</p>
  const extra = <>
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
    {single && statusOf(row).valid && statusOf(row).needsReview &&
      <p className="review-help">The format is correct. One or more details still need confirmation.</p>}
    {row.issues.length > 0 && <Issues row={row} />}
    {caveat}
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
    {(row.issues.length > 0 || caveat) && <tr><td colSpan={8}>
      {row.issues.length > 0 && <Issues row={row} />}
      {caveat}
    </td></tr>}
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
