import { validateIdentifier, type Result } from './validateIdentifier'

export function statusOf(row: Result) {
  return {
    valid: !row.issues.some(issue => issue.category !== 'warning'),
    needsReview: row.issues.some(issue => issue.category === 'warning'),
  }
}

function normalize(line: string): string {
  let start = 0
  let end = line.length
  while (start < end && (line[start] === ' ' || line[start] === '\t')) start++
  while (end > start && (line[end - 1] === ' ' || line[end - 1] === '\t')) end--
  return line.slice(start, end).replace(/[a-z]/g, letter => letter.toUpperCase())
}

function processLine(original: string, normalized: string, lineNumber: number, year: number, duplicateOf?: number) {
  // Bound the preview and positional checks while counting the full line.
  const characters: string[] = []
  let length = 0
  for (const char of normalized) {
    if (length < 80) characters.push(char)
    length++
  }
  const preview = characters.join('')
  return {
    lineNumber, original, normalized, length, preview, duplicateOf,
    ...validateIdentifier(characters, length, year, normalized),
  }
}

export function processBatch(input: string, currentYear: number) {
  const rows: ReturnType<typeof processLine>[] = []
  let invalid = 0
  let needsReview = 0
  const lines = input.split(/\r\n?|\n/)
  const firstLines = new Map<string, number>()
  lines.forEach((original, index) => {
    const normalized = normalize(original)
    if (!normalized) return
    const duplicateOf = firstLines.get(normalized)
    if (duplicateOf === undefined) firstLines.set(normalized, index + 1)
    const row = processLine(original, normalized, index + 1, currentYear, duplicateOf)
    rows.push(row)
    const status = statusOf(row)
    if (!status.valid) invalid++
    if (status.needsReview) needsReview++
  })
  const total = rows.length
  return {
    rows, lineCount: lines.length,
    summary: { total, valid: total - invalid, invalid, needsReview, duplicates: total - firstLines.size },
  }
}

export type Batch = ReturnType<typeof processBatch>
export type BatchRow = Batch['rows'][number]

export function verdictOf(row: Result) {
  if (statusOf(row).valid) return 'Valid format'
  if (row.issues.some(issue => issue.category === 'structural')) return 'Invalid format'
  const errors = row.issues.filter(issue => issue.category === 'domain')
  if (errors.every(issue => issue.field === 'year')) return 'Invalid year'
  return errors.some(issue => issue.field === 'year') ? 'Invalid year and code' : 'Unrecognised code'
}

export const entities = { CIN: 'Company', LLPIN: 'LLP', UNKNOWN: 'Unknown' }
