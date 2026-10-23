import { PageHead } from '../components/PageHead'
import { WORK } from '../data'

export function Work() {
  return (
    <>
      <PageHead label={WORK.label} title={WORK.title} lead={WORK.lead} />
      <div className="pb-2">
        {WORK.projects.map((project) => (
          <article
            key={project.name}
            className="mx-(--page-gutter) border-t border-current/25 py-10"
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
                <div className="flex aspect-16/10 items-center justify-center rounded-[10px] border-8 border-bone bg-current/5 text-sm font-semibold">
                  {project.name} — 16:10
                </div>
                <figcaption className="mt-3 text-sm">
                  {project.name} · {project.year} · {project.role}
                </figcaption>
              </figure>
            </div>
          </article>
        ))}
        <div className="mx-(--page-gutter) border-t border-current/25" />
      </div>
    </>
  )
}
