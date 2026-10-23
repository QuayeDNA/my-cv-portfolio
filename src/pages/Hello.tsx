import { CabinetLink } from '../components/Nav'
import { StackScroll } from '../components/StackScroll'
import { HELLO, PROFILE } from '../data'
import { linkClass } from '../lib/styles'

export function Hello() {
  return (
    <StackScroll>
      <section className="hello-hero">
        <div className="hello-docket">
          <p>{HELLO.label}</p>
          <p>{HELLO.docket}</p>
        </div>

        <div className="hello-stage">
          <h1 className="hello-name">
            <span>{PROFILE.firstName}</span>
            <span className="hello-name-last">
              <span className="hello-name-outline">{PROFILE.lastName}</span>
            </span>
          </h1>

          <figure className="hello-plate">
            <div className="hello-plate-frame" aria-hidden="true">
              <span className="hello-plate-glyph">{HELLO.plate.glyph}</span>
              <span className="hello-plate-caption">
                <span>{HELLO.plate.caption}</span>
                <span>{HELLO.plate.note}</span>
              </span>
            </div>
            <figcaption className="sr-only">{HELLO.plate.alt}</figcaption>
          </figure>

          <div className="hello-copy">
            <p className="hello-tagline">{PROFILE.tagline}</p>
            <p className="hello-lead">{HELLO.lead}</p>
            <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3 font-semibold">
              {HELLO.links.map((link) => (
                <CabinetLink key={link.to} to={link.to} className={linkClass}>
                  {link.label}
                </CabinetLink>
              ))}
            </div>
          </div>
        </div>

        <dl className="hello-facts">
          {HELLO.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="page-gutter grid gap-6 border-t border-current/25 pb-14 pt-8 lg:grid-cols-[12rem_minmax(0,62ch)]">
        <p className="text-sm font-semibold">{HELLO.note.label}</p>
        <div className="space-y-5 text-[1.0625rem] leading-[1.55]">
          {HELLO.note.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </StackScroll>
  )
}
