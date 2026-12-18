import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

type Props = { id: string; cmd: 'cat' | 'ls'; file: string; children: ReactNode }

/** A section drawn as a terminal window whose heading types itself when scrolled into view. */
export default function Panel({ id, cmd, file, children }: Props) {
  const heading = useRef<HTMLHeadingElement>(null)
  // Without IntersectionObserver (old browsers, tests) show the heading straight away.
  const [typed, setTyped] = useState(typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    if (typed || !heading.current) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setTyped(true)
        io.disconnect()
      }
    }, { threshold: 0.6 })
    io.observe(heading.current)
    return () => io.disconnect()
  }, [typed])

  return (
    <section id={id} className="section">
      <div className="bar" aria-hidden="true">felix@portfolio: ~/{file}</div>
      <div className="panel-body">
        <h2
          ref={heading}
          data-cmd={cmd}
          className={typed ? 'typed' : undefined}
          style={{ '--n': `$ ${cmd} ${file}`.length } as CSSProperties}
        >
          {file}
        </h2>
        {children}
      </div>
    </section>
  )
}
