import { useEffect, useRef, useState, type FormEvent } from 'react'
import { processBatch, type Batch } from './domain/processBatch'
import { kolkataYear } from './utils/date'
import { Icon } from './Icon'
import { IdentifierInput } from './IdentifierInput'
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

const benefits = [
  ['list', 'Check a whole column', 'Keep line numbers and spot duplicates.'],
  ['shield', 'Check formats privately', 'Only an optional lookup sends a CIN.'],
  ['download', 'Work in your spreadsheet', 'Copy the column or export filtered results.'],
] as const

function Skyline() {
  const artwork = useRef<HTMLObjectElement>(null)

  const [paused, setPaused] = useState(false)
  const toggleLabel = paused ? 'Resume skyline animation' : 'Pause skyline animation'

  function syncPlayback() {
    artwork.current?.contentDocument?.documentElement.classList.toggle('paused', paused)
  }

  useEffect(syncPlayback, [paused])

  function replay() {
    setPaused(false)
    // Rewind the embedded SVG in place so replay never reloads the asset.
    for (const animation of artwork.current?.contentDocument?.getAnimations() ?? []) {
      animation.currentTime = 0
    }
  }

  return <div className="skyline">
    <object ref={artwork} data="/skyline.svg" type="image/svg+xml" aria-hidden="true" tabIndex={-1} onLoad={syncPlayback} />
    <button type="button" className="skyline-toggle" title={toggleLabel} aria-label={toggleLabel}
      onClick={() => setPaused(value => !value)}>
      <Icon name={paused ? 'play' : 'pause'} size={14} />
    </button>
    <button type="button" className="skyline-replay" aria-label="Replay skyline animation" title="Replay skyline animation" onClick={replay}>
      <Icon name="replay" />
    </button>
  </div>
}

export default function App() {
  const [text, setText] = useState('')
  const [batch, setBatch] = useState<Batch | null>(null)
  const [saved, setSaved] = useState<{ text: string, batch: Batch | null } | null>(null)
  const [checkId, setCheckId] = useState(0)
  const [error, setError] = useState('')
  const input = useRef<HTMLTextAreaElement>(null)
  const hasDraft = !!saved?.text
  const hasResults = !!batch

  // Reveal each section once. Content stays readable without the observer.
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.2) continue
        entry.target.classList.add('in-view')
        observer.unobserve(entry.target)
      }
    }, { rootMargin: '0px 0px -24px 0px', threshold: 0.2 })
    document.querySelectorAll('.code-strip, .stats, .band h2, #field-guide li, .steps, .steps li, .site-footer')
      .forEach(el => { if (!el.classList.contains('in-view')) observer.observe(el) })
    return () => observer.disconnect()
  }, [checkId, hasResults])

  function focusInput() {
    input.current?.focus({ preventScroll: true })
    input.current?.scrollIntoView({ block: 'center' })
  }

  function edit(value: string) {
    setText(value)
    setBatch(null)
    setError('')
  }

  function clear() {
    setSaved(null)
    edit('')
    focusInput()
    input.current?.setSelectionRange(0, 0)
    input.current?.scrollTo(0, 0)
  }

  function trySample() {
    setSaved({ text, batch })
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
    if (!saved.batch) focusInput()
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
    focusInput()
    requestAnimationFrame(() => {
      const field = input.current!
      field.setSelectionRange(field.value.length, field.value.length)
      field.scrollTop = field.scrollHeight
      field.scrollLeft = 0
    })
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
      <section className={batch ? 'intro checked' : 'intro'} aria-labelledby="title">
        <div className="shell">
          <header className="hero-heading">
            <p className="tool-label"><span aria-hidden="true" />Free tool · No sign-in required</p>
            <h1 id="title">
              <span>CIN</span>{' '}<span>&amp;</span>{' '}<span>LLPIN</span>{' '}
              <span className="accent">Checker<svg viewBox="0 0 206 15" aria-hidden="true" preserveAspectRatio="none">
                <path pathLength="1" d="M3 12Q91 -3 203 7Q132 6 86 13" />
              </svg></span>
            </h1>
            <p className="lede">Check Indian company and LLP numbers<span>, decode each field and spot errors</span>.</p>
            <Skyline />
          </header>
          <div className="workspace">
            <form className="checker" onSubmit={submit} autoComplete="off">
              <div className="form-heading">
                <label htmlFor="identifiers">{saved ? 'Sample list' : 'Enter identifiers'}</label>
                <button type="button" className="sample" onClick={saved ? restore : trySample}>
                  <Icon name={saved ? 'list' : 'sample'} size={16} />
                  {saved ? hasDraft ? 'Restore list' : 'Exit sample' : 'Try sample'}
                </button>
              </div>
              <p id="hint">One CIN or LLPIN per line.<span> You can paste a spreadsheet column.</span></p>
              {hasDraft && <p className="sample-note">Restore list brings back your original input. Clear all removes both lists.</p>}
              <IdentifierInput input={input} text={text} error={error} saved={hasDraft} edit={edit} clear={clear} />
              <button type="submit" className="primary">Check identifiers <Icon name="arrow" /></button>
              <p className="privacy">
                <Icon name="shield" size={17} /> <span>Format checks run in your browser. <span>Company lookup is optional.</span></span>
              </p>
            </form>
            <PreviewCard key={checkId} onAdd={appendExample} />
          </div>
        </div>

        {!batch && <div className="shell">
          <ul className="stats">
            {benefits.map(([icon, label, detail]) =>
              <li key={label}><span className="feature-icon"><Icon name={icon} size={22} /></span><div><strong>{label}</strong><span>{detail}</span></div></li>
            )}
          </ul>
        </div>}
      </section>

      {batch && <Results key={checkId} batch={batch} onUpdate={updateLine}
        onRestore={hasDraft ? restore : undefined} onStart={clear} onReturn={focusInput} sample={!!saved} />}

      <WhatYouGet />
      <HowItWorks />
      <Faq />
      <FormatGuide />
    </main>
    <SiteFooter />
  </>
}
