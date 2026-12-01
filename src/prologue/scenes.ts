import type { ComponentType } from 'react'
import Factors from './illustrations/Factors.tsx'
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
      'A good is always scarce: there is less of it than the uses someone has for it, so using it for one end means not using it for another.',
      'Some things are useful but not scarce. Air is needed for building a fence, but there is so much of it that no one has to economize it. Things like this are not goods but general conditions of action.',
    ],
  },
  {
    id: 'orders-of-goods',
    statement: 'Goods are made with other goods, in stages.',
    illustration: OrdersOfGoods,
    wide: true,
    finePrint: [
      'Capital goods are scarce too. If there were enough boards, hammers, and nails for every use, there would be fences for everyone who wanted one, and fences are scarce.',
      'Each stage also takes a recipe: knowing how to combine the goods to make the next one, whether that is forging a steel bar into a blade or putting ham between slices of bread.',
      'Once someone knows a recipe, it is not scarce. Using it doesn’t use it up, and it never wears out, so it doesn’t need to be economized. Like air, it becomes a general condition of action rather than a good.',
    ],
  },
  {
    id: 'labor-land-time',
    statement: 'Each stage also takes labor, land, and time.',
    illustration: Factors,
    finePrint: [
      'Labor and land are the original factors of production: they are found, not made. Capital goods are the produced factors. Follow any capital good back far enough and you reach a stage where people worked with nothing but what nature provided.',
    ],
  },
]
