import { expect, it } from 'vitest'
import { processBatch, statusOf } from '../src/domain/processBatch'

const batch = (text: string) => processBatch(text, 2026)
const check = (text: string) => batch(text).rows[0]!

it.each(['AAA-1234','AAA-0001','AAA-2020','ZZZ-9999','lll-1234'])(
  'keeps %s serial separate from incorporation details', value => {
    expect(check(value)).toMatchObject({
      kind: 'LLPIN', issues: [],
      fields: {
        listing: 'Not applicable', companyType: 'Not applicable',
        state: 'Not encoded', year: 'Not encoded', serial: value.slice(4),
      },
    })
  })
it('warns on zero serial', () => {
  expect(statusOf(check('AAA-0000'))).toEqual({valid: true, needsReview: true})
})
it.each([
  ['AAA1234','LLPIN_MISSING_HYPHEN',4], ['AAA_1234','LLPIN_SEPARATOR',4],
  ['AAA–1234','LLPIN_SEPARATOR',4], ['AAA 1234','LLPIN_SEPARATOR',4],
  ['AA1-1234','LLPIN_PREFIX',3], ['AAA-12O4','LLPIN_SERIAL',7],
  ['AAA-１２３４','LLPIN_SERIAL',5], ['АAA-1234','LLPIN_PREFIX',1],
  ['ſAA-1234','LLPIN_PREFIX',1], ['AßA-1234','LLPIN_PREFIX',2],
  ['AA😀-12O4','LLPIN_PREFIX',3],
] as const)('diagnoses %s', (value, code, position) => {
  const row = check(value)
  expect(row.kind).toBe('LLPIN')
  expect(row.issues[0]).toMatchObject({category: 'structural', code, position})
  expect(statusOf(row).valid).toBe(false)
})
it('counts a supplementary character once', () => {
  const row = check('AA😀-12O4')
  expect(row.issues.map(i => i.position)).toEqual([3,7])
  expect(row.issues[0]?.message).toContain('U+1F600')
})
it.each([
  ['AAA-123','LLPIN_LENGTH'], ['AAA-12345','LLPIN_LENGTH'],
  ['AAA--1234','LLPIN_SEPARATOR'], ['AA-A1234','LLPIN_SEPARATOR'],
  ['L17110MH1973PLC01978','CIN_LENGTH'], ['L17110MH1973PLC0197860','CIN_LENGTH'],
  ['AAA-1234,BBB-1234','ONE_PER_LINE'],
])('avoids cascading errors for %s', (input, code) => {
  const row = check(input)
  expect(row.issues.map(i => i.code)).toEqual([code])
  expect(row.fields.year).not.toBe('1973')
})
it.each(['HELLO','12345678','ABCDEFGHIJKLMNOPQRSTU','<script>alert(1)</script>'])(
  'does not force a classification for %s', value => {
    expect(check(value)).toMatchObject({kind: 'UNKNOWN', issues: [{code:'UNKNOWN_FORMAT'}]})
    expect(check(value).issues[0]?.message).toMatch(/CIN.*LLPIN/)
  })
it.each([
  ['AAA-12\u200B34','U+200B'], ['\u00a0AAA-1234','U+00A0'],
  ['U62011 KA2020PTC123456','U+0020'], ['AAA-12\t34','U+0009'],
  ['AAA-1234\uFEFF','U+FEFF'], ['AAA–1234','U+2013'],
])('explains retained whitespace or Unicode in %s', (value, point) => {
  const row = check(value)
  expect(row.normalized).toBe(value)
  expect(row.issues).toHaveLength(1)
  expect(row.issues[0]?.message).toContain(point)
})
it('only strips ASCII space and tab, retaining raw text, source lines and duplicates', () => {
  const result = batch('  l17110mh1973plc019786\t\r\n\nAAA-2020\rL17110MH1973PLC019786\n')
  expect(result.rows.map(r => r.lineNumber)).toEqual([1,3,4])
  expect(result.rows[0]?.original).toBe('  l17110mh1973plc019786\t')
  expect(result.rows[0]?.normalized).toBe('L17110MH1973PLC019786')
  expect(result.summary).toEqual({total:3, valid:3, invalid:0, needsReview:0})
})
it('does not turn blank lines into failures', () => {
  expect(batch(' \t\r\n\r')).toEqual({rows:[],summary:{total:0,valid:0,invalid:0,needsReview:0}})
})
it('counts review independently of validity and isolates bad rows', () => {
  expect(batch('AAA-0000\n?\nU62011ZZ2020FLC123456\nAAA-0001').summary)
    .toEqual({total:4,valid:2,invalid:2,needsReview:2})
})
it('bounds previews while retaining a long original and exact code point length', () => {
  const input = '😀'.repeat(100000)
  const row = check(input)
  expect(row.original).toBe(input)
  expect(Array.from(row.preview)).toHaveLength(80)
  expect(row.length).toBe(100000)
  expect(row.issues[0]?.message).toContain('100000')
})
it.each(['AAA-0001','X17A10MH1973PLC01978B'])('checks 10,000 copies of %s', input => {
  const result = batch(Array(10000).fill(input).join('\n'))
  expect(result.rows).toHaveLength(10000)
  expect(result.rows.at(-1)?.lineNumber).toBe(10000)
  expect(result.summary.invalid).toBe(input === 'AAA-0001' ? 0 : 10000)
})


it.each(['AAA1-234', 'A-AA1234', 'AAA-1-234', 'AAA12-34'])(
  'reports a displaced or extra hyphen once in %s', value => {
    const row = check(value)
    expect(row.kind).toBe('LLPIN')
    expect(row.fields.serial).toBeUndefined()
    expect(row.issues.map(i => i.code)).toEqual(['LLPIN_SEPARATOR'])
  })
it('retains original Unicode space-only input as an error', () => {
  const row = check('\u00a0')
  expect(row.issues[0]?.message).toContain('U+00A0')
})
it('does not normalize away internal spaces', () => {
  const row = check('L17 10MH1973PLC019786')
  expect(row.issues).toMatchObject([{field: 'industry', position: 4}])
  expect(row.fields.year).toBe('1973')
})
it('preserves a valid serial when only the separator was substituted', () => {
  expect(check('AAA_0001').fields.serial).toBe('0001')
})


it('withholds speculative CIN fields after an inserted space and truncated serial', () => {
  const row = check('L17110 MH1973PLC01978')
  expect(row.issues).toMatchObject([{code:'CIN_ALIGNMENT',position:7}])
  expect(row.fields.year).toBeUndefined()
})
