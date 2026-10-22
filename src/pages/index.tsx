import { CabinetLink } from '../components/Nav'

const EMAIL = 'quayedavid245@gmail.com'

const linkClass = 'underline decoration-current/40 underline-offset-4 hover:decoration-current'

function PageHead({
  label,
  title,
  lead,
}: {
  label: string
  title: string
  lead?: string
}) {
  return (
    <header className="page-gutter pt-12 pb-8 sm:pt-16">
      <p className="text-sm font-semibold">{label}</p>
      <h1 className="font-display mt-3 max-w-[16ch] text-[clamp(2.5rem,8vw,6rem)] leading-[0.92] font-extrabold tracking-[-0.02em]">
        {title}
      </h1>
      {lead ? (
        <p className="mt-6 max-w-[62ch] text-[1.0625rem] leading-[1.55]">{lead}</p>
      ) : null}
    </header>
  )
}

export function Hello() {
  return (
    <>
      <PageHead
        label="Folder 01 / 06 — Hello"
        title="Rooted, not bounded."
        lead="I build software, design interfaces, and make games — from Accra, made for anywhere."
      />
      <div className="page-gutter grid gap-10 pb-14 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="max-w-[62ch] space-y-5 text-[1.0625rem] leading-[1.55]">
          <p>
            Most products do not fail because the idea is wrong. They fail because the first
            screen explains the tool instead of the person using it. My work starts with the
            person, then earns the tool.
          </p>
          <p>
            I move between engineering, interface design, and game development. That range is
            the point: it lets me hold the whole problem, from the first sketch to the shipped
            build.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-3 pt-2 font-semibold">
            <CabinetLink to="work" className={linkClass}>
              See selected work
            </CabinetLink>
            <CabinetLink to="contact" className={linkClass}>
              Start a conversation
            </CabinetLink>
          </div>
        </div>
        <dl className="space-y-4 self-start border-t border-current/25 pt-5 text-sm">
          <div>
            <dt className="font-semibold">Based</dt>
            <dd>Accra, Ghana</dd>
          </div>
          <div>
            <dt className="font-semibold">Working</dt>
            <dd>Remote, hybrid, on-site</dd>
          </div>
          <div>
            <dt className="font-semibold">Focus</dt>
            <dd>Software, design, games</dd>
          </div>
        </dl>
      </div>
    </>
  )
}

const PROJECTS = [
  {
    name: 'Kudi',
    field: 'Payments ledger',
    year: '2025',
    role: 'Product design, front-end',
    problem: 'Market traders reconciled a week of sales by hand, and the numbers never agreed.',
    fix: 'One running ledger that reads like a paper accounts book, with a single balance they can trust.',
    outcome: 'Roughly eight hours a week returned to each shop.',
  },
  {
    name: 'Nyansapo',
    field: 'Learning tool',
    year: '2024',
    role: 'Design lead, build',
    problem: 'Students opened the app, met a wall of settings, and left before the first lesson.',
    fix: 'A lesson-first flow that hides configuration until the learner actually needs it.',
    outcome: 'First-lesson completion roughly doubled.',
  },
  {
    name: 'Frame Line',
    field: 'Design system',
    year: '2024',
    role: 'Systems, documentation',
    problem: 'Every screen was rebuilt from scratch, so every screen behaved slightly differently.',
    fix: 'A small set of shared parts, named in plain language, with the rules written down beside them.',
    outcome: 'New screens ship in days instead of weeks.',
  },
]

