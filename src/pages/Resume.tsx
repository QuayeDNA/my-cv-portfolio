import { PageHead } from '../components/PageHead'
import { RESUME } from '../data'

export function Resume() {
  return (
    <>
      <PageHead label={RESUME.label} title={RESUME.title} lead={RESUME.lead} />
      <div className="page-gutter pb-8">
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-full border border-current/40 px-5 py-2 text-sm font-semibold hover:bg-current/10"
        >
          {RESUME.downloadLabel}
        </button>
      </div>
      <div className="page-gutter grid gap-10 pb-14 lg:grid-cols-2">
        <section>
          <h2 className="font-display text-2xl font-bold">Experience</h2>
          <ul className="mt-5 space-y-6 border-t border-current/25 pt-5 text-[1.0625rem] leading-[1.55]">
            {RESUME.experience.map((entry) => (
              <li key={entry.role}>
                <p className="font-semibold">
                  {entry.role} — {entry.period}
                </p>
                <p>{entry.note}</p>
              </li>
            ))}
          </ul>
        </section>
        <section className="space-y-8">
          <div>
            <h2 className="font-display text-2xl font-bold">Education</h2>
            <ul className="mt-5 space-y-4 border-t border-current/25 pt-5 text-[1.0625rem] leading-[1.55]">
              {RESUME.education.map((entry) => (
                <li key={entry.qualification}>
                  <p className="font-semibold">{entry.qualification}</p>
                  <p>{entry.institution}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold">Skills</h2>
            <p className="mt-5 border-t border-current/25 pt-5 text-[1.0625rem] leading-[1.55]">
              {RESUME.skills}
            </p>
          </div>
        </section>
      </div>
    </>
  )
}
