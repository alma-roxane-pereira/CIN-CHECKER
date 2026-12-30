import { expect, it } from 'vitest'
import { processBatch } from '../src/domain/processBatch'
import { cleanedColumn, resultsCsv } from '../src/domain/spreadsheet'

const batch = (input: string) => processBatch(input, 2026)

it('references the first source line across blank lines, invalid rows and warnings', () => {
  const result = batch('\n aaa-0000 \n?\r\nAAA-0000\n?\naaa-0000\t\nAAA-0001')
  expect(result.rows.map(row => row.duplicateOf)).toEqual([undefined, undefined, 2, 3, 2, undefined])
  expect(result.summary).toEqual({total: 6, valid: 4, invalid: 2, needsReview: 3, duplicates: 3})
})

it('compares the full normalized value without repairing internal whitespace or lookalikes', () => {
  const prefix = 'A'.repeat(81)
  const result = batch([prefix + 'B', prefix + 'C', 'AAA-0001', 'AAA–0001', 'AAA-00 01'].join('\n'))
  expect(result.summary.duplicates).toBe(0)
})

it('keeps leading, interior and trailing blank lines, repeats, invalid text and zeros', () => {
  expect(cleanedColumn(batch('\r\n aaa-0001\r \nAAA-0001\n aaa1234 \r\n\n')))
    .toBe('\nAAA-0001\n\nAAA-0001\nAAA1234\n\n')
})

it('quotes embedded tabs and quotes as one spreadsheet cell', () => {
  expect(cleanedColumn(batch('x\t=y\n"a"'))).toBe('"X\t=Y"\n"""A"""')
})

it.each(['=1+1', '+1', '-1', '@x', ' \t=1', '\u200b+3', '＝1'])('protects %s in both outputs', input => {
  const result = batch(input)
  const normalized = result.rows[0]!.normalized
  expect(resultsCsv(result.rows)).toContain('"' + "'" + input + '","' + "'" + normalized + '"')
  expect(cleanedColumn(result)).toBe("'" + normalized)
})

it('escapes CSV delimiters, quotes and Unicode and retains the entire original', () => {
  const original = 'a,"b",Δ' + 'x'.repeat(90)
  const csv = resultsCsv(batch(original).rows)
  expect(csv).toContain('"a,""b"",Δ' + 'x'.repeat(90) + '"')
  expect(csv.split('\r\n')).toHaveLength(3)
})

it('exports only supplied rows and retains their original status, line numbers and issues', () => {
  const rows = batch('AAA-0000\n\n aaa-0000 \nU62011ZZ2099FLC000000').rows
  const csv = resultsCsv(rows.slice(1))
  expect(csv.split('\r\n')[1]).toMatch(/^"3"," aaa-0000 ","AAA-0000","Valid format","Yes","1","LLP"/)
  expect(csv).toContain('"0000","Warning · Verify')
  expect(csv).toContain('"Invalid under supported rules","Yes"')
  expect(csv).toMatch(/Error · Unsupported.*Error · Year.*Warning · Published.*Warning · Verify/)
})
