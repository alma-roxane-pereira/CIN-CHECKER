import { useState } from 'react'
import type { Batch } from './domain/processBatch'
import { cleanedColumn, resultsCsv } from './domain/spreadsheet'
import { Icon } from './Icon'

type Props = { batch: Batch, matches: Batch['rows'], filterLabel: string }

export function SpreadsheetActions({ batch, matches, filterLabel }: Props) {
  const [expanded, setExpanded] = useState(false)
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

  return <>
    <button className="export-toggle" type="button" aria-controls="export-panel"
      aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
      <Icon name="download" size={16} /> Copy or export <Icon name="chevron" size={15} />
    </button>
    <div id="export-panel" className="spreadsheet">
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
  </>
}
