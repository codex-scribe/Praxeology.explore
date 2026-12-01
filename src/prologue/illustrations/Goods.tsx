import { GoodFigure, type GoodId } from './goodsDrawings.tsx'
import './goods.css'

// "Goods are the means of action." Two everyday ends and the goods each calls for: building a
// fence, and Rothbard's ham sandwich (MES ch. 1, §3, pp. 8–9), here with lettuce too.

const EXAMPLES: { purpose: string; goods: { id: GoodId; name: string }[] }[] = [
  {
    purpose: 'Building a fence',
    goods: [
      { id: 'boards', name: 'boards' },
      { id: 'nails', name: 'nails' },
      { id: 'hammer', name: 'hammer' },
    ],
  },
  {
    purpose: 'Making a ham sandwich',
    goods: [
      { id: 'bread', name: 'bread' },
      { id: 'ham', name: 'ham' },
      { id: 'lettuce', name: 'lettuce' },
      { id: 'knife', name: 'knife' },
    ],
  },
]

export default function Goods() {
  return (
    <div className="goods-examples pro-fade">
      {EXAMPLES.map(({ purpose, goods }) => (
        <figure key={purpose} className="goods-example">
          <figcaption>{purpose}</figcaption>
          <div className="goods-row">
            {goods.map((g) => (
              <GoodFigure key={g.id} {...g} />
            ))}
          </div>
        </figure>
      ))}
    </div>
  )
}
