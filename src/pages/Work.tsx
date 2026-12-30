import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { WORK_PROJECTS, WORK_STATUS } from '@/work-data'
import type { WorkProject } from '@/work-data'

const OFFSETS = [
  '0',
  'clamp(0rem, 11vw, 12rem)',
  'clamp(0rem, 3vw, 4rem)',
  'clamp(0rem, 17vw, 19rem)',
  'clamp(0rem, 7vw, 8rem)',
]

const KIND_LABEL: Record<WorkProject['kind'], string> = {
  software: 'Software',
  design: 'Design',
  game: 'Game',
}

const statusLabel = (status: string) => WORK_STATUS[status] ?? status
const hostOf = (url: string) => {
  try {
    return new URL(url).host.replace(/^www\./, '')
  } catch {
    return url
  }
}

function Preview({ project }: { project: WorkProject }) {
  if (project.sites?.length) {
    return (
      <div className="work-site-grid">
        {project.sites.map((site) => (
          <a
            key={site.name}
            className="work-site"
            href={site.url}
            target="_blank"
            rel="noopener"
          >
            <span className="work-site-shot">
              {site.shot ? (
                <img src={site.shot} alt={`${site.name} live site`} loading="lazy" />
              ) : (
                <span className="work-site-missing">{site.name}</span>
              )}
            </span>
            <strong>{site.name}</strong>
            <small>{site.tagline}</small>
          </a>
        ))}
      </div>
    )
  }

  return (
    <figure className="work-window">
      <div className="work-window-bar">
        <span className="work-dots" aria-hidden>
          <i />
          <i />
          <i />
        </span>
        <span className="work-address">
          {project.live
            ? hostOf(project.live)
            : project.repo
              ? hostOf(project.repo)
              : 'no preview on file'}
        </span>
      </div>
      {project.shot ? (
        <img src={project.shot} alt={`${project.title} preview`} loading="lazy" />
      ) : (
        <div className={`work-window-fallback work-fallback-${project.kind}`}>
          <span>{project.category}</span>
          <strong>{project.label}</strong>
          <small>Preview not on file</small>
        </div>
      )}
    </figure>
  )
}

export function Work() {
  const [caption, setCaption] = useState('Hover a title.')
  const [selected, setSelected] = useState<WorkProject | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (selected && !dialog.open) dialog.showModal()
    if (!selected && dialog.open) dialog.close()
  }, [selected])

  useEffect(() => {
    const dialog = dialogRef.current
    const sheet = dialog?.closest('.sheet') as HTMLElement | null
    if (!sheet || !selected) return
    const previous = sheet.style.overflow
    sheet.style.overflow = 'hidden'
    return () => {
      sheet.style.overflow = previous
    }
  }, [selected])

  return (
    <section id="work" className="pg on">
      <div className="pg-shell work-shell">
        <div className="work-scroll">
          <ul className="idx">
            {WORK_PROJECTS.map((project, index) => (
              <li
                key={project.slug}
                style={{ '--i': index, '--ml': OFFSETS[index % OFFSETS.length] } as CSSProperties}
              >
                <button
                  type="button"
                  className="work-open"
                  aria-haspopup="dialog"
                  aria-label={`${project.title}, ${project.year}, ${statusLabel(project.status)}`}
                  onMouseEnter={() => setCaption(project.summary)}
                  onFocus={() => setCaption(project.summary)}
                  onClick={() => {
                    setCaption(project.summary)
                    setSelected(project)
                  }}
                >
                  <sup>{String(index + 1).padStart(2, '0')}</sup>
                  <span className="work-name">{project.label}</span>
                  <span className="work-kind">{KIND_LABEL[project.kind]}</span>
                  <em>{statusLabel(project.status)}</em>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <p className="cap" aria-live="polite">
          {caption}
        </p>
      </div>

      <dialog
        ref={dialogRef}
        className="work-dialog"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setSelected(null)
        }}
      >
        {selected ? (
          <article className="work-file">
            <div className="work-file-bar">
              <span className="work-file-tag">
                <i aria-hidden />
                File / {KIND_LABEL[selected.kind]}
              </span>
              <span className="work-file-year">{selected.year}</span>
              <button
                type="button"
                className="work-close"
                onClick={() => setSelected(null)}
                aria-label="Close project sheet"
              >
                Close <span aria-hidden>×</span>
              </button>
            </div>

            <div className="work-file-scroll">
              <header className="work-head">
                <p className="work-kicker">
                  {selected.category} / {selected.client}
                </p>
                <h2 id="work-sheet-title">{selected.title}</h2>
                <p className="work-tagline">{selected.tagline}</p>
                <div className="work-stamps">
                  <span>{statusLabel(selected.status)}</span>
                  <span>{selected.year}</span>
                  <span>{KIND_LABEL[selected.kind]}</span>
                </div>
              </header>

              <div className="work-layout">
                <div className="work-main">
                  <Preview project={selected} />

                  <section className="work-note">
                    <h3>Brief</h3>
                    <p>{selected.problem || selected.description}</p>
                  </section>

                  {selected.solution ? (
                    <section className="work-note">
                      <h3>Approach</h3>
                      <p>{selected.solution}</p>
                    </section>
                  ) : null}

                  {selected.highlights.length ? (
                    <section className="work-note">
                      <h3>Notes</h3>
                      <ul>
                        {selected.highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                    </section>
                  ) : null}
                </div>

                <aside className="work-aside">
                  <dl>
                    <div>
                      <dt>Role</dt>
                      <dd>{selected.role}</dd>
                    </div>
                    <div>
                      <dt>Client</dt>
                      <dd>{selected.client}</dd>
                    </div>
                    <div>
                      <dt>Year</dt>
                      <dd>{selected.year}</dd>
                    </div>
                    {selected.duration ? (
                      <div>
                        <dt>Duration</dt>
                        <dd>{selected.duration}</dd>
                      </div>
                    ) : null}
                    {selected.platform.length ? (
                      <div>
                        <dt>Platform</dt>
                        <dd>{selected.platform.join(', ')}</dd>
                      </div>
                    ) : null}
                  </dl>

                  {selected.technologies.length ? (
                    <div className="work-tech">
                      <h3>Built with</h3>
                      <ul>
                        {selected.technologies.map((technology) => (
                          <li key={technology}>{technology}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  <div className="work-links">
                    {selected.live ? (
                      <a
                        className="work-link work-link-live"
                        href={selected.live}
                        target="_blank"
                        rel="noopener"
                      >
                        Open live site <span aria-hidden>↗</span>
                      </a>
                    ) : null}
                    {selected.repo ? (
                      <a
                        className="work-link"
                        href={selected.repo}
                        target="_blank"
                        rel="noopener"
                      >
                        View repository <span aria-hidden>↗</span>
                      </a>
                    ) : null}
                    {selected.links.map((link) => (
                      <a
                        key={link.url}
                        className="work-link"
                        href={link.url}
                        target="_blank"
                        rel="noopener"
                      >
                        {link.label} <span aria-hidden>↗</span>
                      </a>
                    ))}
                    {!selected.live &&
                    !selected.repo &&
                    !selected.links.length ? (
                      <p className="work-nolink">No public link on file.</p>
                    ) : null}
                  </div>
                </aside>
              </div>

              <footer className="work-foot">
                <span>David Quaye / work file</span>
                <span>
                  {selected.label} · {selected.year}
                </span>
              </footer>
            </div>
          </article>
        ) : null}
      </dialog>
    </section>
  )
}