export function Work() {
  return (
    <>
      <PageHead
        label="Folder 02 / 06 — Work"
        title="Selected work"
        lead="Three projects where the first screen was the whole problem."
      />
      <div className="pb-2">
        {PROJECTS.map((project) => (
          <article
            key={project.name}
            className="mx-[var(--page-gutter)] border-t border-current/25 py-10"
          >
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]">
              <div>
                <div className="flex flex-wrap items-baseline gap-x-4">
                  <h2 className="font-display text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.05] font-bold">
                    {project.name}
                  </h2>
                  <p className="text-sm font-semibold">{project.field}</p>
                </div>
                <p className="mt-5 max-w-[62ch] text-[1.0625rem] leading-[1.55]">
                  <span className="font-semibold">The problem.</span> {project.problem}
                </p>
                <p className="mt-3 max-w-[62ch] text-[1.0625rem] leading-[1.55]">
                  <span className="font-semibold">The fix.</span> {project.fix}
                </p>
                <p className="mt-3 max-w-[62ch] text-[1.0625rem] leading-[1.55]">
                  <span className="font-semibold">What changed.</span> {project.outcome}
                </p>
              </div>
              <figure className="self-start">
                <div className="flex aspect-[16/10] items-center justify-center rounded-[10px] border-8 border-[var(--color-bone)] bg-current/5 text-sm font-semibold">
                  {project.name} — 16:10
                </div>
                <figcaption className="mt-3 text-sm">
                  {project.name} · {project.year} · {project.role}
                </figcaption>
              </figure>
            </div>
          </article>
        ))}
        <div className="mx-[var(--page-gutter)] border-t border-current/25" />
      </div>
    </>
  )
}

const GAMES = [
  {
    name: 'Palm Wine Run',
    kind: 'Arcade, in progress',
    note: 'A one-button sprint through a market alley. Built around a single satisfying jump.',
  },
  {
    name: 'Accra Nights',
    kind: 'Prototype, 2024',
    note: 'A small driving sketch about the city after dark. Music first, mechanics second.',
  },
  {
    name: 'Little Ledger',
    kind: 'Jam game, 2023',
    note: 'A bookkeeping game that is secretly about trust. Made in a weekend.',
  },
]

export function Games() {
  return (
    <>
      <PageHead
        label="Folder 03 / 06 — Games"
        title="Games and prototypes"
        lead="Play is where I test ideas before they have to be useful."
      />
      <ul className="pb-14">
        {GAMES.map((game) => (
          <li
            key={game.name}
            className="mx-[var(--page-gutter)] border-t border-current/25 py-8"
          >
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,18rem)]">
              <div>
                <h2 className="font-display text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.05] font-bold">
                  {game.name}
                </h2>
                <p className="mt-2 text-sm font-semibold">{game.kind}</p>
                <p className="mt-4 max-w-[62ch] text-[1.0625rem] leading-[1.55]">{game.note}</p>
              </div>
              <div className="flex aspect-[16/10] items-center justify-center self-start rounded-[10px] border-8 border-[var(--color-bone)] bg-current/10 text-sm font-semibold">
                Pixel art — 16:10
              </div>
            </div>
          </li>
        ))}
        <li className="mx-[var(--page-gutter)] border-t border-current/25" />
      </ul>
    </>
  )
}

