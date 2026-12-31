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
  onStart: () => void
  onReturn: () => void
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

function FormatNotice() {
  return <div className="trust" role="note">
    <Icon name="info" />
    <p><strong>Format checks don’t confirm registration.</strong> Historical codes may be missing.</p>
  </div>
}

export function Results({ batch, sample, onRestore, onStart, onReturn, onUpdate }: Props) {
  const [filter, setFilter] = useState<Filter>('total')
  const [page, setPage] = useState(1)
  const heading = useRef<HTMLHeadingElement>(null)
  const range = useRef<HTMLParagraphElement>(null)
  const anchor = useRef<HTMLParagraphElement>(null)
  const editedLine = useRef<number | null>(null)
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
    anchor.current?.scrollIntoView({ block: 'start' })
  }

  function save(value: string) {
    if (!editing) return
    const line = editing.lineNumber
    const next = onUpdate(line, value)
    const updated = next.rows.find(row => row.lineNumber === line)!
    const remaining = filtered(next.rows, filter)
    const index = remaining.indexOf(updated)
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

  return <section className={single ? 'results single' : 'results'} aria-labelledby="results-heading">
    <div className="shell">
    <div className="results-heading">
      <h2 id="results-heading" tabIndex={-1} ref={heading} aria-describedby="totals">
        {sample ? 'Sample results' : single ? 'Your result' : 'Results'}
      </h2>
      {sample ? <button type="button" className="sample" onClick={onRestore ?? onStart}>
        {onRestore ? 'Back to my list' : 'Check my own list'}
      </button> : <button type="button" className="sample" onClick={onReturn}>
        <Icon name="up" size={16} /> Back to input
      </button>}
    </div>
    <span id="totals" className="sr-only">
      {number(summary.total)} checked, {number(summary.valid)} valid, {number(summary.invalid)} invalid,{' '}
      {number(summary.needsReview)} {summary.needsReview === 1 ? 'needs' : 'need'} review,{' '}
      {number(summary.duplicates)} {summary.duplicates === 1 ? 'duplicate' : 'duplicates'}.
    </span>
    {!single && <>
    <div className="mobile-summary">
      <span>{number(summary.total)} checked</span>
      <span><Icon name="check" size={16} />{number(summary.valid)} valid</span>
      <span><Icon name="error" size={16} />{number(summary.invalid)} invalid</span>
    </div>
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
    <div className="result-tools">
      <label className="filter-select">
        <Icon name="filter" size={16} />
        <span aria-hidden="true">{filter === 'total' ? 'All results' : filters[filter]}</span>
        <Icon name="chevron" size={15} />
        <select aria-label="Filter results" value={filter} onChange={event => changeFilter(event.target.value as Filter)}>
          {(Object.keys(filters) as Filter[]).map(key =>
            <option key={key} value={key}>{key === 'total' ? 'All results' : filters[key]} ({number(summary[key])})</option>
          )}
        </select>
      </label>
      {actions}
    </div>
    <FormatNotice />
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
    {single && <><FormatNotice />{actions}</>}
    {editing && <LineEditor row={editing} onSave={save} onCancel={() => setEditing(null)} />}
    </div>
  </section>
}
