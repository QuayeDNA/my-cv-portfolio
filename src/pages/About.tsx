import { Fragment, useEffect, useRef, type CSSProperties } from 'react'

function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(' ').map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          {index > 0 ? ' ' : null}
          <span className="w" style={{ '--wi': index } as CSSProperties}>{word}</span>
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

    const blocks = Array.from(lit.querySelectorAll<HTMLElement>('.ab-p'))

    const update = () => {
      const height = sheet.clientHeight
      const sheetTop = sheet.getBoundingClientRect().top
      const cutoff = sheetTop + height * 0.9

      lit.querySelectorAll<HTMLElement>('.w').forEach((word) => {
        const top = word.getBoundingClientRect().top - sheetTop
        const progress = Math.min(1, Math.max(0, (height * 0.9 - top) / (height * 0.3)))
        word.style.opacity = String(0.16 + 0.84 * progress)
      })

      blocks.forEach((block) => {
        if (block.classList.contains('in')) return
        if (block.getBoundingClientRect().top < cutoff) block.classList.add('in')
      })
    }

    const frame = window.requestAnimationFrame(update)
    sheet.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.cancelAnimationFrame(frame)
      sheet.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <section id="about" className="pg on">
      <div ref={litRef} className="lit">
        <p className="ab-p">
          <Words text="I make" />{' '}
          <span className="roll w"><span><b>software</b><b>interfaces</b><b>worlds</b><b>software</b></span></span>{' '}
          <Words text="for people who have to" />{' '}
          <span className="w ab-mark">live</span>{' '}
          <Words text="with the result." />
        </p>

        <p className="ab-p ab-indent">
          <Words text="Most problems" />{' '}
          <span className="w ab-hollow">don’t</span>{' '}
          <Words text="stay inside one discipline." />{' '}
          <span className="w ab-caps">Neither do I.</span>
        </p>

        <p className="ab-p">
          <Words text="Three years of full-stack work across React, Angular and Node, with design and game prototyping on the side." />
        </p>

        <ul className="ab-practices ab-p">
          <li className="ab-practice">
            <span className="ab-index">01</span>
            <span className="ab-practice-name">Software</span>
            <span className="ab-practice-note">Full-stack apps, clean APIs, interfaces people don’t have to think about.</span>
          </li>
          <li className="ab-practice">
            <span className="ab-index">02</span>
            <span className="ab-practice-name">Design</span>
            <span className="ab-practice-note">Identities that hold their own in print and on screen.</span>
          </li>
          <li className="ab-practice">
            <span className="ab-index">03</span>
            <span className="ab-practice-name">Games</span>
            <span className="ab-practice-note">Godot worlds and experiments that are more fun than they are profitable.</span>
          </li>
        </ul>

        <p className="ab-p">
          <Words text="I start with the" />{' '}
          <span className="w ab-pill">person</span>{' '}
          <Words text="using it, then I" />{' '}
          <span className="w ab-underline">earn</span>{' '}
          <Words text="the tool." />
        </p>

        <p className="ab-p ab-creed">
          <span className="ab-line">
            <span className="ab-index">01</span>
            <Words text="Subtract first." />
          </span>
          <span className="ab-line">
            <span className="ab-index">02</span>
            <span className="w ab-hollow">Make</span>{' '}
            <span className="w ab-hollow">the</span>{' '}
            <span className="w ab-hollow">moment</span>{' '}
            <span className="w ab-hollow">trustworthy.</span>
          </span>
          <span className="ab-line">
            <span className="ab-index">03</span>
            <Words text="Own the seam." />
          </span>
        </p>

        <p className="ab-p ab-quote">
          <Words text="I’d rather ship a little that works than a lot that doesn’t." />
        </p>

        <p className="ab-p">
          <Words text="I studied information technology at Takoradi Technical University, shipped production interfaces at AmaliTech, and taught code and design at IPMC and the Kids Seminar Program." />
        </p>

        <p className="ab-p">
          <Words text="Now I work independently through DNA-Studios. Based in" />{' '}
          <span className="w ab-underline">Accra</span>,{' '}
          <Words text="working with anyone, anywhere. Open to remote, hybrid, and on-site work." />
        </p>
      </div>
    </section>
  )
}
