import { Wordmark } from './SiteHeader'
import { Icon } from './Icon'

const SITE = 'https://www.filesure.in'

const columns = [
  {
    heading: 'This tool', links: [
      { label: 'Check identifiers', href: '#identifiers' },
      { label: 'What you get', href: '#what-you-get' },
      { label: 'How it works', href: '#how-it-works' },
      { label: 'Questions', href: '#questions' },
      { label: 'Format reference', href: '#formats' },
    ],
  },
  {
    heading: 'Free tools', links: [
      { label: 'Compliance Check', href: SITE + '/tools/compliance-check' },
      { label: 'XBRL Viewer', href: SITE + '/tools/xbrl-viewer' },
    ],
  },
  {
    heading: 'FileSure', links: [
      { label: 'Company search', href: SITE },
      { label: 'Pricing', href: SITE + '/pricing' },
      { label: 'Docs', href: SITE + '/docs' },
    ],
  },
]

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-inner">
      <div className="footer-top">
        <div className="footer-brand">
          <Wordmark />
          <p>CIN &amp; LLPIN Checker</p>
        </div>

        <div className="footer-columns">
          {columns.map(column =>
            <div key={column.heading}>
              <h2>{column.heading}</h2>
              <ul>
                {column.links.map(link =>
                  <li key={link.label}>
                    {link.href.startsWith('#')
                      ? <a href={link.href}>{link.label}</a>
                      : <a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>}
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>
      </div>

      <div className="footer-note">
        <Icon name="info" />
        <p>
          <strong>Independent prototype.</strong> This tool is unaffiliated with FileSure India Private Limited.
          It checks formats in your browser. Use MCA records to confirm registration and current status.
        </p>
      </div>

      <div className="footer-base">
        <p>Free to use · No account required</p>
        <p className="footer-privacy"><Icon name="lock" size={14} /> Local format checks · optional CIN lookup</p>
      </div>
    </div>
  </footer>
}
