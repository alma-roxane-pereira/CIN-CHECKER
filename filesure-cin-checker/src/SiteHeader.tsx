import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icon'

const SITE = 'https://www.filesure.in'

// Real destinations on the live site. The checker itself is this prototype,
// so it is marked as current rather than linked away.
const tools = [
  { name: 'Compliance Check', href: SITE + '/tools/compliance-check',
    note: 'Every mandatory MCA filing a company owes, year by year. Free.', icon: 'shield' as const },
  { name: 'XBRL Viewer', href: SITE + '/tools/xbrl-viewer',
    note: 'Open an MCA AOC-4 XBRL file as readable financial statements. Free.', icon: 'doc' as const },
]

export function Wordmark() {
  return <span className="wordmark">
    <svg aria-hidden="true" width="30" height="32" viewBox="0 0 30 32" fill="currentColor">
      <rect x="1" y="1" width="8" height="12" rx="1.4" />
      <rect x="12" y="1" width="17" height="7" rx="1.4" />
      <path d="M1 17a1 1 0 0 1 1-1h7v12l-8 3z" />
      <path d="M12 12a1 1 0 0 1 1-1h12v7h-6v7l-7 2.5z" />
    </svg>
    <span className="wordmark-text">FILESURE</span>
  </span>
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const wrap = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const away = (event: Event) => {
      if (!wrap.current?.contains(event.target as Node)) setOpen(false)
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        wrap.current?.querySelector('button')?.focus()
      }
    }
    document.addEventListener('focusin', away)
    document.addEventListener('mousedown', away)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('focusin', away)
      document.removeEventListener('mousedown', away)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  return <header className="site-header">
    <div className="header-inner">
      <a className="brand" href={SITE}><Wordmark /></a>

      <nav className="site-nav" aria-label="FileSure">
        <div className="menu-wrap" ref={wrap}>
          <button type="button" className="nav-link current" aria-expanded={open}
            onClick={() => setOpen(value => !value)}>
            Free Tools <Icon name="chevron" size={16} />
          </button>
          {open && <div className="menu">
            <span className="menu-current">
              <span className="menu-icon"><Icon name="scan" size={16} /></span>
              <span>
                <strong>CIN &amp; LLPIN Checker <em>Prototype</em></strong>
                <small>Decode and check identifier formats in a batch. You are here.</small>
              </span>
            </span>
            {tools.map(tool =>
              <a key={tool.name} href={tool.href} target="_blank" rel="noopener noreferrer"
                onClick={() => setOpen(false)}>
                <span className="menu-icon"><Icon name={tool.icon} size={16} /></span>
                <span>
                  <strong>{tool.name} <Icon name="external" size={12} /></strong>
                  <small>{tool.note}</small>
                </span>
              </a>
            )}
          </div>}
        </div>
        <a className="nav-link hide-sm guide-link" href="#what-you-get">What you get</a>
        <a className="nav-link hide-sm" href="#how-it-works">How it works</a>
        <a className="nav-link hide-sm" href="#questions">FAQs</a>
        <a className="nav-link hide-sm" href={SITE + '/pricing'} target="_blank" rel="noopener noreferrer">Pricing</a>
      </nav>

      <a className="header-cta" href={SITE} target="_blank" rel="noopener noreferrer">
        Open FileSure <Icon name="external" size={15} />
      </a>
    </div>
  </header>
}
