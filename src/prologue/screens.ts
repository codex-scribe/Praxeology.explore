import { scenes } from './scenes.ts'

// The prologue's screens and their addresses. Each screen has its own URL, so the browser's
// Back and Forward buttons move between them, a reload stays put, and a proposition can be linked
// to directly. "Man acts." lives at the root; each scene at its id; the closing screen at /end.

/** The title screen, a scene (by index into `scenes`), or the closing screen. */
export type Screen = 'title' | 'end' | number

/** The closing screen's path segment. Scene ids must not collide with it or with "outline". */
export const END_PATH = 'end'

export function pathOf(screen: Screen): string {
  if (screen === 'title') return '/'
  if (screen === 'end') return `/${END_PATH}`
  return `/${scenes[screen].id}`
}

/** The screen at a path; an unrecognized path falls back to the title. */
export function screenAt(pathname: string): Screen {
  const id = pathname.replace(/^\/+|\/+$/g, '')
  if (id === '') return 'title'
  if (id === END_PATH) return 'end'
  const index = scenes.findIndex((scene) => scene.id === id)
  return index >= 0 ? index : 'title'
}

export function nextScreen(screen: Screen): Screen | undefined {
  if (screen === 'end') return undefined
  const next = screen === 'title' ? 0 : screen + 1
  return next < scenes.length ? next : 'end'
}

export function previousScreen(screen: Screen): Screen | undefined {
  if (screen === 'title') return undefined
  if (screen === 'end') return scenes.length > 0 ? scenes.length - 1 : 'title'
  return screen === 0 ? 'title' : screen - 1
}

const ROMAN: [number, string][] = [
  [1000, 'M'],
  [900, 'CM'],
  [500, 'D'],
  [400, 'CD'],
  [100, 'C'],
  [90, 'XC'],
  [50, 'L'],
  [40, 'XL'],
  [10, 'X'],
  [9, 'IX'],
  [5, 'V'],
  [4, 'IV'],
  [1, 'I'],
]

/** The Roman numeral for a scene's index (0 → "I"). */
export function numeral(index: number): string {
  let n = index + 1
  let out = ''
  for (const [value, letters] of ROMAN) {
    while (n >= value) {
      out += letters
      n -= value
    }
  }
  return out
}
