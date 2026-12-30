import {
  RESUME_FILE,
  RESUME_ROLES,
  RESUME_SKILLS,
  RESUME_SUMMARY,
} from '@/data'

const capabilityGroups = [
  {
    title: 'Web & application',
    skills: ['TypeScript', 'React', 'Next.js', 'Angular', 'Node.js', 'Tailwind CSS'],
  },
  {
    title: 'Mobile',
    skills: ['React Native', 'Kotlin'],
  },
  {
    title: 'Data',
    skills: ['PostgreSQL', 'Supabase'],
  },
  {
    title: 'Design',
    skills: ['Figma'],
  },
]

const education = [
  {
    period: '2025',
    qualification: 'B.Tech, Information Technology',
    institution: 'Takoradi Technical University',
  },
  {
    period: '2021–2024',
    qualification: 'HND, Information Technology',
    institution: 'Takoradi Technical University',
    result: 'Second Class Upper',
  },
]

export function Resume() {
  const roles = RESUME_ROLES.filter((role) => !role.title.startsWith('HND'))
  const knownSkills = new Set(RESUME_SKILLS)

  return (
    <section id="resume" className="pg on rs-page">
      <div className="pg-shell">
        <header className="rs-intro">
          <div className="rs-intro-top">
            <p className="rs-location">David Quaye <span>·</span> Accra, Ghana</p>
            <a className="rs-download" href={RESUME_FILE} download>
              <span>Download résumé</span>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M10 2.5v10m0 0 3.5-3.5M10 12.5 6.5 9M3 14.5v2h14v-2" />
              </svg>
            </a>
          </div>

          <div className="rs-intro-main">
            <h1>Work, study<br />and what I know.</h1>
            <div className="rs-intro-aside">
              <p className="rs-role">Full-stack developer</p>
              <p>{RESUME_SUMMARY}</p>
              <span className="rs-file-note">PDF · Selectable text · ATS-ready</span>
            </div>
          </div>
        </header>

        <section className="rs-section rs-experience" aria-labelledby="rs-experience-title">
          <div className="rs-section-heading">
            <h2 id="rs-experience-title">Experience</h2>
            <p>Selected work and roles</p>
          </div>
          <div className="rs-records">
            {roles.map((role) => (
              <article className="rs-record" key={role.year + role.title}>
                <p className="rs-period">{role.year}</p>
                <div className="rs-record-body">
                  <div className="rs-record-title">
                    <h3>{role.title}</h3>
                    <p>{role.org}</p>
                  </div>
                  <ul>
                    {role.points
                      .filter((point) => !point.startsWith('B.Tech in Information Technology'))
                      .map((point) => <li key={point}>{point}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="rs-section rs-capabilities" aria-labelledby="rs-capabilities-title">
          <div className="rs-section-heading">
            <h2 id="rs-capabilities-title">Capabilities</h2>
            <p>Tools I work with</p>
          </div>
          <div className="rs-capability-list">
            {capabilityGroups.map((group) => {
              const skills = group.skills.filter((skill) => knownSkills.has(skill))
              if (!skills.length) return null
              return (
                <div className="rs-capability" key={group.title}>
                  <h3>{group.title}</h3>
                  <p>{skills.join(' · ')}</p>
                </div>
              )
            })}
          </div>
        </section>

        <section className="rs-section rs-education" aria-labelledby="rs-education-title">
          <div className="rs-section-heading">
            <h2 id="rs-education-title">Education</h2>
            <p>Academic background</p>
          </div>
          <div className="rs-education-list">
            {education.map((item) => (
              <article className="rs-education-record" key={item.qualification}>
                <p className="rs-period">{item.period}</p>
                <div>
                  <h3>{item.qualification}</h3>
                  <p>{item.institution}</p>
                  {item.result && <span>{item.result}</span>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <footer className="rs-end">
          <p>Have a role or project in mind?</p>
          <a href="mailto:quayedavid245@gmail.com">Let’s talk <span aria-hidden="true">↗</span></a>
        </footer>
      </div>
    </section>
  )
}
