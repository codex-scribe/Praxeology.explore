import { useRef, useState, type MouseEvent, type PointerEvent, type ReactNode } from 'react'
import './scarceTime.css'

// "Time is scarce: to choose one end is to give up others." After Rothbard's Jones (MES ch. 1,
// §2, pp. 5–6), who has an hour and three things he would like to do with it. The reader drags the
// hour onto one of them; it can serve only one, so the others go unfulfilled. Offered a second
// hour, the reader places that too, and the order of the choices ranks the three ends: a scale of
// values. The third still goes unfulfilled.

type EndId = 'game' | 'drive' | 'bridge'

const ENDS: { id: EndId; text: string; doing: string; drawing: ReactNode }[] = [
  {
    id: 'game',
    text: 'Keep watching the ball game.',
    doing: 'watching the ball game',
    drawing: (
      <>
        <line x1={40} y1={9} x2={32} y2={2} />
        <line x1={40} y1={9} x2={48} y2={2} />
        <rect className="paper" x={14} y={9} width={52} height={34} rx={3} />
        <polygon points="40,16 49,26 40,36 31,26" />
        <line x1={30} y1={43} x2={26} y2={49} />
        <line x1={50} y1={43} x2={54} y2={49} />
      </>
    ),
  },
  {
    id: 'drive',
    text: 'Go for a drive.',
    doing: 'going for a drive',
    drawing: (
      <>
        <path className="paper" d="M7 40 V31 L19 28 L29 18 H52 L62 28 L73 31 V40 Z" />
        <polyline points="31,27 36,21 50,21 56,27" />
        <circle className="paper" cx={22} cy={41} r={6} />
        <circle className="paper" cx={58} cy={41} r={6} />
      </>
    ),
  },
  {
    id: 'bridge',
    text: 'Play bridge.',
    doing: 'playing bridge',
    drawing: (
      <>
        {[-33, -11, 11, 33].map((angle) => (
          <rect
            key={angle}
            className="paper"
            x={33}
            y={10}
            width={14}
            height={21}
            rx={1.5}
            transform={`rotate(${angle} 40 46)`}
          />
        ))}
      </>
    ),
  },
]

const ORDINALS = ['first', 'second', 'third']
const MAX_HOURS = 2

/** A small hourglass, drawn in the text's colour. */
function Hourglass() {
  return (
    <svg className="st-hourglass" viewBox="0 0 10 14" aria-hidden>
      <line x1={1} y1={1} x2={9} y2={1} />
      <line x1={1} y1={13} x2={9} y2={13} />
      <path d="M2 1 C2 5 8 9 8 13 M8 1 C8 5 2 9 2 13" />
    </svg>
  )
}

interface Drag {
  hour: number
  x0: number
  y0: number
  dx: number
  dy: number
}

const listOf = (words: string[]) =>
  words.length < 2 ? (words[0] ?? '') : `${words.slice(0, -1).join(', ')} and ${words.at(-1)}`

