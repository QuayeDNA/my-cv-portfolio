import {
  RESUME_FILE,
  RESUME_ROLES,
  RESUME_SKILLS,
  RESUME_SUMMARY,
} from '../data'

export function Resume() {
  return (
    <section id="resume" className="pg on">
      <header className="rs-head">
        <div>
          <p className="rs-kicker">Curriculum vitae / 2026</p>
          <h2 className="rs-title">Experience, filed by year.</h2>
          <p className="rs-lead">{RESUME_SUMMARY}</p>
        </div>
        <div className="rs-side">
          <a className="rs-download" href={RESUME_FILE} download>
            <span>Download resume</span>
            <em>ATS-ready PDF</em>
          </a>
          <p className="rs-note">Single column. Selectable text. Standard headings.</p>
        </div>
      </header>

      <ul className="rs-skills" aria-label="Core skills">
        {RESUME_SKILLS.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>

      {RESUME_ROLES.map((role) => (
        <article key={role.year} className="row">
          <h2 className="yr">{role.year}</h2>
          <div>
            <h3>{role.title}</h3>
            <p className="o">{role.org}</p>
            <ul>
              {role.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </section>
  )
}
