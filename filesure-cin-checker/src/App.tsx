import { useRef, useState, type ClipboardEvent, type FormEvent } from 'react'
import { processBatch } from './domain/processBatch'
import { kolkataYear } from './utils/date'
import { Icon } from './Icon'
import { Results } from './Results'

const sample = [
  'L17110MH1973PLC019786',
  'U74999LH2021GOI011282',
  'AAA-1234',
  'U62011ZZ2020PTC123456',
  'AAA-0000',
  'AB-10000',
].join('\n')

// Count lines containing something besides ASCII spaces and tabs.
// Unicode whitespace remains significant, just as it does in processBatch.
function countEntries(text: string) {
  return text.match(/[^\r\n \t][^\r\n]*/g)?.length ?? 0
}

export default function App() {
  const [text, setText] = useState('')
  const [batch, setBatch] = useState<ReturnType<typeof processBatch> | null>(null)
  const [error, setError] = useState('')
  const input = useRef<HTMLTextAreaElement>(null)
  const count = countEntries(text)

  function edit(value: string) {
    setText(value)
    setBatch(null)
    setError('')
  }

  function replaceInput(value: string) {
    edit(value)
    input.current?.focus()
    input.current?.setSelectionRange(0, 0)
    if (input.current) input.current.scrollTop = 0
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
    try {
      const result = processBatch(text, kolkataYear())
      if (result.summary.total > 0) {
        setBatch(result)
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

  return <main>
    <section className="intro" aria-labelledby="title">
      <header>
        <span className="eyebrow">Free tool <span aria-hidden="true">·</span> No account required</span>
        <h1 id="title">CIN &amp; LLPIN <span>Checker</span></h1>
        <p>Check formats, decode company details and spot errors in a single batch.</p>
      </header>

      <form onSubmit={submit} autoComplete="off">
        <div className="form-heading">
          <div>
            <label htmlFor="identifiers">Enter identifiers</label>
            <p id="hint">One CIN or LLPIN per line</p>
          </div>
          <button type="button" className="sample" onClick={() => replaceInput(sample)}>
            <Icon name="sample" /> Try sample
          </button>
        </div>
        <textarea id="identifiers" ref={input} value={text} spellCheck={false} onPaste={pasteBatch}
          autoCapitalize="off" autoCorrect="off" autoComplete="off"
          aria-invalid={!!error} aria-describedby={error ? 'hint input-error' : 'hint'}
          placeholder="Paste identifiers here…" onChange={event => edit(event.target.value)} />
        {error && <p id="input-error" role="alert"><Icon name="error" />{error}</p>}
        <div className="actions">
          <output htmlFor="identifiers" aria-live="off">
            <Icon name="list" /> {count.toLocaleString('en-IN')} {count === 1 ? 'identifier' : 'identifiers'}
          </output>
          <button type="button" className="clear" onClick={() => replaceInput('')}>
            <Icon name="clear" /> Clear
          </button>
          <button type="submit" className="primary">Check identifiers <Icon name="arrow" /></button>
        </div>
      </form>

      <div className="examples">Examples <code>L17110MH1973PLC019786</code><code>AAA-1234</code></div>
      <p className="privacy"><Icon name="shield" /> Processed locally in your browser. No uploads.</p>
    </section>
    {batch && <Results batch={batch} />}
  </main>
}
