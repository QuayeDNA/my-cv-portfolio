import { useEffect, useRef } from 'react'
import '@/styles/about.css'

const practices = [
  {
    number: '01',
    name: 'Software',
    note: 'Web and mobile products, APIs, and the systems that make them dependable.',
    detail: 'React · TypeScript · Node · Kotlin',
  },
  {
    number: '02',
    name: 'Design',
    note: 'Interfaces and visual identities shaped around the people who use them.',
    detail: 'Product UI · UX · Brand identity',
  },
  {
    number: '03',
    name: 'Games',
    note: 'Playable worlds, mechanics, and small experiments built with curiosity.',
    detail: 'Godot · Unity · Pixel art',
  },
]

const principles = [
  {
    number: '01',
    title: 'Subtract first.',
    note: 'The best solution is often the one that asks less of the person using it.',
  },
  {
    number: '02',
    title: 'Make the moment trustworthy.',
    note: 'A confirmation should mean something. A button should do what it says.',
  },
  {
    number: '03',
    title: 'Own the seam.',
    note: 'Design and code are not separate phases. The decisions between them matter.',
  },
]

const milestones = [
  {
    date: '2019—20',
    title: 'Graphic design teaching assistant',
    place: 'Kids Seminar Program',
    note: 'Taught children design fundamentals using Adobe tools.',
  },
  {
    date: '2021—24',
    title: 'Information Technology',
    place: 'Takoradi Technical University',
    note: 'HND in IT · Second Class Upper.',
  },
  {
    date: '2022',
    title: 'Teaching assistant · Internship',
    place: 'IPMC, Accra',
    note: 'Supported React and Node.js lessons, code reviews, and debugging.',
  },
  {
    date: '2024—25',
    title: 'Frontend developer',
    place: 'AmaliTech Ghana',
    note: 'Built production interfaces with Angular, React, and CMS platforms.',
  },
  {
    date: '2025—now',
    title: 'Independent full-stack developer',
    place: 'DNA-Studios',
    note: 'Taking products from interface and implementation through deployment.',
  },
]

export function About() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = root.current
    if (!element) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const sheet = element.closest('.sheet') as HTMLElement | null
    const targets = element.querySelectorAll<HTMLElement>('[data-reveal]')

    if (reduced || !('IntersectionObserver' in window)) {
      targets.forEach((target) => target.classList.add('is-visible'))
      return
    }

    element.classList.add('ax-motion-ready')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        })
      },
      {
        root: sheet,
        rootMargin: '0px 0px -8% 0px',
        threshold: 0.12,
      },
    )

    targets.forEach((target) => observer.observe(target))
    return () => {
      observer.disconnect()
      element.classList.remove('ax-motion-ready')
    }
  }, [])

  return (
    <section id="about" className="pg on">
      <div ref={root} className="ax">
        <header className="ax-intro">
          <div className="ax-eyebrow" data-reveal>
            <span className="ax-blue-dot" />
            A little about me
            <span className="ax-location">Accra, Ghana · Working everywhere</span>
          </div>

          <div className="ax-intro-grid">
            <p className="ax-intro-index" data-reveal>01 / THE PERSON</p>
            <div className="ax-intro-copy" data-reveal>
              <h1>
                I’m Dave. I work where <span className="ax-highlight">design</span> and
                technology meet.
              </h1>
              <p className="ax-lede">
                I build software, shape visual identities, and make games. I like
                understanding the problem, making the important decisions, and
                carrying the work through to something people can actually use.
              </p>
            </div>
          </div>

          <div className="ax-intro-foot" data-reveal>
            <span>David Quaye</span>
            <span>Independent developer & designer</span>
            <span>DNA-Studios</span>
          </div>
        </header>

        <section className="ax-section ax-practice-section" aria-labelledby="ax-practice-title">
          <div className="ax-section-head" data-reveal>
            <p className="ax-index">02 / THE PRACTICE</p>
            <h2 id="ax-practice-title">Three disciplines.<br />One way of thinking.</h2>
          </div>

          <div className="ax-practices">
            {practices.map((practice) => (
              <article className="ax-practice" key={practice.number} data-reveal>
                <span className="ax-practice-number">{practice.number}</span>
                <div className="ax-practice-main">
                  <h3>{practice.name}<span className="ax-practice-period">.</span></h3>
                  <p>{practice.note}</p>
                </div>
                <span className="ax-practice-detail">{practice.detail}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="ax-section ax-thinking" aria-labelledby="ax-thinking-title">
          <div className="ax-section-head" data-reveal>
            <p className="ax-index">03 / THE APPROACH</p>
            <h2 id="ax-thinking-title">The tool has to<br />earn its place.</h2>
          </div>

          <div className="ax-thinking-copy" data-reveal>
            <p>
              I start with the person using the thing. What are they trying to do?
              What is getting in their way? What does the moment need — and what
              can be left out?
            </p>
            <p>
              Working across design and engineering keeps those questions close
              to the decisions that answer them. There is less lost in handoff,
              and fewer gaps between what a product promises and what it does.
            </p>
          </div>

          <ol className="ax-principles">
            {principles.map((principle) => (
              <li key={principle.number} data-reveal>
                <span className="ax-principle-number">{principle.number}</span>
                <div>
                  <h3>{principle.title}</h3>
                  <p>{principle.note}</p>
                </div>
                <span className="ax-principle-mark" aria-hidden="true">↗</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="ax-section ax-history" aria-labelledby="ax-history-title">
          <div className="ax-section-head" data-reveal>
            <p className="ax-index">04 / THE SHORT VERSION</p>
            <h2 id="ax-history-title">A few steps<br />along the way.</h2>
          </div>

          <ol className="ax-timeline">
            {milestones.map((milestone) => (
              <li className="ax-milestone" key={milestone.date + milestone.place} data-reveal>
                <span className="ax-milestone-date">{milestone.date}</span>
                <div className="ax-milestone-copy">
                  <h3>{milestone.title}</h3>
                  <p className="ax-milestone-place">{milestone.place}</p>
                  <p className="ax-milestone-note">{milestone.note}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <footer className="ax-closing" data-reveal>
          <p className="ax-index">05 / THE POINT</p>
          <h2>I’d rather ship a little that <span>works</span> than a lot that doesn’t.</h2>
          <div className="ax-closing-foot">
            <span>Rooted in Accra.</span>
            <span>Open to good work, wherever it is.</span>
            <span>DNA-Studios ↗</span>
          </div>
        </footer>
      </div>
    </section>
  )
}
