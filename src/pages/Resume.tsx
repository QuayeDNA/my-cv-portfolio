import { useEffect, useRef } from 'react'
import { RESUME_ROLES } from '../data'

export function Resume() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const sheet = section.closest('.sheet') as HTMLElement | null
    if (!sheet) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('in', entry.isIntersecting && entry.intersectionRatio > 0.2)
        })
      },
      { root: sheet, threshold: [0.2, 0.5] },
    )

    section.querySelectorAll('.row').forEach((row) => observer.observe(row))
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="resume" className="pg on">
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
            {role.download ? (
              <p className="mt-[1.4rem]">
                <button type="button" className="lk">
                  Download the PDF
                </button>
              </p>
            ) : null}
          </div>
        </article>
      ))}
    </section>
  )
}
