import { describe, expect, it } from 'vitest'
import { nextTheme, resolveTheme } from '../utils/theme.js'

describe('resolveTheme', () => {
  it('uses the saved choice over the system theme', () => {
    expect(resolveTheme('light', true)).toBe('light')
    expect(resolveTheme('dark', false)).toBe('dark')
  })

  it('follows the system theme when nothing was chosen', () => {
    expect(resolveTheme(undefined, true)).toBe('dark')
    expect(resolveTheme(null, false)).toBe('light')
  })

  it('treats an unknown saved value as no choice', () => {
    expect(resolveTheme('blue', true)).toBe('dark')
    expect(resolveTheme('', false)).toBe('light')
  })
})

describe('nextTheme', () => {
  it('switches away from the system theme when nothing was chosen', () => {
    expect(nextTheme(undefined, true)).toBe('light')
    expect(nextTheme(undefined, false)).toBe('dark')
  })

  it('switches away from the saved choice', () => {
    expect(nextTheme('light', true)).toBe('dark')
    expect(nextTheme('dark', false)).toBe('light')
  })
})
