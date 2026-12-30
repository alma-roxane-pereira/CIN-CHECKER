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
