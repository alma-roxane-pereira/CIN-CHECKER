import { useLayoutEffect, useRef, useState } from 'react'
import type { Company } from '../api/company'
import { Icon } from './Icon'

const source = 'https://data.gov.in/resource/registrars-companies-roc-wise-company-master-data'

type Lookup = { state: 'ready' | 'loading' } | { state: 'error', message: string, retry: boolean }
  | { state: 'found', company: Company, updated?: string }

function date(value?: string) {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return value
  const day = new Date(value)
  if (!Number.isFinite(day.getTime())) return value
  return day.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
}

function capital(amount?: string) {
  if (!amount || !/^\d+(\.\d{1,2})?$/.test(amount)) return amount
  const [whole, fraction] = amount.split('.')
  return '₹' + BigInt(whole!).toLocaleString('en-IN') + (Number(fraction) ? '.' + fraction : '')
}

function CompanyRecord({ company }: { company: Company }) {
  const fields = [
    ['Reported status', company.status], ['Registrar of Companies', company.roc],
    ['Registration date', date(company.registeredOn)], ['Company class', company.companyClass],
    ['Registered office', company.address], ['Industry', company.industry],
    ['Authorised capital', capital(company.authorisedCapital)], ['Paid-up capital', capital(company.paidUpCapital)],
  ]
  return <>
    <h3>{company.name}</h3>
    <dl>{fields.map(([label, value]) => value &&
      <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
  </>
}

export function CompanyLookup({ cin, onClose }: { cin: string, onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const pending = useRef<AbortController | null>(null)
  const [result, setResult] = useState<Lookup>({ state: 'ready' })

  useLayoutEffect(() => {
    const modal = dialog.current!
    const trigger = document.activeElement
    modal.showModal()
    return () => {
      pending.current?.abort()
      modal.close()
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true })
    }
  }, [])

  async function lookup() {
    if (pending.current) return
    const controller = new AbortController()
    pending.current = controller
    setResult({ state: 'loading' })
    try {
      const response = await fetch('/api/company', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cin }), signal: AbortSignal.any([controller.signal, AbortSignal.timeout(12000)]),
        cache: 'no-store', redirect: 'error', referrerPolicy: 'no-referrer', credentials: 'omit',
      })
      const data = await response.json()
      if (controller.signal.aborted) return
      if (response.ok && data?.company?.cin === cin && data.company.name) {
        setResult({ state: 'found', company: data.company, updated: data.updated })
      } else if (data?.error === 'not_found') {
        setResult({ state: 'error', retry: false, message: 'No exact match in this dataset. Newer or changed records may be missing.' })
      } else if (data?.error === 'not_configured') {
        setResult({ state: 'error', retry: false, message: 'Company lookup is not set up on this site yet.' })
      } else if (response.status === 429) {
        setResult({ state: 'error', retry: true, message: 'Too many lookups. Wait a minute before trying again.' })
      } else {
        throw new Error()
      }
    } catch {
      if (!controller.signal.aborted) setResult({ state: 'error', retry: true,
        message: 'We couldn’t retrieve a matching record. Please try again.' })
    } finally {
      pending.current = null
    }
  }

  return <dialog className="company-dialog" ref={dialog} onCancel={onClose} aria-labelledby="company-title">
    <header>
      <h2 id="company-title">Company details</h2>
      <button type="button" className="clear" onClick={onClose} aria-label="Close company details">
        <Icon name="clear" />
      </button>
    </header>
    <code>{cin}</code>
    {result.state === 'ready' && <p>Look up the registered name, status and RoC. Only this CIN goes to our server and data.gov.in. Your other lines stay in this browser.</p>}
    <div role="status" aria-atomic="true">
      {result.state === 'found' && <CompanyRecord company={result.company} />}
      {result.state === 'loading' && <p>Looking up this CIN on data.gov.in…</p>}
      {result.state === 'error' && <p>{result.message}</p>}
    </div>
    <p className="company-source">
      <a href={source} target="_blank" rel="noopener noreferrer">MCA Company Master Data <Icon name="external" size={13} /></a>
      {result.state === 'found' && result.updated && <span>Dataset updated {date(result.updated)}</span>}
      <span>Records may be older and may not reflect current status.</span>
    </p>
    {(result.state === 'ready' || result.state === 'loading' || (result.state === 'error' && result.retry)) &&
      <div className="actions">
        <button type="button" className="primary" onClick={lookup} disabled={result.state === 'loading'}>
          {result.state === 'loading' ? 'Looking up…' : result.state === 'error' ? 'Try again' : 'Look up company'}
        </button>
      </div>}
  </dialog>
}
