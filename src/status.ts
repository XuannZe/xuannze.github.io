export type SectionTop = { file: string; top: number }
export type Status = { file: string; index: number; total: number; percent: number }

/** Which section the reader is in (index 0 = hero) and how far down the page they are. */
export function statusFor(scrollY: number, viewport: number, docHeight: number, sections: SectionTop[]): Status {
  const line = scrollY + viewport * 0.4
  let index = 0
  sections.forEach((s, i) => {
    if (s.top <= line) index = i + 1
  })
  const room = docHeight - viewport
  const percent = room <= 0 ? 100 : Math.round(Math.min(Math.max(scrollY / room, 0), 1) * 100)
  return { file: index ? sections[index - 1].file : '', index, total: sections.length, percent }
}