export default function ScarceTime() {
  // Where each hour is spent, by hour; null while it is still unspent.
  const [hours, setHours] = useState<(EndId | null)[]>([null])
  const [selected, setSelected] = useState<number | null>(null)
  const [drag, setDrag] = useState<Drag | null>(null)
  const [over, setOver] = useState<EndId | null>(null)
  const ends = useRef<Partial<Record<EndId, HTMLDivElement | null>>>({})
  const ignoreClickUntil = useRef(0)

  const allSpent = hours.every((h) => h !== null)
  const ranked = allSpent && hours.length === MAX_HOURS

  const endAt = (x: number, y: number) =>
    ENDS.find(({ id }) => {
      const r = ends.current[id]?.getBoundingClientRect()
      return r && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom
    })?.id ?? null

  // An hour serves one end, and an end needs only one hour: any hour already there goes back.
  const spend = (hour: number, end: EndId | null) => {
    setHours((hs) => hs.map((h, i) => (i === hour ? end : h === end ? null : h)))
    setSelected(null)
  }

  const onPointerDown = (hour: number) => (e: PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    setDrag({ hour, x0: e.clientX, y0: e.clientY, dx: 0, dy: 0 })
  }

  const onPointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (!drag) return
    setDrag({ ...drag, dx: e.clientX - drag.x0, dy: e.clientY - drag.y0 })
    setOver(endAt(e.clientX, e.clientY))
  }

  const onPointerUp = (e: PointerEvent<HTMLButtonElement>) => {
    if (!drag) return
    if (Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > 5) {
      // A real drag, not a tap: an hour dropped away from every end goes back unspent.
      ignoreClickUntil.current = e.timeStamp + 300
      spend(drag.hour, endAt(e.clientX, e.clientY))
    }
    setDrag(null)
    setOver(null)
  }

  const onPointerCancel = () => {
    setDrag(null)
    setOver(null)
  }

  // Tapping an hour (or pressing Enter on it) selects it; tapping an end then spends it there.
  const onHourClick = (hour: number, e: MouseEvent) => {
    if (e.timeStamp < ignoreClickUntil.current) return
    setSelected(selected === hour ? null : hour)
  }

  const hourName = (hour: number) =>
    hours.length === 1 ? 'an hour' : `${ORDINALS[hour] ?? hour + 1} hour`

  const token = (hour: number) => {
    const dragging = drag?.hour === hour
    return (
      <button
        key={hour}
        type="button"
        className={`st-hour${dragging ? ' is-dragging' : ''}${selected === hour ? ' is-selected' : ''}`}
        style={dragging ? { transform: `translate(${drag.dx}px, ${drag.dy}px)` } : undefined}
        aria-pressed={selected === hour}
        onPointerDown={onPointerDown(hour)}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
        onClick={(e) => onHourClick(hour, e)}
      >
        <Hourglass />
        {hourName(hour)}
      </button>
    )
  }

  const unspent = hours.flatMap((h, i) => (h === null ? [i] : []))
  const served = ENDS.filter(({ id }) => hours.includes(id))
  const unfulfilled = ENDS.filter(({ id }) => !hours.includes(id))

  const description = !allSpent
    ? ''
    : hours.length === 1
      ? `The hour goes to ${served[0]?.doing}; ${listOf(unfulfilled.map((e) => e.doing))} go unfulfilled.`
      : `First, ${ENDS.find((e) => e.id === hours[0])?.doing}; second, ${ENDS.find((e) => e.id === hours[1])?.doing}; ${listOf(unfulfilled.map((e) => e.doing))} goes unfulfilled.`

  let foot: ReactNode
  if (hours.length === 1 && !allSpent) foot = 'drag the hour to the one you’d choose'
  else if (hours.length === 1)
    foot = (
      <button type="button" onClick={() => setHours((hs) => [...hs, null])}>
        and with a second hour?
      </button>
    )
  else if (!allSpent) foot = 'and where does the second hour go?'
  else
    foot = (
      <>
        your choices rank the three ends <span aria-hidden>·</span>{' '}
        <button
          type="button"
          onClick={() => {
            setHours([null])
            setSelected(null)
          }}
        >
          start over
        </button>
      </>
    )

  return (
    <div
      className={`scarce-time pro-fade${selected !== null ? ' has-selection' : ''}`}
      data-interactive
      role="group"
      aria-label="Spend an hour on one of three ends"
    >
      <div className="st-pool">{unspent.map(token)}</div>

      <div className="st-ends">
        {ENDS.map(({ id, text, drawing }) => {
          const hour = hours.indexOf(id)
          const isUnfulfilled = allSpent && hour < 0
          const rank = ranked ? (hour < 0 ? MAX_HOURS : hour) : null
          return (
            <div
              key={id}
              className={`st-end${isUnfulfilled ? ' is-unfulfilled' : ''}${over === id ? ' is-over' : ''}`}
              ref={(el) => {
                ends.current[id] = el
              }}
            >
              <button
                type="button"
                className="st-target"
                aria-label={text}
                onClick={() => selected !== null && spend(selected, id)}
              >
                <svg viewBox="0 0 80 50" className="st-art" aria-hidden>
                  {drawing}
                </svg>
                <span className="st-text">{text}</span>
              </button>
              <div className="st-slot">{hour >= 0 && token(hour)}</div>
              <p className="st-note">
                {rank !== null && <span className="st-rank">{ORDINALS[rank]}</span>}
                {isUnfulfilled && <span className="st-unfulfilled">unfulfilled</span>}
              </p>
            </div>
          )
        })}
      </div>

      <p className="st-foot">{foot}</p>
      <p className="sr-only" aria-live="polite">
        {description}
      </p>
    </div>
  )
}
