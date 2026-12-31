import { afterEach, describe, expect, it, vi } from 'vitest'
import { handleCompany } from '../api/company'

const cin = 'L17110MH1973PLC019786'
const key = 'test-key-not-a-real-credential'
function request(body: unknown = { cin }, site = 'same-origin') {
  return new Request('https://example.test/api/company', {
    method: 'POST', headers: { 'content-type': 'application/json', 'sec-fetch-site': site },
    body: JSON.stringify(body),
  })
}

const record = {
  CIN: cin, CompanyName: 'Example Company', CompanyStatus: 'Active', CompanyROCcode: 'RoC Test',
  AuthorizedCapital: '200000.00', PaidupCapital: 0, CompanyRegistrationdate_date: '1973-01-02',
  Registered_Office_Address: 'Example Street', CompanyClass: 'Public', CompanyIndustrialClassification: 'Retail',
  Email: 'private@example.test',
}

function upstream(body: unknown, status = 200) {
  const fetch = vi.fn().mockResolvedValue(Response.json(body, {status}))
  vi.stubGlobal('fetch', fetch)
  return fetch
}
afterEach(() => vi.unstubAllGlobals())

describe('company master data', () => {
  it('sends a single exact CIN to the fixed HTTPS resource and returns only display fields', async () => {
    const fetch = upstream({status:'ok', total:1, records:[record], message:key, updated_date:'2026-10-13T12:00:00Z'})
    const result = await handleCompany(request(), key)
    expect(fetch).toHaveBeenCalledTimes(1)
    const [url, options] = fetch.mock.calls[0]!
    expect(url.origin).toBe('https://api.data.gov.in')
    expect(url.pathname).toBe('/resource/4dbe5667-7b6b-41d7-82af-211562424d9a')
    expect(Object.fromEntries(url.searchParams)).toEqual({
      'api-key':key, 'filters[CIN]':cin, limit:'1', format:'json',
    })
    expect(options.redirect).toBe('error')
    expect(result.headers.get('cache-control')).toContain('no-store')
    expect(await result.json()).toEqual({
      company:{
        cin, name:'Example Company', status:'Active', roc:'RoC Test', registeredOn:'1973-01-02',
        address:'Example Street', authorisedCapital:'200000.00', paidUpCapital:'0',
        companyClass:'Public', industry:'Retail',
      }, updated:'2026-10-13',
    })
  })

  it('rejects malformed, cross-site, oversize, non-CIN and unconfigured lookups before fetch', async () => {
    const fetch = upstream({})
    expect((await handleCompany(new Request('https://example.test/'),key)).status).toBe(405)
    expect((await handleCompany(request({cin},'cross-site'),key)).status).toBe(403)
    expect((await handleCompany(request(), undefined)).status).toBe(503)
    for (const value of [{cin:'AAA-1234'}, {cin:'X'.repeat(1000)}, {cin, list:[cin]}, [cin], null, {cin:cin+'\n'}]) {
      expect((await handleCompany(request(value),key)).status).toBe(400)
    }
    expect(fetch).not.toHaveBeenCalled()
  })

  it('distinguishes an empty result from outages and wrong records', async () => {
    upstream({status:'ok',total:0,records:[]})
    expect((await handleCompany(request(), key)).status).toBe(404)
    for (const body of [
      {status:'error',message:key}, null, {status:'ok',records:[]},
      {status:'ok',total:5,records:[record]}, {status:'ok',records:[{...record,CIN:'U17110MH1973PLC019786'}]},
      {status:'ok',records:[{CIN:cin}]},
    ]) {
      upstream(body)
      const response = await handleCompany(request(),key)
      expect(response.status).toBe(502)
      expect(await response.json()).toEqual({error:'unavailable'})
    }
  })

  it('handles limits and network errors without reflecting provider error text or keys', async () => {
    upstream({message:key},429)
    expect((await handleCompany(request(),key)).status).toBe(429)
    vi.stubGlobal('fetch',vi.fn().mockRejectedValue(new Error(key)))
    const response = await handleCompany(request(),key)
    expect(response.status).toBe(502)
    expect(await response.text()).not.toContain(key)
  })
})
