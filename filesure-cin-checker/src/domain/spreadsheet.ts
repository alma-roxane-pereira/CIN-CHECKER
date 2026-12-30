import { entities, statusOf, verdictOf, type Batch, type BatchRow } from './processBatch'

// Spreadsheet readers can ignore leading whitespace or control characters.
function protectCell(value: string) {
  return /^[\s\p{Cc}\p{Cf}]*[=+@＝＋－＠-]/u.test(value) ? "'" + value : value
}

function csvLine(cells: (string | number | undefined)[]) {
  return cells.map(cell => '"' + protectCell(String(cell ?? '')).replaceAll('"', '""') + '"').join(',')
}

export function resultsCsv(rows: readonly BatchRow[]) {
  const lines = [csvLine([
    'Line', 'Original', 'Normalized', 'Verdict', 'Needs review', 'Duplicate of line',
    'Entity', 'Listing', 'State / Territory', 'State note', 'Year', 'Company type',
    'Industry', 'Registration', 'LLPIN serial', 'Issues',
  ])]
  for (const row of rows) {
    const { fields, issues } = row
    lines.push(csvLine([
      row.lineNumber, row.original, row.normalized, verdictOf(row),
      statusOf(row).needsReview ? 'Yes' : 'No', row.duplicateOf,
      entities[row.kind], fields.listing, fields.state, fields.stateNote, fields.year,
      fields.companyType, fields.industry, fields.registration, fields.serial,
      issues.map(issue => (issue.category === 'warning' ? 'Warning' : 'Error') + ' · ' + issue.message).join(' | '),
    ]))
  }
  return lines.join('\r\n') + '\r\n'
}

export function cleanedColumn({ rows, lineCount }: Batch) {
  const lines = Array<string>(lineCount).fill('')
  for (const row of rows) {
    // A tab would paste into a second cell. Quote these cells using spreadsheet TSV rules.
    const value = protectCell(row.normalized)
    lines[row.lineNumber - 1] = /[\t"]/.test(value) ? '"' + value.replaceAll('"', '""') + '"' : value
  }
  return lines.join('\n')
}
