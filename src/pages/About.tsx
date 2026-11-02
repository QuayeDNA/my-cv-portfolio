import { Fragment, useEffect, useRef } from 'react'

function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(' ').map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          {index > 0 ? ' ' : null}
          <span className="w">{word}</span>
        </Fragment>
      ))}
    </>
  )
}

export function About() {
  const litRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const lit = litRef.current
    if (!lit) return
    const sheet = lit.closest('.sheet') as HTMLElement | null
    if (!sheet) return

    const lightWords = () => {
      const height = sheet.clientHeight
      const sheetTop = sheet.getBoundingClientRect().top
      lit.querySelectorAll<HTMLElement>('.w').forEach((word) => {
        const top = word.getBoundingClientRect().top - sheetTop
        const progress = Math.min(1, Math.max(0, (height * 0.9 - top) / (height * 0.3)))
        word.style.opacity = String(0.16 + 0.84 * progress)
      })
    }

    const frame = window.requestAnimationFrame(lightWords)
    sheet.addEventListener('scroll', lightWords, { passive: true })
    window.addEventListener('resize', lightWords)
    return () => {
      window.cancelAnimationFrame(frame)
      sheet.removeEventListener('scroll', lightWords)
      window.removeEventListener('resize', lightWords)
    }
  }, [])

  return (
    <section id="about" className="pg on">
      <div ref={litRef} className="lit">
        <p>
          <Words text="I build" />{' '}
          <span className="roll w"><span><b>software</b><b>interfaces</b><b>worlds</b><b>software</b></span></span><span className="w">.</span>
        </p>
        <p>
          <Words text="Most problems don’t stay inside one of them, so I don’t either." />
        </p>
        <p>
          <Words text="I start with the person using it, then I earn the tool." />
        </p>
        <p>
          <Words text="Based in Accra, working with anyone, anywhere. Open to remote, hybrid, and on-site work." />
        </p>
      </div>
    </section>
  )
}
