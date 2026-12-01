import {
  Fragment,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react'
import { GoodDrawing, type GoodId } from './goodsDrawings.tsx'
import './goods.css'

// The goods of the previous scene turn out to be capital goods of the first order. Following
// Rothbard's ham sandwich (MES ch. 1, §3, pp. 8–10), each is traced back through two more stages,
// with an arrow from every good to the good it helps make. Every good takes at least two others to
// make. Some goods serve at more than one place (boards go into a plane and a hammer's handle), and
// the same kind of good can turn up at different orders. The third-order goods have arrows coming
// in from nowhere: they were made from goods further back still. Labor, land, and time are left
// out here; the next scene shows that every stage takes them too.

interface Good {
  id: GoodId
  name: string
  /** The goods in the next column this one helps make. */
  into?: GoodId[]
}

type Order = 'third' | 'second' | 'first' | 'consumers'

interface Example {
  id: string
  label: string
  /** The goods of each order, from the third order to the consumers' good. */
  columns: Record<Order, Good[]>
  /** What each column shows, said when the column is active. */
  notes: Record<Order, string>
}

const EXAMPLES: Example[] = [
  {
    id: 'fence',
    label: 'a fence',
    columns: {
      third: [
        { id: 'logs', name: 'Logs', into: ['roughBoards'] },
        { id: 'saw', name: 'Saw', into: ['roughBoards'] },
        { id: 'boards', name: 'Boards', into: ['plane', 'hammerHandle'] },
        { id: 'lathe', name: 'Lathe', into: ['hammerHandle'] },
        { id: 'steelBar', name: 'Steel bar', into: ['plane', 'hammerhead', 'cutters'] },
        { id: 'anvil', name: 'Anvil', into: ['hammerhead', 'cutters'] },
        { id: 'rollers', name: 'Rollers', into: ['wire'] },
        { id: 'steelRod', name: 'Steel rod', into: ['wire'] },
      ],
      second: [
        { id: 'roughBoards', name: 'Rough boards', into: ['boards'] },
        { id: 'plane', name: 'Plane', into: ['boards'] },
        { id: 'hammerHandle', name: 'Handle', into: ['hammer'] },
        { id: 'hammerhead', name: 'Head', into: ['hammer'] },
        { id: 'cutters', name: 'Cutters', into: ['nails'] },
        { id: 'wire', name: 'Wire', into: ['nails'] },
      ],
      first: [
        { id: 'boards', name: 'Boards', into: ['fence'] },
        { id: 'hammer', name: 'Hammer', into: ['fence'] },
        { id: 'nails', name: 'Nails', into: ['fence'] },
      ],
      consumers: [{ id: 'fence', name: 'Fence' }],
    },
    notes: {
      third:
        'Third-order goods help make the second. Some serve more than one: boards go into both the plane and the hammer’s handle, and steel bar into the plane, the hammerhead, and the cutters. Each was made from goods further back still.',
      second:
        'Second-order goods help make the first: rough boards are planed smooth, a head is fitted to a handle to make a hammer, and wire is cut into nails.',
      first:
        'The boards, hammer, and nails were all capital goods of the first order: goods that help make the fence itself.',
      consumers:
        'The fence serves the end directly, keeping the dog in the yard. It is a consumers’ good.',
    },
  },
  {
    id: 'sandwich',
    label: 'a ham sandwich',
    columns: {
      third: [
        { id: 'flour', name: 'Flour', into: ['dough'] },
        { id: 'yeast', name: 'Yeast', into: ['dough'] },
        { id: 'salt', name: 'Salt', into: ['dough'] },
        { id: 'bowl', name: 'Bowl', into: ['dough'] },
        { id: 'steelBar', name: 'Steel bar', into: ['oven', 'blade'] },
        { id: 'bricks', name: 'Bricks', into: ['oven'] },
        { id: 'pig', name: 'Pig', into: ['porkLeg'] },
        { id: 'cleaver', name: 'Cleaver', into: ['porkLeg'] },
        { id: 'boards', name: 'Boards', into: ['smokehouse', 'crate', 'knifeHandle'] },
        { id: 'nails', name: 'Nails', into: ['smokehouse', 'crate'] },
        { id: 'seeds', name: 'Seeds', into: ['gardenLettuce'] },
        { id: 'hoe', name: 'Hoe', into: ['gardenLettuce'] },
        { id: 'lathe', name: 'Lathe', into: ['knifeHandle'] },
        { id: 'anvil', name: 'Anvil', into: ['blade'] },
      ],
      second: [
        { id: 'dough', name: 'Dough', into: ['bread'] },
        { id: 'oven', name: 'Oven', into: ['bread'] },
        { id: 'porkLeg', name: 'Fresh ham', into: ['ham'] },
        { id: 'smokehouse', name: 'Smokehouse', into: ['ham'] },
        { id: 'crate', name: 'Crate', into: ['lettuce'] },
        { id: 'gardenLettuce', name: 'Garden lettuce', into: ['lettuce'] },
        { id: 'knifeHandle', name: 'Handle', into: ['knife'] },
        { id: 'blade', name: 'Blade', into: ['knife'] },
      ],
      first: [
        { id: 'bread', name: 'Bread', into: ['sandwich'] },
        { id: 'ham', name: 'Ham', into: ['sandwich'] },
        { id: 'lettuce', name: 'Lettuce', into: ['sandwich'] },
        { id: 'knife', name: 'Knife', into: ['sandwich'] },
      ],
      consumers: [{ id: 'sandwich', name: 'Ham sandwich' }],
    },
    notes: {
      third:
        'Third-order goods help make the second: flour, yeast, and salt are mixed into dough in a bowl, and so on. Some serve more than one: boards and nails go into both the smokehouse and the crate, and steel bar into both the oven and the blade. Each was made from goods further back still.',
      second:
        'Second-order goods help make the first: dough is baked in an oven, a fresh ham is cured in a smokehouse, lettuce comes in from the garden in a crate, and a blade is fitted to a handle.',
      first:
        'The bread, ham, lettuce, and knife were all capital goods of the first order: goods that help make the sandwich itself.',
      consumers:
        'The sandwich serves the end directly: someone is about to eat it. It is a consumers’ good.',
    },
  },
]

const ORDERS: { order: Order; title: string }[] = [
  { order: 'third', title: 'Third order' },
  { order: 'second', title: 'Second order' },
  { order: 'first', title: 'First order' },
  { order: 'consumers', title: 'Consumers’ good' },
]

// The layout, in SVG units.
const STUB = 40 // room at the left for the arrows coming in from further back
const COL = 140 // from one column's drawings to the end of its longest name
const GAP = 58 // from there to the next column's drawings
const ART_W = 34
const PRODUCT_W = 58
const ROW = 31 // the closest two goods in a column may sit
const SPREAD = 44 // the widest spacing for a short column
const TOP = 36 // below the column titles
const ROWS = Math.max(
  ...EXAMPLES.flatMap((e) => ORDERS.map(({ order }) => e.columns[order].length)),
)
const HEIGHT = TOP + ROWS * ROW + 6
const WIDTH = STUB + 3 * (COL + GAP) + 160

const colX = (i: number) => STUB + i * (COL + GAP)
const artW = (order: Order) => (order === 'consumers' ? PRODUCT_W : ART_W)
const labelX = (i: number, order: Order) => colX(i) + artW(order) + 6

/**
 * Where each good sits, top to bottom. The third order is spaced evenly; each later good sits
 * level with the goods that make it, as near as the spacing allows.
 */
function layOut(example: Example): Record<Order, number[]> {
  const mid = TOP + (ROWS * ROW) / 2
  const out = {} as Record<Order, number[]>
  ORDERS.forEach(({ order }, i) => {
    const goods = example.columns[order]
    if (i === 0) {
      const step = Math.min(SPREAD, (ROWS * ROW) / goods.length)
      out[order] = goods.map((_, j) => mid + (j - (goods.length - 1) / 2) * step)
      return
    }
    const prev = ORDERS[i - 1].order
    const wanted = goods.map((g) => {
      const ys = example.columns[prev].flatMap((p, k) =>
        p.into?.includes(g.id) ? [out[prev][k]] : [],
      )
      return ys.length ? ys.reduce((a, b) => a + b) / ys.length : mid
    })
    // Keep the column's order and spacing, then shift it back toward where its goods want to be.
    const ys: number[] = []
    wanted.forEach((w, j) => ys.push(j === 0 ? w : Math.max(w, ys[j - 1] + ROW)))
    const shift = wanted.reduce((a, w, j) => a + w - ys[j], 0) / ys.length
    out[order] = ys.map((y) => y + shift)
  })
  return out
}

/** An arrow from one good to another, leaving and arriving level. */
function arrowPath(x1: number, y1: number, x2: number, y2: number) {
  const mx = (x1 + x2) / 2
  return `M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2} M${x2 - 5} ${y2 - 3} L${x2} ${y2} L${x2 - 5} ${y2 + 3}`
}

const nodeKey = (order: Order, id: GoodId) => `${order}:${id}`

/** Room left above the goods for the column titles. */
const BAND = 24

interface Crop {
  /** How far the goods are moved up, in SVG units. */
  shift: number
  /** The diagram's height on screen, in CSS pixels. */
  height: number
}

/**
 * On a phone only two columns fit across, and a column's goods may sit well down a canvas sized
 * for the tallest column of all. So the goods are moved up and the diagram cut off below them, to
 * fit just the columns at least half in view between x0 and x1 (in SVG units).
 */
function cropFor(example: Example, x0: number, x1: number, scale: number): Crop {
  const ys = layOut(example)
  const overlaps = ORDERS.map((_, i) => Math.min(x1, colX(i) + COL) - Math.max(x0, colX(i)))
  const best = Math.max(...overlaps)
  const shown = ORDERS.filter((_, i) => overlaps[i] >= COL / 2 || overlaps[i] === best)
  let top = Infinity
  let bottom = -Infinity
  for (const { order } of shown) {
    const half = (artW(order) * 40) / 48 / 2
    for (const y of ys[order]) {
      top = Math.min(top, y - half)
      bottom = Math.max(bottom, y + half)
    }
  }
  const shift = Math.max(0, top - (TOP - 4))
  return { shift, height: Math.round(Math.min(HEIGHT, bottom - shift + 10) * scale) }
}

export default function OrdersOfGoods() {
  const [exampleId, setExampleId] = useState('sandwich')
  const [active, setActive] = useState<Order>('first')
  const [hovered, setHovered] = useState<string | null>(null)
  // The column under the pointer or keyboard focus, whose title lights up.
  const [hot, setHot] = useState<Order | null>(null)
  // The column with keyboard focus, whose title is drawn darker still.
  const [focused, setFocused] = useState<Order | null>(null)
  const [crop, setCrop] = useState<Crop | null>(null)
  const svg = useRef<SVGSVGElement>(null)
  // The rendered width of each good's name, so arrows can leave just past it.
  const [widths, setWidths] = useState<Record<string, number>>({})
  const labels = useRef<Record<string, SVGTextElement | null>>({})
  const scroller = useRef<HTMLDivElement>(null)
  const fadeId = useId()
  const example = EXAMPLES.find((e) => e.id === exampleId) ?? EXAMPLES[0]
  const ys = layOut(example)

  useLayoutEffect(() => {
    const measure = () => {
      const next: Record<string, number> = {}
      for (const [key, el] of Object.entries(labels.current)) {
        if (el) next[key] = el.getComputedTextLength()
      }
      setWidths((old) =>
        Object.keys(next).every((k) => old[k] === next[k]) ? old : { ...old, ...next },
      )
    }
    measure()
    let live = true
    void document.fonts?.ready.then(() => live && measure())
    return () => {
      live = false
    }
  }, [exampleId])

  // On a narrow screen the columns scroll sideways; start at the consumers' good.
  useEffect(() => {
    const el = scroller.current
    if (el) el.scrollLeft = el.scrollWidth
  }, [exampleId])

  // On a phone, fit the diagram's height to the columns in view, again whenever it scrolls.
  useEffect(() => {
    const el = scroller.current
    const drawing = svg.current
    if (!el || !drawing) return
    const ex = EXAMPLES.find((e) => e.id === exampleId) ?? EXAMPLES[0]
    const narrow = window.matchMedia('(max-width: 600px)')
    let frame = 0
    const update = () => {
      frame = 0
      if (!narrow.matches) {
        setCrop(null)
        return
      }
      const scale = drawing.clientWidth / WIDTH
      const next = cropFor(
        ex,
        el.scrollLeft / scale,
        (el.scrollLeft + el.clientWidth) / scale,
        scale,
      )
      setCrop((old) => (old && old.shift === next.shift && old.height === next.height ? old : next))
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    el.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [exampleId])

  const choose = (order: Order) => (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      setActive(order)
    }
  }

  const activeIndex = ORDERS.findIndex((o) => o.order === active)

  return (
    <div className="orders pro-fade" data-interactive>
      <p className="orders-choice">
        Capital goods involved in production of
        <br />
        {EXAMPLES.map((e, i) => (
          <Fragment key={e.id}>
            {i > 0 && <span aria-hidden> · </span>}
            <button
              type="button"
              className={e.id === exampleId ? 'is-chosen' : undefined}
              aria-pressed={e.id === exampleId}
              onClick={() => setExampleId(e.id)}
            >
              {e.label}
            </button>
          </Fragment>
        ))}
      </p>

      <div className="orders-scroll" ref={scroller}>
        <svg
          ref={svg}
          className={`orders-diagram${crop ? ' is-cropped' : ''}`}
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          // Cropped, the drawing keeps its scale and is cut off below, rather than shrinking.
          preserveAspectRatio={crop ? 'xMinYMin slice' : undefined}
          style={crop ? { height: crop.height } : undefined}
          role="group"
          aria-label={`The orders of goods behind ${example.label}`}
        >
          <defs>
            <linearGradient id={fadeId} gradientUnits="userSpaceOnUse" x1={2} x2={STUB - 4}>
              <stop offset="0" className="orders-stub-stop" stopOpacity={0} />
              <stop offset="1" className="orders-stub-stop" stopOpacity={1} />
            </linearGradient>
          </defs>

          <g
            className="orders-content"
            style={crop ? { transform: `translateY(${-crop.shift}px)` } : undefined}
          >
            {/* Arrows coming in from goods further back, which aren't shown. */}
            <g className={`orders-stubs${active === 'third' ? ' is-lit' : ''}`}>
              {ys.third.map((y, j) => (
                <path
                  key={j}
                  stroke={`url(#${fadeId})`}
                  d={`M2 ${y} H${STUB - 4} M${STUB - 9} ${y - 3} L${STUB - 4} ${y} L${STUB - 9} ${y + 3}`}
                />
              ))}
            </g>

            {/* Arrows from each good to the goods it helps make. */}
            <g className="orders-arrows">
              {ORDERS.slice(0, -1).flatMap(({ order }, i) => {
                const next = ORDERS[i + 1].order
                return example.columns[order].flatMap((good, j) =>
                  (good.into ?? []).map((target) => {
                    const k = example.columns[next].findIndex((g) => g.id === target)
                    const from = nodeKey(order, good.id)
                    const to = nodeKey(next, target)
                    const lit =
                      hovered === from ||
                      hovered === to ||
                      (active === 'consumers' ? i + 1 === activeIndex : i === activeIndex)
                    const x1 = labelX(i, order) + (widths[from] ?? good.name.length * 7.5) + 6
                    return (
                      <path
                        key={`${from}>${to}`}
                        className={lit ? 'is-lit' : undefined}
                        d={arrowPath(x1, ys[order][j], colX(i + 1) - 5, ys[next][k])}
                      />
                    )
                  }),
                )
              })}
            </g>

            {ORDERS.map(({ order, title }, i) => {
              const isActive = active === order
              const goods = example.columns[order]
              return (
                <g
                  key={order}
                  className={`orders-column${isActive ? ' is-active' : ''}`}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isActive}
                  aria-label={`${title}: ${goods.map((g) => g.name.toLowerCase()).join(', ')}`}
                  onClick={() => setActive(order)}
                  onKeyDown={choose(order)}
                  onPointerEnter={() => setHot(order)}
                  onPointerLeave={() => setHot((h) => (h === order ? null : h))}
                  onFocus={(e) => e.currentTarget.matches(':focus-visible') && setFocused(order)}
                  onBlur={() => setFocused(null)}
                >
                  <rect
                    className="orders-hit"
                    x={colX(i) - 8}
                    y={0}
                    width={COL + 8}
                    height={HEIGHT}
                  />
                  {goods.map((good, j) => {
                    const key = nodeKey(order, good.id)
                    const w = artW(order)
                    const h = (w * 40) / 48
                    const y = ys[order][j]
                    return (
                      <g
                        key={key}
                        className="orders-good"
                        onPointerEnter={() => setHovered(key)}
                        onPointerLeave={() => setHovered((k) => (k === key ? null : k))}
                      >
                        {/* The whole box around the drawing and its name answers to the pointer,
                          not just the drawn lines. */}
                        <rect
                          className="orders-hit"
                          x={colX(i) - 4}
                          y={y - Math.max(h, ROW - 2) / 2}
                          width={w + 12 + (widths[key] ?? good.name.length * 7.5)}
                          height={Math.max(h, ROW - 2)}
                        />
                        <svg
                          className="orders-art"
                          x={colX(i)}
                          y={y - h / 2}
                          width={w}
                          height={h}
                          viewBox="0 0 48 40"
                          overflow="visible"
                        >
                          <g className="orders-art-inner">
                            <GoodDrawing id={good.id} />
                          </g>
                        </svg>
                        <text
                          className="orders-name"
                          x={labelX(i, order)}
                          y={y + 4.5}
                          ref={(el) => {
                            labels.current[key] = el
                          }}
                        >
                          {good.name}
                        </text>
                      </g>
                    )
                  })}
                </g>
              )
            })}
          </g>

          {/* The titles stay put above the goods; a strip of paper keeps goods moved up from
              showing behind them. */}
          <rect className="orders-band" x={0} y={0} width={WIDTH} height={BAND} />
          {ORDERS.map(({ order, title }, i) => (
            <g
              key={order}
              className={`orders-heading${active === order ? ' is-active' : ''}${hot === order ? ' is-hot' : ''}${focused === order ? ' is-focus' : ''}`}
              aria-hidden
              onClick={() => setActive(order)}
              onPointerEnter={() => setHot(order)}
              onPointerLeave={() => setHot((h) => (h === order ? null : h))}
            >
              <rect className="orders-hit" x={colX(i) - 8} y={0} width={COL + 8} height={BAND} />
              <text className="orders-title" x={colX(i)} y={14}>
                {title}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <p className="orders-note" aria-live="polite">
        {example.notes[active]}
      </p>
    </div>
  )
}
