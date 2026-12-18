import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, expect, test } from 'vitest'
import App from './App'
import { existsSync, readFileSync } from 'node:fs'
import { profile, publishable } from './content'

afterEach(cleanup)

test('renders the hero heading', () => {
  render(<App />)
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('I build web, desktop and game software')
})

test('tree links target existing sections', () => {
  render(<App />)
  const links = within(screen.getByRole('navigation', { name: 'Site contents' })).getAllByRole('link')
  expect(links).toHaveLength(6)
  for (const link of links) {
    expect(document.querySelector(link.getAttribute('href')!)).not.toBeNull()
  }
})

// Words that must never appear on the site live in docs/forbidden-words.txt (not committed).
const forbiddenFile = 'docs/forbidden-words.txt'
const forbidden = existsSync(forbiddenFile) ? readFileSync(forbiddenFile, 'utf8').split(/\r?\n/).filter(Boolean) : []

test.skipIf(forbidden.length === 0)('site copy hides private words', () => {
  render(<App />)
  const html = document.documentElement.outerHTML.toLowerCase()
  for (const word of forbidden) expect(html).not.toContain(word.toLowerCase())
})

test('contact uses content email', () => {
  render(<App />)
  expect(screen.getByRole('link', { name: './email-me' })).toHaveAttribute('href', 'mailto:' + profile.email)
})

test('project images reserve space', () => {
  render(<App />)
  const imgs = document.querySelectorAll('#tauri-desktop-app img')
  expect(imgs).toHaveLength(2)
  for (const img of imgs) {
    expect(img.getAttribute('alt')).toBeTruthy()
    expect(Number(img.getAttribute('width'))).toBeGreaterThan(0)
    expect(Number(img.getAttribute('height'))).toBeGreaterThan(0)
    expect(img).toHaveAttribute('loading', 'lazy')
  }
})

test('hides unfinished items in production', () => {
  const items = [{ title: 'TODO: game' }, { title: 'FleX' }]
  expect(publishable(items, true)).toEqual([{ title: 'FleX' }])
  expect(publishable(items, false)).toEqual(items)
})

test('contact lists freelance profile links', () => {
  render(<App />)
  const contact = document.querySelector('#contact') as HTMLElement
  expect(within(contact).getByRole('link', { name: /fiverr|upwork|contra|freelance/i })).toBeInTheDocument()
})

test.runIf(process.env.CI)('email is filled in before publishing', () => {
  expect(profile.email).not.toMatch(/TODO/)
})

test('decorative CSS text is hidden from screen readers', () => {
  const css = readFileSync('src/styles.css', 'utf8')
  const visible = [...css.matchAll(/content:\s*('[^']+')([^;]*);/g)]
  expect(visible.length).toBeGreaterThan(0)
  for (const [, , rest] of visible) expect(rest.trim()).toBe("/ ''")
})

test('game project has its name and screenshot', () => {
  render(<App />)
  const game = document.querySelector('#unity-game') as HTMLElement
  expect(within(game).getByRole('heading', { level: 3 })).toHaveTextContent('Realm of Wisdom')
  const imgs = game.querySelectorAll('img')
  expect(imgs).toHaveLength(1)
  expect(imgs[0]).toHaveAttribute('loading', 'lazy')
  expect(imgs[0].getAttribute('alt')).toBeTruthy()
})

test('section headings are shown when IntersectionObserver is unavailable', () => {
  render(<App />)
  const headings = screen.getAllByRole('heading', { level: 2 })
  expect(headings).toHaveLength(4)
  for (const h of headings) expect(h).toHaveClass('typed')
})

test('footer closes the terminal session', () => {
  render(<App />)
  expect(screen.getByRole('contentinfo')).toHaveTextContent('$ exit')
})

test('reduced-motion overrides come last in the stylesheet', () => {
  const css = readFileSync('src/styles.css', 'utf8')
  const start = css.indexOf('@media (prefers-reduced-motion: reduce)')
  expect(start).toBeGreaterThan(-1)
  // only one top-level rule (the media block itself) may follow, or later rules win
  expect(css.slice(start).match(/^[^\s}]/gm)).toHaveLength(1)
})

test('hero shows the name as a decorative ASCII banner', () => {
  render(<App />)
  const banner = document.querySelector('.banner')!
  expect(banner).toHaveAttribute('aria-hidden', 'true')
  expect(banner.tagName.toLowerCase()).toBe('svg')
  // solid blocks are drawn as one rect per horizontal run, plus a shadow copy
  expect(banner.querySelectorAll('rect').length).toBeGreaterThan(20)
})

test('status bar shows the vim mode', () => {
  render(<App />)
  const bar = document.querySelector('.statusbar')!
  expect(bar).toHaveAttribute('aria-hidden', 'true')
  expect(bar.textContent).toContain('NORMAL')
})
