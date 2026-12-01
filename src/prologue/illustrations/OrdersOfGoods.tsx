import { Fragment, useEffect, useRef, useState, type CSSProperties } from 'react'
import { GoodFigure, type GoodId } from './goodsDrawings.tsx'
import './goods.css'

// The goods of the previous scene turn out to be capital goods of the first order. Following
// Rothbard's ham sandwich (MES ch. 1, §3, pp. 8–10), each is traced back through two more stages to
// the goods that made it. Production runs left to right, from the third order to the consumers'
// good. Land, labor, and time are left out for now; every stage needs them too.

interface Good {
  id: GoodId
  name: string
}

/** One first-order good, with the goods that made it and the goods that made those. */
interface Lane {
  third: Good[]
  second: Good[]
  first: Good
}

type Order = 'third' | 'second' | 'first' | 'consumers'

interface Example {
  id: string
  label: string
  product: Good
  lanes: Lane[]
  /** What each column shows, said when the column is active. */
  notes: Record<Order, string>
}

const EXAMPLES: Example[] = [
  {
    id: 'fence',
    label: 'the fence',
    product: { id: 'fence', name: 'Fence' },
    lanes: [
      {
        third: [
          { id: 'logs', name: 'Logs' },
          { id: 'saw', name: 'Saw' },
        ],
        second: [
          { id: 'roughBoards', name: 'Rough boards' },
          { id: 'plane', name: 'Plane' },
        ],
        first: { id: 'boards', name: 'Boards' },
      },
      {
        third: [
          { id: 'steelRod', name: 'Steel rod' },
          { id: 'rollers', name: 'Rollers' },
        ],
        second: [
          { id: 'wire', name: 'Wire' },
          { id: 'cutters', name: 'Cutters' },
        ],
        first: { id: 'nails', name: 'Nails' },
      },
      {
        third: [
          { id: 'steelBar', name: 'Steel bar' },
          { id: 'anvil', name: 'Anvil' },
        ],
        second: [
          { id: 'hammerhead', name: 'Head' },
          { id: 'hammerHandle', name: 'Handle' },
        ],
        first: { id: 'hammer', name: 'Hammer' },
      },
    ],
    notes: {
      third:
        'Third-order goods help make the second: logs are sawn into rough boards, steel rod is drawn through rollers into wire, and a steel bar is forged on an anvil into a hammerhead.',
      second:
        'Second-order goods help make the first: rough boards are planed smooth, wire is cut into nails, and a head is fitted to a handle to make a hammer.',
      first:
        'The boards, nails, and hammer were all capital goods of the first order: goods that help make the fence itself.',
      consumers:
        'The fence serves the end directly, keeping the dog in the yard. It is a consumers’ good.',
    },
  },
  {
    id: 'sandwich',
    label: 'the ham sandwich',
    product: { id: 'sandwich', name: 'Ham sandwich' },
    lanes: [
      {
        third: [
          { id: 'flour', name: 'Flour' },
          { id: 'bowl', name: 'Bowl' },
        ],
        second: [
          { id: 'dough', name: 'Dough' },
          { id: 'oven', name: 'Oven' },
        ],
        first: { id: 'bread', name: 'Bread' },
      },
      {
        third: [
          { id: 'pig', name: 'Pig' },
          { id: 'cleaver', name: 'Cleaver' },
        ],
        second: [
          { id: 'porkLeg', name: 'Fresh ham' },
          { id: 'smokehouse', name: 'Smokehouse' },
        ],
        first: { id: 'ham', name: 'Ham' },
      },
      {
        third: [
          { id: 'seeds', name: 'Seeds' },
          { id: 'hoe', name: 'Hoe' },
        ],
        second: [
          { id: 'gardenLettuce', name: 'In the garden' },
          { id: 'basket', name: 'Basket' },
        ],
        first: { id: 'lettuce', name: 'Lettuce' },
      },
      {
        third: [
          { id: 'steelBar', name: 'Steel bar' },
          { id: 'anvil', name: 'Anvil' },
        ],
        second: [
          { id: 'blade', name: 'Blade' },
          { id: 'knifeHandle', name: 'Handle' },
        ],
        first: { id: 'knife', name: 'Knife' },
      },
    ],
    notes: {
      third:
        'Third-order goods help make the second: flour is mixed into dough in a bowl, a pig is butchered with a cleaver, seeds and a hoe raise lettuce, and a steel bar is forged on an anvil into a blade.',
      second:
        'Second-order goods help make the first: dough is baked in an oven, a fresh ham is cured in a smokehouse, lettuce is carried in from the garden in a basket, and a blade is fitted to a handle.',
      first:
        'The bread, ham, lettuce, and knife were all capital goods of the first order: goods that help make the sandwich itself.',
      consumers:
        'The sandwich serves the end directly: someone is about to eat it. It is a consumers’ good.',
    },
  },
]

const COLUMNS: { order: Order; title: string }[] = [
  { order: 'third', title: 'Third order' },
  { order: 'second', title: 'Second order' },
  { order: 'first', title: 'First order' },
  { order: 'consumers', title: 'Consumers’ good' },
]

const goodsIn = (example: Example, order: Order): Good[] =>
  order === 'consumers' ? [example.product] : example.lanes.flatMap((lane) => lane[order])

export default function OrdersOfGoods() {
  const [exampleId, setExampleId] = useState('sandwich')
  const [active, setActive] = useState<Order>('first')
  const scroller = useRef<HTMLDivElement>(null)
  const example = EXAMPLES.find((e) => e.id === exampleId) ?? EXAMPLES[0]

  // On a narrow screen the columns scroll sideways; start at the consumers' good.
  useEffect(() => {
    const el = scroller.current
    if (el) el.scrollLeft = el.scrollWidth
  }, [exampleId])

  return (
    <div
      className="orders pro-fade"
      data-interactive
      style={{ '--lanes': example.lanes.length } as CSSProperties}
    >
      <p className="orders-choice">
        the orders of goods for{' '}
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
        <div className="orders-columns">
          {COLUMNS.map(({ order, title }, i) => (
            <Fragment key={order}>
              {i > 0 && (
                <svg className="orders-arrow" viewBox="0 0 24 12" aria-hidden>
                  <path d="M1 6 H22 M17 1.5 L22 6 L17 10.5" />
                </svg>
              )}
              <button
                type="button"
                className={`orders-column${active === order ? ' is-active' : ''}`}
                aria-pressed={active === order}
                aria-label={`${title}: ${goodsIn(example, order)
                  .map((g) => g.name.toLowerCase())
                  .join(', ')}`}
                onClick={() => setActive(order)}
              >
                <span className="orders-title">{title}</span>
                {order === 'consumers' ? (
                  <span className="orders-cell is-product">
                    <GoodFigure {...example.product} />
                  </span>
                ) : (
                  example.lanes.map((lane) => (
                    <span key={lane.first.id} className="orders-cell">
                      {[lane[order]].flat().map((g) => (
                        <GoodFigure key={g.id} {...g} />
                      ))}
                    </span>
                  ))
                )}
              </button>
            </Fragment>
          ))}
        </div>
      </div>

      <p className="orders-note" aria-live="polite">
        {example.notes[active]}
      </p>
    </div>
  )
}
