import type { ReactNode } from 'react'

// Simple line drawings of goods, each in a 48 × 40 box. Shapes with the class "paper" are filled
// with the page colour so they can sit in front of other lines.

export type GoodId =
  // The ham sandwich and what goes into it.
  | 'sandwich'
  | 'bread'
  | 'ham'
  | 'lettuce'
  | 'knife'
  | 'dough'
  | 'oven'
  | 'porkLeg'
  | 'smokehouse'
  | 'gardenLettuce'
  | 'crate'
  | 'bricks'
  | 'lathe'
  | 'flour'
  | 'bowl'
  | 'yeast'
  | 'salt'
  | 'pig'
  | 'cleaver'
  | 'seeds'
  | 'hoe'
  | 'blade'
  | 'knifeHandle'
  | 'steelBar'
  | 'anvil'
  // The fence and what goes into it.
  | 'fence'
  | 'boards'
  | 'nails'
  | 'hammer'
  | 'roughBoards'
  | 'plane'
  | 'logs'
  | 'saw'
  | 'wire'
  | 'cutters'
  | 'steelRod'
  | 'rollers'
  | 'hammerhead'
  | 'hammerHandle'

const ham = 'M10 26 C10 15 25 10 33 16 C40 21 38 32 26 33 C16 34 10 31 10 26 Z'

const lettuceHead = (cx: number, cy: number, r: number) => (
  <>
    <circle className="paper" cx={cx} cy={cy} r={r} />
    <path
      d={`M${cx} ${cy + r} C${cx - r / 2} ${cy + r / 3} ${cx - r / 2} ${cy - r / 3} ${cx} ${cy - r}`}
    />
    <path
      d={`M${cx} ${cy + r} C${cx + r / 2} ${cy + r / 3} ${cx + r / 2} ${cy - r / 3} ${cx} ${cy - r}`}
    />
    <path
      d={`M${cx - r * 0.55} ${cy + r * 0.8} C${cx - r * 0.95} ${cy + r * 0.2} ${cx - r * 0.9} ${cy - r * 0.4} ${cx - r * 0.6} ${cy - r * 0.75}`}
    />
  </>
)

const knifeBlade = (x: number) => (
  <path
    className="paper"
    d={`M${x} 19.5 H${x + 21} C${x + 23} 19.5 ${x + 23} 21.5 ${x + 21} 22.5 C${x + 15} 25 ${x + 8} 26 ${x} 26 Z`}
  />
)

const steelBar = (
  <>
    <path className="paper" d="M6 21 L12 15 H42 L36 21 Z" />
    <path className="paper" d="M36 21 L42 15 V24 L36 30 Z" />
    <rect className="paper" x={6} y={21} width={30} height={9} />
  </>
)

const anvil = (
  <path
    className="paper"
    d="M6 13 H34 C39 13 43 12 46 11 C44 16 40 19 34 19 H31 V25 C31 27 34 28 37 29 V33 H11 V29 C14 28 17 27 17 25 V19 H12 C8 19 6 17 6 13 Z"
  />
)

const planks = (
  <>
    <path className="paper" d="M4 28 H40 L44 25 V30 L40 33 H4 Z" />
    <line x1={40} y1={28} x2={40} y2={33} />
    <path className="paper" d="M7 21 H41 L45 18 V23 L41 26 H7 Z" />
    <line x1={41} y1={21} x2={41} y2={26} />
    <path className="paper" d="M10 14 H42 L46 11 V16 L42 19 H10 Z" />
    <line x1={42} y1={14} x2={42} y2={19} />
  </>
)

const hammerhead = (
  <>
    <path className="paper" d="M12 8 H34 V15 H12 C9 15 7 13.5 4 16 C4 11 8 8 12 8 Z" />
    <rect x={20} y={8} width={6} height={7} />
  </>
)

