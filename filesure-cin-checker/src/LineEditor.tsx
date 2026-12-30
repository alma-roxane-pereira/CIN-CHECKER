import { useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import type { BatchRow } from './domain/processBatch'
import { Issues } from './ResultsList'

type Props = { row: BatchRow, onSave: (value: string) => void, onCancel: () => void }

export function LineEditor({ row, onSave, onCancel }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLTextAreaElement>(null)
  const [error, setError] = useState('')

  useLayoutEffect(() => {
    const modal = dialog.current!
    const trigger = document.activeElement
    modal.showModal()
    input.current?.focus()
    return () => {
      modal.close()
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true })
    }
  }, [])

  function submit(event: FormEvent) {
    event.preventDefault()
    const value = input.current!.value
    if (/[\r\n]/.test(value) || !/[^ \t]/.test(value)) {
      setError('Enter one identifier. Use the main input to add or remove lines.')
      input.current?.focus()
      return
    }
    try {
      onSave(value)
    } catch {
      setError('Could not recheck this batch. Your list is unchanged.')
    }
  }

  return <dialog className="line-editor" ref={dialog} aria-labelledby="edit-title" onCancel={onCancel}>
    <form onSubmit={submit} autoComplete="off">
      <h2 id="edit-title">Edit line {row.lineNumber}</h2>
      {row.issues.length > 0 && <Issues row={row} />}
      <label htmlFor="edit-value">Identifier on line {row.lineNumber}</label>
      <textarea id="edit-value" ref={input} defaultValue={row.original} spellCheck={false}
        autoCapitalize="off" autoCorrect="off" aria-invalid={!!error}
        aria-describedby={error ? 'edit-error' : undefined}
        onChange={() => setError('')}
        onKeyDown={event => {
          if (event.key === 'Enter' && !event.nativeEvent.isComposing) submit(event)
        }} />
      {error && <p role="alert" id="edit-error">{error}</p>}
      <div className="actions">
        <button type="button" className="clear" onClick={onCancel}>Cancel</button>
        <button className="primary" type="submit">Save and recheck</button>
      </div>
    </form>
  </dialog>
}
