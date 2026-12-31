import { useLayoutEffect, useRef, type ClipboardEvent, type RefObject } from 'react'
import { Icon } from './Icon'

type Props = {
  input: RefObject<HTMLTextAreaElement | null>
  text: string
  error: string
  saved: boolean
  edit: (value: string) => void
  clear: () => void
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

export function IdentifierInput({ input, text, error, saved, edit, clear }: Props) {
  const gutter = useRef<HTMLDivElement>(null)
  // Count nonblank entries, but keep every source line in the margin.
  const lines = 1 + (text.match(/\n/g)?.length ?? 0)
  const count = text.match(/[^ \t\n][^\n]*/g)?.length ?? 0

  useLayoutEffect(() => {
    const field = input.current!
    const labels = gutter.current!
    // Render only the visible numbers, even for a 10,000-row spreadsheet.
    function sync() {
      const height = parseFloat(getComputedStyle(field).lineHeight)
      const offset = Math.max(0, field.scrollTop)
      const start = Math.floor(offset / height)
      const size = Math.min(lines - start, Math.ceil(field.clientHeight / height) + 1)
      labels.textContent = Array.from({ length: size }, (_, i) => start + i + 1).join('\n')
      labels.style.transform = 'translateY(-' + (offset % height) + 'px)'
    }
    const observer = new ResizeObserver(sync)
    observer.observe(field)
    field.addEventListener('scroll', sync)
    sync()
    return () => {
      observer.disconnect()
      field.removeEventListener('scroll', sync)
    }
  }, [input, lines])

  return <>
    <div className={'editor' + (error ? ' invalid' : '')}>
      <div className="editor-body">
        <div className="gutter" aria-hidden="true" style={{ minWidth: Math.max(2, String(lines).length) + 'ch' }}>
          <div ref={gutter} />
        </div>
        <textarea id="identifiers" ref={input} value={text} spellCheck={false} onPaste={pasteBatch}
          autoCapitalize="off" autoCorrect="off" autoComplete="off" wrap="off"
          aria-invalid={!!error} aria-describedby={error ? 'hint input-error' : 'hint'}
          placeholder="Paste or type here…" onChange={event => edit(event.target.value)} />
      </div>
      <div className="editor-footer">
        <output htmlFor="identifiers" aria-live="off">
          {count.toLocaleString('en-IN')} {count === 1 ? 'identifier' : 'identifiers'}
        </output>
        <button type="button" className="clear" onClick={clear}>
          <Icon name="trash" size={15} /> {saved ? 'Clear all' : 'Clear'}
        </button>
      </div>
    </div>
    {error && <p id="input-error" role="alert"><Icon name="error" />{error}</p>}
  </>
}
