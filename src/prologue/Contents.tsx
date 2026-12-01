import { useEffect, useRef, type MouseEvent } from 'react'
import { Link } from 'react-router'
import { scenes } from './scenes.ts'
import { numeral, pathOf, type Screen } from './screens.ts'

interface Props {
  open: boolean
  /** The screen being shown, marked in the list. */
  current: Screen
  onClose: () => void
}

/**
 * The prologue's table of contents: a full white page, like the contents page at the front of a
 * book, listing "Man acts." and each numbered proposition. A native modal dialog, so focus stays
 * inside it and Escape closes it.
 */
export default function Contents({ open, current, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const el = dialog.current
    if (!el) return
    if (open && !el.open) {
      el.showModal()
      // Start from the reader's place in the list rather than the close button.
      el.querySelector<HTMLElement>('[aria-current="page"]')?.focus()
    } else if (!open && el.open) {
      el.close()
    }
  }, [open])

  // A click on the open page around the list closes it, like a click elsewhere closes the fine print.
  const onClick = (e: MouseEvent) => {
    if (e.target instanceof Element && !e.target.closest('a, button, h2, .contents-entry'))
      onClose()
  }

  const entry = (screen: Screen, label: string, number?: string) => {
    const isCurrent = screen === current
    return (
      <li key={String(screen)} className={`contents-entry${isCurrent ? ' is-current' : ''}`}>
        <span className="contents-number" aria-hidden>
          {number}
        </span>
        <Link
          to={pathOf(screen)}
          aria-current={isCurrent ? 'page' : undefined}
          aria-label={number ? `${number}. ${label}` : undefined}
          onClick={onClose}
        >
          {label}
        </Link>
      </li>
    )
  }

  return (
    <dialog
      ref={dialog}
      className="contents"
      aria-labelledby="contents-title"
      data-interactive
      onClose={onClose}
      onClick={onClick}
    >
      <button type="button" className="contents-close" onClick={onClose}>
        (close)
      </button>
      <nav>
        <h2 id="contents-title">Contents</h2>
        <ol>
          {entry('title', 'Man acts.')}
          {scenes.map((scene, i) => entry(i, scene.statement, numeral(i)))}
        </ol>
      </nav>
    </dialog>
  )
}
