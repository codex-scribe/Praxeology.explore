import { describe, expect, it } from 'vitest'
import { scenes } from './scenes.ts'
import { END_PATH, nextScreen, numeral, pathOf, previousScreen, screenAt } from './screens.ts'

describe('screen paths', () => {
  it('round-trips every screen through its path', () => {
    const all = ['title', ...scenes.map((_, i) => i), 'end'] as const
    for (const screen of all) expect(screenAt(pathOf(screen))).toBe(screen)
  })

  it('falls back to the title for unknown paths', () => {
    expect(screenAt('/no-such-scene')).toBe('title')
  })

  it('keeps scene ids clear of the reserved paths', () => {
    for (const scene of scenes) expect([END_PATH, 'outline']).not.toContain(scene.id)
    expect(new Set(scenes.map((s) => s.id)).size).toBe(scenes.length)
  })
})

describe('screen order', () => {
  it('walks from the title through every scene to the end and back', () => {
    const forward = []
    for (let s: ReturnType<typeof nextScreen> = 'title'; s !== undefined; s = nextScreen(s))
      forward.push(s)
    expect(forward).toEqual(['title', ...scenes.map((_, i) => i), 'end'])

    const backward = []
    for (let s: ReturnType<typeof previousScreen> = 'end'; s !== undefined; s = previousScreen(s))
      backward.push(s)
    expect(backward).toEqual([...forward].reverse())
  })
})

describe('numeral', () => {
  it('numbers scenes from I', () => {
    expect([0, 3, 8, 13, 39, 48].map(numeral)).toEqual(['I', 'IV', 'IX', 'XIV', 'XL', 'XLIX'])
  })
})
