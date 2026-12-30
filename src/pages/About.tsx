import { useEffect, useRef } from 'react'
import '@/styles/about.css'

const practices = [
  {
    name: 'Software',
    note: 'I build web and mobile products, APIs, and the systems behind them. The work should be useful, dependable, and straightforward to live with.',
  },
  {
    name: 'Design',
    note: 'I shape interfaces and visual identities, paying attention to how something works just as much as how it looks.',
  },
  {
    name: 'Games',
    note: 'I make games and explore the worlds around them — from mechanics and interaction to visual direction and pixel art.',
  },
]

const principles = [
  {
    title: 'Start with the person.',
    note: 'Understand what someone needs to do before deciding what to build.',
  },
  {
    title: 'Make it clear.',
    note: 'Remove anything that gets between a person and the thing they came to do.',
  },
  {
    title: 'Stay with the details.',
    note: 'The work is not finished at handoff. Design decisions and implementation decisions belong in the same conversation.',
  },
]

const milestones = [
  {
    date: '2019–2020',
    title: 'Graphic design teaching assistant',
    place: 'Kids Seminar Program',
    note: 'Taught children the fundamentals of graphic design using Adobe tools.',
  },
  {
    date: '2021–2024',
    title: 'HND, Information Technology',
    place: 'Takoradi Technical University',
    note: 'Completed with Second Class Upper.',
  },
  {
    date: 'Aug–Nov 2022',
    title: 'Teaching assistant · Internship',
    place: 'IPMC, Accra',
    note: 'Supported React and Node.js lessons, code reviews, and debugging sessions.',
  },
  {
    date: 'Oct 2024–Sep 2025',
    title: 'Frontend developer',
    place: 'AmaliTech Ghana',
    note: 'Built production interfaces with Angular, React, and content management platforms.',
  },
  {
    date: '2025',
    title: 'B.Tech, Information Technology',
    place: 'Takoradi Technical University',
    note: 'Completed the bachelor’s degree in Information Technology.',
  },
  {
    date: 'Sep 2025–now',
    title: 'Independent developer',
    place: 'DNA-Studios',
    note: 'Building web, mobile, and client products from interface design through implementation and deployment.',
  },
]

export function About() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = root.current
    if (!element) return

    const targets = element.querySelectorAll<HTMLElement>('[data-reveal]')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced || !('IntersectionObserver' in window)) {
      targets.forEach((target) => target.classList.add('is-visible'))
      return
    }

    const sheet = element.closest('.sheet') as HTMLElement | null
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
        rootMargin: '0px 0px -64px 0px',
        threshold: 0.08,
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
          <div className="ax-intro-grid">
            <p className="ax-intro-index" data-reveal>David Quaye <span aria-hidden="true">·</span> DNA-Studios <span aria-hidden="true">·</span> Accra, Ghana</p>
            <div className="ax-intro-copy" data-reveal>
              <h1>
                I’m Dave. I make things for people to <span className="ax-highlight">use</span>.
              </h1>
              <p className="ax-lede">
                That means software, visual identities, and games. I like getting
                close to a problem, working out what matters, and staying involved
                until the result works in the real world.
              </p>
            </div>
          </div>
        </header>

        <section className="ax-section ax-practice-section" aria-labelledby="ax-practice-title">
          <div className="ax-section-head" data-reveal>
            <h2 id="ax-practice-title">What I spend my time making.</h2>
          </div>

          <div className="ax-practices">
            {practices.map((practice) => (
              <article className="ax-practice" key={practice.name} data-reveal>
                <h3>{practice.name}</h3>
                <p>{practice.note}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="ax-section ax-thinking" aria-labelledby="ax-thinking-title">
          <div className="ax-section-head" data-reveal>
            <h2 id="ax-thinking-title">How I approach the work.</h2>
          </div>

          <div className="ax-thinking-copy" data-reveal>
            <p>
              I start by understanding what someone is trying to do and where
              things become difficult. That usually tells me more than choosing
              a tool or a visual style too early.
            </p>
            <p>
              Moving between design and engineering lets me carry those decisions
              through. I can think about the experience and the implementation
              together, rather than treating one as a handoff to the other.
            </p>
          </div>

          <ol className="ax-principles">
            {principles.map((principle) => (
              <li key={principle.title} data-reveal>
                <h3>{principle.title}</h3>
                <p>{principle.note}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="ax-section ax-history" aria-labelledby="ax-history-title">
          <div className="ax-section-head" data-reveal>
            <h2 id="ax-history-title">How I got here.</h2>
          </div>

          <ol className="ax-timeline">
            {milestones.map((milestone) => (
              <li className="ax-milestone" key={milestone.date + milestone.place} data-reveal>
                <time className="ax-milestone-date">{milestone.date}</time>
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
          <h2>I’d rather ship a little that <span>works</span> than a lot that doesn’t.</h2>
          <p>Rooted in Accra. Open to good work, wherever it is.</p>
        </footer>
      </div>
    </section>
  )
}
