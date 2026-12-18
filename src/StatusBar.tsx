import { useEffect, useState } from 'react'
import { statusFor, type Status } from './status'

/** Decorative vim-style status line that follows the reader down the page. */
export default function StatusBar() {
  const [s, setS] = useState<Status>({ file: '', index: 0, total: 4, percent: 0 })

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const sections = [...document.querySelectorAll<HTMLElement>('.section')].map((el) => ({
        file: el.querySelector('h2')?.textContent ?? '',
        top: el.getBoundingClientRect().top + window.scrollY,
      }))
      setS(statusFor(window.scrollY, window.innerHeight, document.documentElement.scrollHeight, sections))
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const filled = Math.round(s.percent / 12.5)
  return (
    <div className="statusbar" aria-hidden="true">
      <span className="mode">NORMAL</span>
      <span className="path">~/felix{s.file ? `/${s.file}` : ''}</span>
      <span className="pos">{s.index}/{s.total}</span>
      <span className="meter">{'▓'.repeat(filled) + '░'.repeat(8 - filled)} {s.percent}%</span>
    </div>
  )
}