const DRAWINGS: Record<GoodId, ReactNode> = {
  sandwich: (
    <>
      <rect className="paper" x={6} y={28} width={36} height={5} rx={2} />
      <rect className="paper" x={6} y={24} width={36} height={4} rx={1.5} />
      <path d="M5 22 q3 3 6.3 0 t6.3 0 t6.3 0 t6.3 0 t6.3 0 t6.3 0" />
      <path className="paper" d="M6 20 C6 9 42 9 42 20 Z" />
    </>
  ),
  bread: (
    <>
      <path className="paper" d="M7 32 V22 C7 12 41 12 41 22 V32 Z" />
      <path d="M15 18 l3 4 M22.5 16 l3 4 M30 18 l3 4" />
    </>
  ),
  ham: (
    <>
      <line x1={33} y1={16} x2={40} y2={9} />
      <circle className="paper" cx={41.5} cy={7.5} r={2.2} />
      <path className="paper" d={ham} />
      <path d="M15 19 L29 32 M21 14 L36 27 M13 27 L24 17 M19 32 L31 20" />
    </>
  ),
  lettuce: lettuceHead(24, 22, 12),
  knife: (
    <>
      <rect className="paper" x={6} y={19.5} width={14} height={6} rx={2.5} />
      <circle cx={10} cy={22.5} r={0.6} />
      <circle cx={15} cy={22.5} r={0.6} />
      {knifeBlade(20)}
    </>
  ),
  dough: (
    <>
      <line x1={4} y1={32} x2={44} y2={32} />
      <path className="paper" d="M8 32 C7 21 16 17 24 17 C32 17 41 21 40 32 Z" />
      <path d="M17 23 C20 21 25 21 28 23" />
    </>
  ),
  oven: (
    <>
      <rect className="paper" x={8} y={6} width={32} height={28} rx={2} />
      <line x1={8} y1={13} x2={40} y2={13} />
      <rect x={13} y={17} width={22} height={12} rx={1} />
      <circle cx={15} cy={9.5} r={1.4} />
      <circle cx={21} cy={9.5} r={1.4} />
      <line x1={10} y1={34} x2={10} y2={36} />
      <line x1={38} y1={34} x2={38} y2={36} />
    </>
  ),
  porkLeg: (
    <>
      <line x1={33} y1={16} x2={40} y2={9} />
      <circle className="paper" cx={41.5} cy={7.5} r={2.2} />
      <path className="paper" d={ham} />
    </>
  ),
  smokehouse: (
    <>
      <path d="M33 5 C30 3 35 1 32 -2 M37 4 C35 2 39 0 36 -3" />
      <path className="paper" d="M31 13 V6 H35 V16 Z" />
      <path className="paper" d="M10 34 V18 L24 8 L38 18 V34 Z" />
      <rect x={20} y={24} width={8} height={10} />
    </>
  ),
  gardenLettuce: (
    <>
      <line x1={3} y1={33} x2={45} y2={33} />
      <path d="M8 33 C7 29 9 27 11 26 M11 33 C12 30 14 29 15 29" />
      <path d="M37 33 C37 30 39 28 41 28 M40 33 C40 31 42 30 44 30" />
      {lettuceHead(24, 24, 9)}
    </>
  ),
  crate: (
    <>
      <rect className="paper" x={6} y={13} width={36} height={21} />
      <path d="M6 20 H42 M6 27 H42 M11 13 V34 M37 13 V34" />
    </>
  ),
  bricks: (
    <>
      {[
        [6, 28],
        [24, 28],
        [15, 21],
        [33, 21],
        [24, 14],
      ].map(([x, y]) => (
        <rect key={`${x}-${y}`} className="paper" x={x - 3} y={y} width={18} height={7} />
      ))}
    </>
  ),
  lathe: (
    <>
      <path d="M8 34 V30 M40 34 V30" />
      <rect className="paper" x={4} y={26} width={40} height={4} />
      <rect className="paper" x={6} y={11} width={9} height={15} rx={1} />
      <rect className="paper" x={35} y={15} width={7} height={11} rx={1} />
      <path className="paper" d="M15 16 H35 V21 H15 Z" />
      <path d="M21 16 V21 M27 16 V21" />
    </>
  ),
  flour: (
    <>
      <path
        className="paper"
        d="M15 35 C9 35 9 30 10 24 C11 18 14 14 17 12 H31 C34 14 37 18 38 24 C39 30 39 35 33 35 Z"
      />
      <path d="M17 12 C20 10 28 10 31 12 M18 11 C17 7 20 4 24 7 C28 4 31 7 30 11" />
    </>
  ),
  bowl: (
    <>
      <line x1={30} y1={21} x2={41} y2={4} />
      <ellipse className="paper" cx={42} cy={3} rx={2} ry={3} transform="rotate(33 42 3)" />
      <path className="paper" d="M5 19 H43 C43 29 35 34 24 34 C13 34 5 29 5 19 Z" />
      <line x1={18} y1={36} x2={30} y2={36} />
    </>
  ),
  yeast: (
    <>
      <rect className="paper" x={16} y={6} width={16} height={5} rx={1} />
      <path className="paper" d="M15 11 H33 V31 C33 33 32 34 30 34 H18 C16 34 15 33 15 31 Z" />
      <circle cx={20} cy={27} r={1.6} />
      <circle cx={26} cy={29} r={1.2} />
      <circle cx={28} cy={22} r={1.8} />
      <circle cx={21} cy={19} r={1.1} />
    </>
  ),
  salt: (
    <>
      <path className="paper" d="M17 14 C17 7 31 7 31 14 Z" />
      <path className="paper" d="M16 14 H32 L30 34 H18 Z" />
      <circle cx={21.5} cy={10.5} r={0.5} />
      <circle cx={24} cy={9} r={0.5} />
      <circle cx={26.5} cy={10.5} r={0.5} />
      <circle cx={36} cy={33} r={0.5} />
      <circle cx={38.5} cy={31} r={0.5} />
      <circle cx={39} cy={34} r={0.5} />
    </>
  ),
  pig: (
    <>
      <path d="M9 19 C5 18 5 14 8 14 C10 14 10 17 8 18" />
      <path d="M14 29 V35 M19 30 V35 M28 30 V35 M33 29 V35" />
      <ellipse className="paper" cx={23} cy={22} rx={14} ry={9} />
      <rect className="paper" x={36} y={19} width={5} height={6} rx={2} />
      <path d="M30 15 L33 10 L35 15" />
      <circle cx={33} cy={18} r={0.6} />
    </>
  ),
  cleaver: (
    <>
      <rect className="paper" x={30} y={15} width={13} height={5} rx={2} />
      <path className="paper" d="M7 10 H31 V27 H11 C8.5 27 7 25.5 7 23 Z" />
      <circle cx={12} cy={14} r={1.6} />
    </>
  ),
  seeds: (
    <>
      <rect className="paper" x={11} y={5} width={20} height={28} rx={1} />
      <path d="M21 27 V18 M21 22 C17 20 16 17 17 16 C19 16 21 18 21 22 M21 20 C25 18 26 15 25 14 C23 14 21 16 21 20" />
      <ellipse cx={37} cy={33} rx={1.6} ry={1} />
      <ellipse cx={41} cy={30} rx={1.6} ry={1} />
      <ellipse cx={42} cy={35} rx={1.6} ry={1} />
    </>
  ),
  hoe: (
    <>
      <line x1={14} y1={32} x2={42} y2={4} />
      <path d="M14 32 C12 29.5 10 29.5 8.5 30.5" />
      <path className="paper" d="M3 29 L11 37 L13.5 34.5 L5.5 26.5 Z" />
    </>
  ),
  blade: (
    <>
      <rect className="paper" x={6} y={21} width={10} height={3} />
      {knifeBlade(16)}
    </>
  ),
  knifeHandle: (
    <>
      <rect className="paper" x={10} y={18} width={28} height={8} rx={3.5} />
      <line x1={10} y1={22} x2={38} y2={22} />
      <circle cx={16} cy={22} r={0.8} />
      <circle cx={24} cy={22} r={0.8} />
      <circle cx={32} cy={22} r={0.8} />
    </>
  ),
  steelBar,
  anvil,

  fence: (
    <>
      <line x1={2} y1={34} x2={46} y2={34} />
      <line x1={3} y1={16} x2={45} y2={16} />
      <line x1={3} y1={27} x2={45} y2={27} />
      {[4, 13, 22, 31, 40].map((x) => (
        <path key={x} className="paper" d={`M${x} 34 V12 L${x + 2.5} 8 L${x + 5} 12 V34 Z`} />
      ))}
      {[4, 13, 22, 31, 40].map((x) => (
        <g key={x}>
          <circle cx={x + 2.5} cy={16} r={0.5} />
          <circle cx={x + 2.5} cy={27} r={0.5} />
        </g>
      ))}
    </>
  ),
  boards: planks,
  nails: (
    <>
      <path d="M12 8 H22 M17 8 V30 L17 34" />
      <polyline points="15.5,30 17,34 18.5,30" />
      <g transform="rotate(25 31 21)">
        <path d="M26 8 H36 M31 8 V30" />
        <polyline points="29.5,30 31,34 32.5,30" />
      </g>
    </>
  ),
  hammer: (
    <>
      <rect className="paper" x={20} y={13} width={6} height={24} rx={2} />
      {hammerhead}
    </>
  ),
  roughBoards: (
    <>
      <path className="paper" d="M4 33 V27 q4 -1.5 8 0 t8 0 t8 0 t8 0 t8 0 V33 Z" />
      <path className="paper" d="M7 23 V17 q4 -1.5 8 0 t8 0 t8 0 t8 0 t6 0 V23 Z" />
      <path d="M10 30 H22 M26 31 H38 M13 20 H24 M29 21 H38" />
    </>
  ),
  plane: (
    <>
      <path d="M29 22 C29 13 38 13 38 22" />
      <path className="paper" d="M5 31 H43 L41 22 H8 Z" />
      <circle className="paper" cx={14} cy={18.5} r={3.5} />
      <path className="paper" d="M21 22 L19 13 H24 L26 22 Z" />
    </>
  ),
  logs: (
    <>
      {(
        [
          [15, 28],
          [33, 28],
          [24, 14],
        ] as const
      ).map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <circle className="paper" cx={cx} cy={cy} r={8} />
          <circle cx={cx} cy={cy} r={4.5} />
          <circle cx={cx} cy={cy} r={1.2} />
        </g>
      ))}
    </>
  ),
  saw: (
    <>
      <path className="paper" d="M3 30 V26 L33 17 V30 Z" />
      <polyline points="3,30 5,32.5 7,30 9,32.5 11,30 13,32.5 15,30 17,32.5 19,30 21,32.5 23,30 25,32.5 27,30 29,32.5 31,30" />
      <path className="paper" d="M32 14 H40 C45 14 45 33 40 33 H32 Z" />
      <ellipse cx={38.5} cy={23.5} rx={2} ry={4.5} />
    </>
  ),
  wire: (
    <>
      <path d="M38 30 C42 32 44 35 46 34" />
      {[12, 17, 22, 27].map((cy) => (
        <ellipse key={cy} cx={24} cy={cy} rx={15} ry={5} />
      ))}
    </>
  ),
  cutters: (
    <>
      <path d="M12 36 L22.5 19 L21 5" />
      <path d="M36 36 L25.5 19 L27 5" />
      <circle className="paper" cx={24} cy={19} r={2.2} />
    </>
  ),
  steelRod: (
    <>
      {[30, 25, 20].map((y) => (
        <g key={y}>
          <line x1={5} y1={y} x2={43} y2={y - 14} />
          <circle className="paper" cx={5} cy={y} r={1.5} />
        </g>
      ))}
    </>
  ),
  rollers: (
    <>
      <line x1={1} y1={20} x2={47} y2={20} />
      <circle className="paper" cx={24} cy={10.5} r={9} />
      <circle className="paper" cx={24} cy={29.5} r={9} />
      <circle cx={24} cy={10.5} r={1.5} />
      <circle cx={24} cy={29.5} r={1.5} />
    </>
  ),
  hammerhead: <g transform="translate(0 10)">{hammerhead}</g>,
  hammerHandle: (
    <>
      <rect className="paper" x={8} y={17} width={34} height={7} rx={3} />
      <path d="M14 20 C20 19 26 21.5 34 20" />
    </>
  ),
}

/** A good's drawing alone, for placing inside a larger SVG. */
export function GoodDrawing({ id }: { id: GoodId }) {
  return <>{DRAWINGS[id]}</>
}

/** One good: its drawing, with its name beneath in small capitals. */
export function GoodFigure({ id, name }: { id: GoodId; name: string }) {
  return (
    <span className="good">
      <svg className="good-art" viewBox="0 0 48 40" aria-hidden>
        {DRAWINGS[id]}
      </svg>
      <span className="good-name">{name}</span>
    </span>
  )
}
