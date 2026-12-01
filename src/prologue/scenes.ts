import type { ComponentType } from 'react'
import Goods from './illustrations/Goods.tsx'
import OnlyIndividuals from './illustrations/OnlyIndividuals.tsx'
import OrdersOfGoods from './illustrations/OrdersOfGoods.tsx'
import ScarceTime from './illustrations/ScarceTime.tsx'

// The propositions the opening sequence walks through after "Man acts." Each scene is one
// implication of the action axiom, shown with an illustration or, until one is built, a placeholder.

export interface Scene {
  id: string
  /** The proposition, shown large. */
  statement: string
  /** The interactive illustration shown beneath the statement. */
  illustration?: ComponentType
  /** Give the illustration extra width, for one with several columns. */
  wide?: boolean
  /** Shown beneath the statement until the scene's illustration is built. */
  placeholder?: string
  /** Qualifications, opened from a "(fine print)" link at the foot of the screen. */
  finePrint?: string[]
}

/** Fine print for the title screen, offered once the definition of action has appeared. */
export const titleFinePrint = [
  'Not every movement is an action. A boulder rolling down a hill moves, but it has no purpose in view; it is simply pushed along by the forces acting on it.',
  'Nor is everything a person’s body does. A heartbeat, or breathing while asleep, goes on without anyone deciding on it, so it is not action either.',
]

export const scenes: Scene[] = [
  {
    id: 'individuals',
    statement: 'Only individuals act.',
    illustration: OnlyIndividuals,
    finePrint: [
      'People can coordinate their actions, as when friends sit down to a game of poker or millions vote in an election. Even then, what happens is individuals each acting, together: each person chooses to take part and does their own share.',
      'Turns of phrase like a country “fighting back against inflation” or the workers “expressing their consciousness” are not examples of action in this sense. They are metaphors for what particular people do: officials who change a policy, workers who strike or march.',
    ],
  },
  {
    id: 'scarce-time',
    statement: 'Time is scarce: to choose one end is to give up others.',
    illustration: ScarceTime,
    finePrint: [
      'A person can walk while talking with a friend, or drive while listening to the radio. But once an ongoing activity like walking or driving is under way, it carries on by itself, out of habit. It is then no longer an action, any more than a heartbeat or unconscious breathing is.',
    ],
  },
  {
    id: 'goods',
    statement: 'Goods are the means of action.',
    illustration: Goods,
    finePrint: [
      'Nothing is a good by its nature alone. Boards become goods when someone means to use them for an end, such as a fence; a board no one has any use for is just a board.',
      'Not everything useful is a good. Air is needed for building a fence, but there is so much of it that no one has to economize it. It is a general condition of action, not a means.',
    ],
  },
  {
    id: 'orders-of-goods',
    statement: 'Goods are made with other goods, in stages.',
    illustration: OrdersOfGoods,
    wide: true,
    finePrint: [
      'A consumers’ good serves an end directly. Capital goods serve indirectly, by helping to make it. Their orders are counted back from the consumers’ good: those that help make it are of the first order, those that help make them are of the second, and so on.',
      'A good’s order depends on how it is used, not on what it is. A steel bar forged into a knife blade is of the third order here; forged into a fence’s hinge, it would be of a different one.',
      'Each stage also takes someone’s labor, a place to do the work, and time. They are left out here for now.',
    ],
  },
]
