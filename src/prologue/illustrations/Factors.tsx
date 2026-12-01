import { useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { GoodDrawing, type GoodId } from './goodsDrawings.tsx'
import { Person } from './stickFigures.tsx'
import './factors.css'

// "Each stage also takes labor, land, and time." One stage of production, the last one, laid out
// whole, with the factors stacked down the left and an arrow from each converging on the fence: building the fence takes the capital goods of the scenes before, but also the builder's
// labor, the ground to build on, and an afternoon. Labor and land are the original factors; the
// capital goods are the produced ones (MES ch. 1, §3, pp. 9–11). The recipe is shown apart and
// fainter: every stage needs one, but once known it isn't scarce, so it isn't economized (p. 11).

type FactorId = 'capital' | 'labor' | 'land' | 'time' | 'fence' | 'recipe'

/** The builder, hammer raised, in a 48 × 40 box like the goods. */
const labor = (
  <Person
    x={24}
    y={39}
    scale={0.6}
    arms={{
      left: [
        [-7, -29],
        [-4, -21],
      ],
      right: [
        [10, -42],
        [15, -52],
      ],
    }}
  >
    <g transform="rotate(-30 15 -52)">
      <line x1={15} y1={-46} x2={15} y2={-62} />
      <path className="paper" d="M9 -64 H22 V-60 H9 Z" />
    </g>
  </Person>
)

/** A stretch of ground, with a string between two stakes where the fence will go. */
const land = (
  <>
    <path d="M1 33 C10 31.5 18 34 26 32.5 C34 31 40 33.5 47 32" />
    <path d="M4 37.5 H14 M20 36.5 H33 M37 38 H44" className="faint" />
    <path d="M10 33 V19 M38 32 V18" />
    <path d="M10 21 L38 20" className="faint" />
    {[
      [5, 33],
      [22, 33.5],
      [31, 32],
      [43, 32.5],
    ].map(([x, y]) => (
      <path key={x} d={`M${x - 2} ${y} l1 -3 M${x} ${y} v-4 M${x + 2} ${y} l-1 -3`} />
    ))}
  </>
)

const time = (
  <>
    <path d="M14 3 H34 M14 37 H34" />
    <path d="M17 3 C17 13 30 15 30 20 C30 25 17 27 17 37 M31 3 C31 13 18 15 18 20 C18 25 31 27 31 37" />
    <path d="M20 37 C21 32 27 32 28 37" />
    <path d="M24 22 V33" className="faint" />
  </>
)

/** A page of notes, with a sketch of the fence on it. */
const recipe = (
  <>
    <path className="paper" d="M13 2 H30 L37 9 V38 H13 Z" />
    <path d="M30 2 V9 H37" />
    <path d="M17 9 H26 M17 13 H33 M17 17 H31" />
    <path d="M17 31 H33 M17 25 H33 M19 22 V34 M25 22 V34 M31 22 V34" />
  </>
)

interface Placed {
  id: GoodId | 'labor' | 'land' | 'time' | 'recipe'
  /** The drawing's top-left corner and width, in the diagram's units; drawings are 48 × 40. */
  x: number
  y: number
  w: number
}

interface Factor {
  id: FactorId
  label: string
  drawings: Placed[]
  /** Where the label's baseline sits. */
  labelY: number
  /** Where the factor's arrow meets the fence. */
  arrowY: number
  note: string
}

const DRAWINGS: Record<'labor' | 'land' | 'time' | 'recipe', ReactNode> = {
  labor,
  land,
  time,
  recipe,
}

// The layout, in SVG units.
const WIDTH = 430
const HEIGHT = 290
const LABEL_X = 116
const FENCE: Placed = { id: 'fence', x: 352, y: 128, w: 64 }
const FENCE_LEFT = FENCE.x - 6

const INPUTS: Factor[] = [
  {
    id: 'capital',
    label: 'Capital goods',
    drawings: [
      { id: 'boards', x: 20, y: 4, w: 42 },
      { id: 'hammer', x: 62, y: 20, w: 36 },
      { id: 'nails', x: 16, y: 44, w: 36 },
    ],
    labelY: 50,
    arrowY: 138,
    note: 'The boards, hammer, and nails are capital goods: factors that were themselves produced, in the stages further back.',
  },
  {
    id: 'labor',
    label: 'Labor',
    drawings: [{ id: 'labor', x: 33, y: 104, w: 38 }],
    labelY: 125,
    arrowY: 147,
    note: 'Someone has to measure, hold each board in place, and drive the nails. Human effort spent toward an end is labor, and every stage takes some.',
  },
  {
    id: 'land',
    label: 'Land',
    drawings: [{ id: 'land', x: 30, y: 142, w: 44 }],
    labelY: 165,
    arrowY: 156,
    note: 'The fence needs ground to stand on, and the builder needs room to work. Land, in this broad sense, is whatever nature provides rather than people: ground, but also water, timber, and ore.',
  },
  {
    id: 'time',
    label: 'Time',
    drawings: [{ id: 'time', x: 33, y: 186, w: 38 }],
    labelY: 205,
    arrowY: 165,
    note: 'And it takes time: an afternoon, say, before the dog can be let out into the yard. Every stage of production takes some.',
  },
  {
    id: 'recipe',
    label: 'recipe',
    drawings: [{ id: 'recipe', x: 37, y: 238, w: 30 }],
    labelY: 257,
    arrowY: 174,
    note: 'It also takes a recipe: knowing how far apart to set the posts and how to nail on the rails. Once learned, a recipe isn’t used up, so no one has to economize it. Like air, it is a general condition of action, not a scarce factor.',
  },
]

const FENCE_NOTE =
  'Together they make the fence. Take any one away and there is no fence: boards with no one to nail them, a builder with nowhere to build.'

const INTRO = 'The boards, hammer, and nails aren’t enough by themselves.'

/** A curly brace, opening to the right, from y1 to y2 at x. */
function bracePath(x: number, y1: number, y2: number) {
  const m = (y1 + y2) / 2
  return `M${x} ${y1} C${x + 6} ${y1} ${x + 4} ${y1 + 4} ${x + 4} ${y1 + 14} V${m - 9} C${x + 4} ${m - 3} ${x + 6} ${m} ${x + 9} ${m} C${x + 6} ${m} ${x + 4} ${m + 3} ${x + 4} ${m + 9} V${y2 - 14} C${x + 4} ${y2 - 4} ${x + 6} ${y2} ${x} ${y2}`
}

/** An arrow from one point to another, leaving and arriving level. */
function arrowPath(x1: number, y1: number, x2: number, y2: number) {
  const mx = (x1 + x2) / 2
  return `M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2} M${x2 - 5} ${y2 - 3} L${x2} ${y2} L${x2 - 5} ${y2 + 3}`
}

function Drawing({ id, x, y, w }: Placed) {
  return (
    <svg
      className="factors-art"
      x={x}
      y={y}
      width={w}
      height={(w * 40) / 48}
      viewBox="0 0 48 40"
      overflow="visible"
    >
      <g className="factors-art-inner">
        {id in DRAWINGS ? DRAWINGS[id as keyof typeof DRAWINGS] : <GoodDrawing id={id as GoodId} />}
      </g>
    </svg>
  )
}

export default function Factors() {
  const [chosen, setChosen] = useState<FactorId | null>(null)
  const [hovered, setHovered] = useState<FactorId | null>(null)
  // The rendered width of each label, so its arrow can leave just past it.
  const [widths, setWidths] = useState<Partial<Record<FactorId, number>>>({})
  const labels = useRef<Partial<Record<FactorId, SVGTextElement | null>>>({})

  useLayoutEffect(() => {
    const measure = () => {
      const next: Partial<Record<FactorId, number>> = {}
      for (const [id, el] of Object.entries(labels.current)) {
        if (el) next[id as FactorId] = el.getComputedTextLength()
      }
      setWidths(next)
    }
    measure()
    let live = true
    void document.fonts?.ready.then(() => live && measure())
    // Narrow screens set the labels larger, so measure again when the width changes.
    window.addEventListener('resize', measure)
    return () => {
      live = false
      window.removeEventListener('resize', measure)
    }
  }, [])

  const note =
    chosen === 'fence' ? FENCE_NOTE : (INPUTS.find((f) => f.id === chosen)?.note ?? INTRO)
  const toggle = (id: FactorId) => setChosen((c) => (c === id ? null : id))
  const onKey = (id: FactorId) => (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      toggle(id)
    }
  }
  const lit = (id: FactorId) =>
    hovered === id || chosen === id || hovered === 'fence' || chosen === 'fence'

  const groupProps = (id: FactorId, label: string) => ({
    className: `factors-item factors-${id}${chosen === id ? ' is-chosen' : ''}`,
    role: 'button',
    tabIndex: 0,
    'aria-pressed': chosen === id,
    'aria-label': label,
    onClick: () => toggle(id),
    onKeyDown: onKey(id),
    onPointerEnter: () => setHovered(id),
    onPointerLeave: () => setHovered((h) => (h === id ? null : h)),
  })

  return (
    <div className={`factors pro-fade${chosen ? ' has-choice' : ''}`} data-interactive>
      <svg
        className="factors-diagram"
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="group"
        aria-label="The factors that go into building a fence"
      >
        <g className="factors-arrows">
          {INPUTS.map((f) => {
            const x1 = LABEL_X + (widths[f.id] ?? f.label.length * 7.5) + 10
            return (
              <path
                key={f.id}
                className={`factors-arrow-${f.id}${lit(f.id) ? ' is-lit' : ''}`}
                d={arrowPath(x1, f.labelY - 4.5, FENCE_LEFT, f.arrowY)}
              />
            )
          })}
        </g>

        {INPUTS.map((f) => {
          const top = Math.min(...f.drawings.map((d) => d.y))
          const bottom = Math.max(...f.drawings.map((d) => d.y + (d.w * 40) / 48))
          return (
            <g key={f.id} {...groupProps(f.id, f.label)}>
              <rect
                className="factors-hit"
                x={8}
                y={top - 4}
                width={LABEL_X - 8 + (widths[f.id] ?? f.label.length * 7.5) + 6}
                height={bottom - top + 8}
              />
              {f.drawings.map((d) => (
                <Drawing key={d.id} {...d} />
              ))}
              {f.id === 'capital' && <path className="factors-brace" d={bracePath(100, 4, 88)} />}
              <text
                className="factors-label"
                x={LABEL_X}
                y={f.labelY}
                ref={(el) => {
                  labels.current[f.id] = el
                }}
              >
                {f.label}
              </text>
            </g>
          )
        })}

        <g {...groupProps('fence', 'Fence')}>
          <rect
            className="factors-hit"
            x={FENCE.x - 6}
            y={FENCE.y - 6}
            width={FENCE.w + 12}
            height={(FENCE.w * 40) / 48 + 34}
          />
          <Drawing {...FENCE} />
          <text
            className="factors-label"
            x={FENCE.x + FENCE.w / 2}
            y={FENCE.y + (FENCE.w * 40) / 48 + 20}
            textAnchor="middle"
          >
            Fence
          </text>
        </g>
      </svg>

      <p className="factors-note" aria-live="polite">
        {note}
      </p>
    </div>
  )
}
