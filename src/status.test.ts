import { expect, test } from 'vitest'
import { statusFor } from './status'

const sections = [
  { file: 'projects/', top: 900 },
  { file: 'experience.md', top: 3000 },
  { file: 'services.md', top: 3600 },
  { file: 'contact.md', top: 4100 },
]

test('hero is shown as the home folder', () => {
  expect(statusFor(0, 800, 5000, sections)).toEqual({ file: '', index: 0, total: 4, percent: 0 })
})

test('section becomes current once it reaches 40% of the viewport', () => {
  // experience top 3000 <= 2700 + 800 * 0.4 = 3020
  expect(statusFor(2700, 800, 5000, sections)).toMatchObject({ file: 'experience.md', index: 2 })
  expect(statusFor(2600, 800, 5000, sections)).toMatchObject({ file: 'projects/', index: 1 })
})

test('percent reaches 100 at the bottom and is clamped', () => {
  expect(statusFor(4200, 800, 5000, sections).percent).toBe(100)
  expect(statusFor(9999, 800, 5000, sections).percent).toBe(100)
  expect(statusFor(-50, 800, 5000, sections).percent).toBe(0)
})

test('a page shorter than the viewport counts as fully read', () => {
  expect(statusFor(0, 800, 600, sections).percent).toBe(100)
})