export function About() {
  return (
    <>
      <PageHead
        label="Folder 04 / 06 — About"
        title="About"
        lead="I am David Quaye. I make things that people can hold in their hands and understand."
      />
      <div className="page-gutter grid gap-10 pb-14 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <figure className="self-start">
          <div className="font-display flex aspect-[3/4] items-center justify-center rounded-[10px] border-8 border-[var(--color-bone)] bg-current/10 text-6xl font-extrabold">
            DQ
          </div>
          <figcaption className="mt-3 text-sm">Portrait · 3:4</figcaption>
        </figure>
        <div className="max-w-[62ch] space-y-5 text-[1.0625rem] leading-[1.55]">
          <p>
            I grew up around people who fixed things with what was in the room. That is still how
            I work: understand the constraint first, then find the smallest thing that solves it
            honestly.
          </p>
          <p>
            My background crosses software engineering, product design, and game development. I
            like problems that need more than one of those at once — a system that has to feel
            simple, a game that has to teach without explaining.
          </p>
          <p>
            I work from Accra, with teams and clients anywhere. The distance is not a limitation;
            it is a different vantage point.
          </p>
          <ul className="space-y-2 border-t border-current/25 pt-5 text-sm">
            <li>
              <span className="font-semibold">Rooted, not bounded.</span> Where I am from shapes
              the work, it does not cap it.
            </li>
            <li>
              <span className="font-semibold">Clarity over cleverness.</span> If it needs a
              manual, it is not finished.
            </li>
            <li>
              <span className="font-semibold">Real work only.</span> No filler, no borrowed
              screenshots.
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}

export function Resume() {
  return (
    <>
      <PageHead
        label="Folder 05 / 06 — Resume"
        title="Resume"
        lead="The short version. Open to remote, hybrid, and on-site work."
      />
      <div className="page-gutter pb-8">
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-full border border-current/40 px-5 py-2 text-sm font-semibold hover:bg-current/10"
        >
          Download Resume (PDF)
        </button>
      </div>
      <div className="page-gutter grid gap-10 pb-14 lg:grid-cols-2">
        <section>
          <h2 className="font-display text-2xl font-bold">Experience</h2>
          <ul className="mt-5 space-y-6 border-t border-current/25 pt-5 text-[1.0625rem] leading-[1.55]">
            <li>
              <p className="font-semibold">Independent product engineer & designer — 2023 to now</p>
              <p>Software, interface design, and games for clients and my own projects.</p>
            </li>
            <li>
              <p className="font-semibold">Nyansapo — Design lead — 2022 to 2023</p>
              <p>Learning tools for secondary students. Research, interface, and front-end.</p>
            </li>
            <li>
              <p className="font-semibold">Studio Fold — Front-end developer — 2020 to 2022</p>
              <p>Built product surfaces for early-stage teams across West Africa.</p>
            </li>
          </ul>
        </section>
        <section className="space-y-8">
          <div>
            <h2 className="font-display text-2xl font-bold">Education</h2>
            <ul className="mt-5 space-y-4 border-t border-current/25 pt-5 text-[1.0625rem] leading-[1.55]">
              <li>
                <p className="font-semibold">BSc Computer Science</p>
                <p>University of Ghana, Legon.</p>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold">Skills</h2>
            <p className="mt-5 border-t border-current/25 pt-5 text-[1.0625rem] leading-[1.55]">
              TypeScript, React, Node, systems design, interaction design, visual design, and
              game development in small engines and frameworks.
            </p>
          </div>
        </section>
      </div>
    </>
  )
}

export function Contact() {
  return (
    <>
      <PageHead label="Folder 06 / 06 — Contact" title="Say hello" />
      <div className="page-gutter max-w-[54ch] pb-14">
        <p className="text-[1.5rem] leading-[1.35]">
          If you have a problem worth solving properly, I would like to hear about it. Tell me
          what is in the way, and who it is in the way for.
        </p>
        <p className="mt-10">
          <a
            href={`mailto:${EMAIL}`}
            className="font-display text-[clamp(1.5rem,5vw,3rem)] leading-tight font-extrabold underline decoration-current/40 underline-offset-8 hover:decoration-current"
          >
            {EMAIL}
          </a>
        </p>
        <ul className="mt-12 space-y-6 border-t border-current/40 pt-8 text-[1.5rem] leading-[1.35]">
          <li>Open to remote, hybrid, and on-site work.</li>
          <li>Based in Accra, Ghana · GMT.</li>
          <li>
            <a href="https://github.com" className={linkClass}>
              GitHub
            </a>
            {' · '}
            <a href="https://www.linkedin.com" className={linkClass}>
              LinkedIn
            </a>
          </li>
        </ul>
        <div className="mt-12">
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-full border-2 border-current/60 px-6 py-3 text-[1.25rem] font-bold hover:bg-current/10"
          >
            Download Resume (PDF)
          </button>
        </div>
      </div>
    </>
  )
}
