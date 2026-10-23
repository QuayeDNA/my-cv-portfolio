import { PageHead } from '../components/PageHead'
import { ABOUT } from '../data'

export function About() {
  return (
    <>
      <PageHead label={ABOUT.label} title={ABOUT.title} lead={ABOUT.lead} />
      <div className="page-gutter grid gap-10 pb-14 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <figure className="self-start">
          <div className="font-display flex aspect-3/4 items-center justify-center rounded-[10px] border-8 border-bone bg-current/10 text-6xl font-extrabold">
            {ABOUT.portrait.monogram}
          </div>
          <figcaption className="mt-3 text-sm">{ABOUT.portrait.caption}</figcaption>
        </figure>
        <div className="max-w-[62ch] space-y-5 text-[1.0625rem] leading-[1.55]">
          {ABOUT.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <ul className="space-y-2 border-t border-current/25 pt-5 text-sm">
            {ABOUT.principles.map((principle) => (
              <li key={principle.title}>
                <span className="font-semibold">{principle.title}</span> {principle.note}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}
