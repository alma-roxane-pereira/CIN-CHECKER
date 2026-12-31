// Server only. The browser imports the response type, never the API key.
declare const process: { env: { DATA_GOV_IN_API_KEY?: string } }
const endpoint = 'https://api.data.gov.in/resource/4dbe5667-7b6b-41d7-82af-211562424d9a'
const cinPattern = /^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$/

export type Company = {
  cin: string
  name: string
  status?: string
  roc?: string
  registeredOn?: string
  address?: string
  authorisedCapital?: string
  paidUpCapital?: string
  companyClass?: string
  industry?: string
}

function reply(data: object, status = 200) {
  return Response.json(data, { status, headers: { 'Cache-Control': 'private, no-store' } })
}

function unavailable() {
  return reply({ error: 'unavailable' }, 502)
}

// Also bound chunked requests where there is no Content-Length.
async function readCin(request: Request): Promise<string | undefined> {
  const reader = request.body?.getReader()
  if (!reader) return
  const bytes = new Uint8Array(128)
  let used = 0
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      if (used + value.length > bytes.length) {
        await reader.cancel()
        return
      }
      bytes.set(value, used)
      used += value.length
    }
    const input = JSON.parse(new TextDecoder().decode(bytes.subarray(0, used)))
    if (typeof input?.cin === 'string' && Object.keys(input).length === 1 &&
        input.cin.length === 21 && cinPattern.test(input.cin)) return input.cin
  } catch {
    return
  }
}

// Only allow published company fields through. Never relay upstream messages,
// URLs, contact information or the full dataset response to the browser.
function readRecord(row: unknown, expected: string): Company | undefined {
  if (!row || typeof row !== 'object' || Array.isArray(row)) return
  const fields = new Map(Object.entries(row).map(([key, value]) => [key.toLowerCase().replaceAll('_', ''), value]))
  function field(key: string) {
    const raw = fields.get(key)
    if (typeof raw === 'number' && Number.isSafeInteger(raw)) return String(raw)
    if (typeof raw !== 'string') return
    const value = raw.trim()
    if (value && value.length <= 1500 && !/^(?:n\/?a|null|nil|-)$/i.test(value)) return value
  }
  const name = field('companyname')
  if (!name || field('cin')?.toUpperCase() !== expected) return
  return {
    cin: expected, name,
    status: field('companystatus'),
    roc: field('companyroccode'),
    registeredOn: field('companyregistrationdatedate') ?? field('companyregistrationdate'),
    address: field('registeredofficeaddress'),
    authorisedCapital: field('authorizedcapital'),
    paidUpCapital: field('paidupcapital'),
    companyClass: field('companyclass'),
    industry: field('companyindustrialclassification'),
  }
}

// A per-instance quota guard. Keep counters only, never CINs or user details.
let windowStart = 0
let calls = 0

export async function handleCompany(request: Request, key: string | undefined): Promise<Response> {
  if (request.method !== 'POST') return reply({ error: 'method' }, 405)
  const site = request.headers.get('sec-fetch-site')
  if (site && site !== 'same-origin') return reply({ error: 'forbidden' }, 403)
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') return reply({ error: 'json' }, 415)
  if (Number(request.headers.get('content-length')) > 128) return reply({ error: 'size' }, 413)
  const cin = await readCin(request)
  if (!cin) return reply({ error: 'cin' }, 400)
  if (!key?.trim()) return reply({ error: 'not_configured' }, 503)

  const now = Date.now()
  if (now - windowStart >= 60_000) {
    windowStart = now
    calls = 0
  }
  if (calls >= 60) return reply({ error: 'busy' }, 429)
  calls++

  const url = new URL(endpoint)
  url.search = new URLSearchParams({
    'api-key': key.trim(), format: 'json', limit: '1', 'filters[CIN]': cin,
  }).toString()
  try {
    const response = await fetch(url, {
      headers: { Accept: 'application/json' }, redirect: 'error', cache: 'no-store',
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(8000)]),
    })
    if (response.status === 429) return reply({ error: 'busy' }, 429)
    if (!response.ok) return unavailable()
    const data = await response.json()
    if (data?.status !== 'ok' || !Array.isArray(data.records)) return unavailable()
    if (!data.records.length && (data.total === 0 || data.total === '0')) return reply({ error: 'not_found' }, 404)
    // A provider may ignore a misspelled or unsupported filter.
    if (data.records.length !== 1 || Number(data.total) > 1) return unavailable()
    const company = readRecord(data.records[0], cin)
    if (!company) return unavailable()
    const updated = typeof data.updated_date === 'string' ? data.updated_date.match(/^\d{4}-\d{2}-\d{2}/)?.[0] : undefined
    return reply({ company, updated })
  } catch {
    // An exception can contain the upstream URL and credential.
    return unavailable()
  }
}

export default {
  fetch(request: Request) {
    return handleCompany(request, process.env.DATA_GOV_IN_API_KEY)
  },
}
