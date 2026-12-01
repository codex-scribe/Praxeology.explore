import { useCallback, useEffect, useState, type MouseEvent } from 'react'
import { useLocation, useNavigate } from 'react-router'
import Contents from './Contents.tsx'
import { scenes, titleFinePrint } from './scenes.ts'
import { nextScreen, numeral, pathOf, previousScreen, screenAt, type Screen } from './screens.ts'
import './prologue.css'

/** How long a screen takes to fade out before the next one appears; matches prologue.css. */
const FADE_MS = 900
/** Idle time before the faint "click to continue" hint appears. */
const HINT_DELAY_MS = 7000

/**
 * The landing experience: a white page on which "Man acts." fades in, followed on each click by
 * the definition of action and then, one screen at a time, the propositions that follow from it.
 *
 * The URL says which screen to show (see screens.ts); this component fades the old screen out
 * and the new one in whenever it changes, whether by a click, the arrow keys, the contents page,
 * or the browser's own Back and Forward buttons.
 */
export default function Prologue() {
  const location = useLocation()
  const navigate = useNavigate()
  const target = screenAt(location.pathname)

  /** The screen on the page, which lags `target` while the old screen fades out. */
  const [shown, setShown] = useState<Screen>(target)
  /** Whether the title screen has gone on to show the definition of action. */
  const [definition, setDefinition] = useState(false)
  const [hint, setHint] = useState(false)
  const [finePrintOpen, setFinePrintOpen] = useState(false)
  const [contentsOpen, setContentsOpen] = useState(false)
  // The Contents link waits for "Man acts." to finish arriving when the reader starts there.
  const [startedAtTitle] = useState(target === 'title')

  const fading = target !== shown

  // When the URL moves to another screen, fade the current one out, then swap in the new one,
  // which fades itself in.
  useEffect(() => {
    if (target === shown) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const t = window.setTimeout(
      () => {
        // Stepping back from the first proposition returns to the title as it was left.
        setDefinition(target === 'title' && shown === 0)
        setShown(target)
        setHint(false)
        setFinePrintOpen(false)
      },
      reduced ? 0 : FADE_MS,
    )
    return () => window.clearTimeout(t)
  }, [target, shown])

  const go = useCallback(
    (screen: Screen | undefined) => {
      if (screen !== undefined) navigate(pathOf(screen))
    },
    [navigate],
  )

  const forward = useCallback(() => {
    if (fading) return
    setHint(false)
    setFinePrintOpen(false)
    if (shown === 'title' && !definition) setDefinition(true)
    else go(nextScreen(shown))
  }, [fading, shown, definition, go])

  const back = useCallback(() => {
    if (fading) return
    setHint(false)
    setFinePrintOpen(false)
    if (shown === 'title' && definition) setDefinition(false)
    else go(previousScreen(shown))
  }, [fading, shown, definition, go])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // The contents page is a modal dialog and handles its own keys, Escape included.
      if (contentsOpen || e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key === 'Escape') {
        setFinePrintOpen(false)
        return
      }
      if (e.key === 'c' || e.key === 'C') {
        setContentsOpen(true)
        return
      }
      // Leave keys alone when a link or button has focus, so Enter still follows links.
      if (e.target instanceof Element && e.target.closest('a, button, [role="button"]')) return
      if ([' ', 'Enter', 'ArrowRight', 'ArrowDown', 'PageDown'].includes(e.key)) {
        e.preventDefault()
        forward()
      } else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(e.key)) {
        e.preventDefault()
        back()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [forward, back, contentsOpen])

  // If the reader waits a while without clicking, gently suggest it.
  useEffect(() => {
    if (shown === 'end') return
    const t = window.setTimeout(() => setHint(true), HINT_DELAY_MS)
    return () => window.clearTimeout(t)
  }, [shown, definition])

  const onClick = (e: MouseEvent) => {
    // Clicks on links, buttons, and illustrations are theirs, not a request to move on.
    if (e.target instanceof Element && e.target.closest('a, button, [data-interactive]')) return
    // With the fine print open, a click elsewhere just closes it.
    if (finePrintOpen) {
      setFinePrintOpen(false)
      return
    }
    forward()
  }

  const scene = typeof shown === 'number' ? scenes[shown] : undefined
  const Illustration = scene?.illustration
  // The title screen offers its fine print once the definition is showing.
  const finePrint = shown === 'title' ? (definition ? titleFinePrint : undefined) : scene?.finePrint
  const atStart = shown === 'title' && !definition

  return (
    <main className={`prologue${fading ? ' is-fading' : ''}`} onClick={onClick}>
      <p className="sr-only">
        Click, or press the space bar, to continue. Press the left arrow key, or use the Back
        button, to go back. Press C for the contents.
      </p>

      <button
        type="button"
        className={`pro-fade contents-toggle${startedAtTitle ? ' is-late' : ''}`}
        aria-haspopup="dialog"
        onClick={() => setContentsOpen(true)}
      >
        Contents
      </button>

      <Contents open={contentsOpen} current={shown} onClose={() => setContentsOpen(false)} />

      <div
        className={`prologue-screen${shown === 'title' ? ' is-title' : ''}${Illustration ? ' is-wide' : ''}${scene?.wide ? ' is-wider' : ''}`}
        key={String(shown)}
        aria-live="polite"
      >
        {shown === 'title' && (
          <div className="title-screen">
            <h1 className="pro-fade">Man acts.</h1>
            {definition && (
              <p className="pro-fade definition">Action is purposeful, chosen behavior.</p>
            )}
          </div>
        )}

        {scene && typeof shown === 'number' && (
          <section className="scene" aria-label={`Proposition ${shown + 1}`}>
            {/* The numeral marks the reader's place, so it also opens the contents. */}
            <p className="pro-fade scene-number">
              <button
                type="button"
                aria-label={`Proposition ${numeral(shown)}: open the contents`}
                aria-haspopup="dialog"
                onClick={() => setContentsOpen(true)}
              >
                {numeral(shown)}
              </button>
            </p>
            <h2 className="pro-fade">{scene.statement}</h2>
            {Illustration ? (
              <Illustration />
            ) : (
              <p className="pro-fade scene-placeholder">{scene.placeholder}</p>
            )}
          </section>
        )}

        {shown === 'end' && (
          <section className="scene end">
            <h2 className="pro-fade">More to follow.</h2>
            <p className="pro-fade scene-links">
              <button type="button" onClick={() => go('title')}>
                Begin again
              </button>
            </p>
          </section>
        )}
      </div>

      {!atStart && (
        <button type="button" className="prologue-back" aria-label="Back" onClick={back}>
          {/* A plain right-angled chevron, drawn thin. */}
          <svg viewBox="0 0 16 30" aria-hidden>
            <polyline points="15,1 1,15 15,29" />
          </svg>
        </button>
      )}

      {finePrint ? (
        // Screens with fine print offer it at the foot in place of the "click to continue" hint.
        <div
          className={`fine-print${fading ? ' is-fading' : ''}`}
          key={`fine-print-${String(shown)}`}
          data-interactive
        >
          {finePrintOpen && (
            <div className="fine-print-panel" id="fine-print-panel">
              <ul>
                {finePrint.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          )}
          <button
            type="button"
            className="pro-fade fine-print-toggle"
            aria-expanded={finePrintOpen}
            aria-controls="fine-print-panel"
            onClick={() => setFinePrintOpen(!finePrintOpen)}
          >
            {finePrintOpen ? '(close)' : '(fine print)'}
          </button>
        </div>
      ) : (
        <p className={`prologue-hint${hint && !fading ? ' shown' : ''}`} aria-hidden>
          click to continue
        </p>
      )}
    </main>
  )
}
