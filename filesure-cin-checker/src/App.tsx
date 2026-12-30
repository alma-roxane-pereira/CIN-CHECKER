import { useRef, useState, type ClipboardEvent, type FormEvent } from 'react'
import { processBatch, type Batch } from './domain/processBatch'
import { kolkataYear } from './utils/date'
import { Icon } from './Icon'
import { Results } from './Results'
import { SiteHeader } from './SiteHeader'
import { SiteFooter } from './SiteFooter'
import { PreviewCard, WhatYouGet, HowItWorks, Faq, FormatGuide } from './Content'

const sample = [
  '  l17110mh1973plc019786',
  '',
  'AAA-2020',
  'L17110MH1973PLC019786',
  'U74999LH2021GOI011282',
  'AAA1234',
  'U62011KA2020FLC123456',
  'U46593JK2024PTC016378',
  'U60231TZ1978PTC000801',
  'U62011ZZ2020PTC123456',
  'AAA-0000',
  'AB-10000',
].join('\n')

const examples = [['CIN', 'L17110MH1973PLC019786'], ['LLPIN', 'AAA-1234']] as const

const benefits = [
  ['list', 'Check a whole column', 'Keep line numbers and spot duplicates.'],
  ['shield', 'Keep your data private', 'Checks run entirely in your browser.'],
  ['download', 'Work in your spreadsheet', 'Copy the column or export filtered results.'],
] as const

// Count lines containing something besides ASCII spaces and tabs.
// Unicode whitespace remains significant, just as it does in processBatch.
function countEntries(text: string) {
  return text.match(/[^\r\n \t][^\r\n]*/g)?.length ?? 0
}

export default function App() {
  const [text, setText] = useState('')
  const [batch, setBatch] = useState<Batch | null>(null)
  const [saved, setSaved] = useState<{ text: string, batch: Batch | null } | null>(null)
  const [checkId, setCheckId] = useState(0)
  const [error, setError] = useState('')
  const input = useRef<HTMLTextAreaElement>(null)
  const count = countEntries(text)

  function edit(value: string) {
    setText(value)
    setBatch(null)
    setError('')
  }

  function clear() {
    setSaved(null)
    edit('')
    input.current?.focus()
    input.current?.setSelectionRange(0, 0)
    if (input.current) input.current.scrollTop = 0
    input.current?.scrollIntoView({ block: 'center' })
  }

  function trySample() {
    if (text && text !== sample) setSaved({ text, batch })
    setText(sample)
    check(sample)
  }

  function restore() {
    if (!saved) return
    setText(saved.text)
    setBatch(saved.batch)
    setSaved(null)
    setError('')
    setCheckId(id => id + 1)
    if (!saved.batch) {
      input.current?.focus()
      input.current?.scrollIntoView({ block: 'center' })
    }
  }

  function updateLine(line: number, value: string) {
    const lines = text.split('\n')
    lines[line - 1] = value
    const updated = lines.join('\n')
    const result = processBatch(updated, kolkataYear())
    setText(updated)
    setBatch(result)
    return result
  }

  function appendExample(value: string) {
    const separator = text && !text.endsWith('\n') ? '\n' : ''
    edit(text + separator + value)
    input.current?.focus()
  }

  function pasteBatch(event: ClipboardEvent<HTMLTextAreaElement>) {
    // Chrome can process long multiline insertions one line at a time.
    // Apply large pastes in one edit, preserving the text outside the selection.
    const pasted = event.clipboardData.getData('text/plain')
    if (pasted.length < 4096 || !/[\r\n]/.test(pasted)) return
    event.preventDefault()
    const field = event.currentTarget
    field.setRangeText(pasted, field.selectionStart, field.selectionEnd, 'end')
    // setRangeText does not fire input. Let React track this edit so a later
    // deletion back to the pre-paste value is also recognized as a change.
    field.dispatchEvent(new Event('input', { bubbles: true }))
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    check(text)
  }

  function check(value: string) {
    try {
      const result = processBatch(value, kolkataYear())
      if (result.summary.total > 0) {
        setBatch(result)
        setCheckId(id => id + 1)
        setError('')
        return
      }
      setError('Enter at least one CIN or LLPIN to check.')
    } catch {
      setError("We couldn't process this batch. Please try a smaller batch.")
    }
    setBatch(null)
    input.current?.focus()
  }

  return <>
    <SiteHeader />
    <main>
      <section className="intro" aria-labelledby="title">
        <div className="shell hero">
          <div className="hero-copy">
            <header>
              <span className="eyebrow">
                <span className="dot" aria-hidden="true" />
                Free tool <span aria-hidden="true">·</span> No account required
              </span>
              <h1 id="title">Check a CIN or LLPIN, <span>free.</span></h1>
              <p className="lede">
                Check one Indian company or LLP number, or paste a whole column.
                See what each part means and where to fix a typo.
              </p>
            </header>

            <form onSubmit={submit} autoComplete="off">
              <div className="form-heading">
                <div>
                  <label htmlFor="identifiers">Enter identifiers</label>
                  <p id="hint">One CIN or LLPIN per line</p>
                </div>
                <button type="button" className="sample" onClick={saved ? restore : trySample}>
                  <Icon name={saved ? 'list' : 'sample'} /> {saved ? 'Restore list' : 'Try sample'}
                </button>
              </div>
              {saved && <p className="sample-note">Your original list is safe in this tab. Restore list brings it back. Clear all removes both lists.</p>}
              <textarea id="identifiers" ref={input} value={text} spellCheck={false} onPaste={pasteBatch}
                autoCapitalize="off" autoCorrect="off" autoComplete="off"
                aria-invalid={!!error} aria-describedby={error ? 'hint input-error' : 'hint'}
                placeholder="Paste identifiers here…" onChange={event => edit(event.target.value)} />
              {error && <p id="input-error" role="alert"><Icon name="error" />{error}</p>}
              <div className="actions">
                <output htmlFor="identifiers" aria-live="off">
                  <Icon name="list" /> {count.toLocaleString('en-IN')} {count === 1 ? 'identifier' : 'identifiers'}
                </output>
                <button type="button" className="clear" onClick={clear}>
                  <Icon name="clear" /> {saved ? 'Clear all' : 'Clear'}
                </button>
                <button type="submit" className="primary">Check identifiers <Icon name="arrow" /></button>
              </div>
            </form>

            <div className="examples">
              <span>Examples</span>
              {examples.map(([kind, value]) =>
                <button type="button" key={value} className="example" onClick={() => appendExample(value)}>
                  {kind} <code>{value}</code>
                </button>
              )}
            </div>
            <p className="privacy">
              <Icon name="shield" /> Checked in your browser. No uploads, storage or logging. No MCA registry verification.
            </p>
          </div>

          <PreviewCard />
        </div>

        {!batch && <div className="shell">
          <ul className="stats">
            {benefits.map(([icon, label, detail]) =>
              <li key={label}><Icon name={icon} size={20} /><div><strong>{label}</strong><span>{detail}</span></div></li>
            )}
          </ul>
        </div>}
      </section>

      {batch && <Results key={checkId} batch={batch} onUpdate={updateLine}
        onRestore={saved ? restore : undefined} onStart={clear} sample={text === sample || !!saved} />}

      <WhatYouGet />
      <HowItWorks />
      <Faq />
      <FormatGuide />
    </main>
    <SiteFooter />
  </>
}
