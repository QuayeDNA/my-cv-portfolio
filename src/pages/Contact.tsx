import { PageHead } from '../components/PageHead'
import { CONTACT } from '../data'
import { linkClass } from '../lib/styles'

export function Contact() {
  return (
    <>
      <PageHead label={CONTACT.label} title={CONTACT.title} />
      <div className="page-gutter max-w-[54ch] pb-14">
        <p className="text-[1.5rem] leading-[1.35]">{CONTACT.intro}</p>
        <p className="mt-10">
          <a
            href={`mailto:${CONTACT.email}`}
            className="font-display text-[clamp(1.5rem,5vw,3rem)] leading-tight font-extrabold underline decoration-current/40 underline-offset-8 hover:decoration-current"
          >
            {CONTACT.email}
          </a>
        </p>
        <ul className="mt-12 space-y-6 border-t border-current/40 pt-8 text-[1.5rem] leading-[1.35]">
          {CONTACT.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
          <li>
            {CONTACT.socials.map((social, index) => (
              <span key={social.label}>
                {index > 0 ? ' · ' : null}
                <a href={social.href} className={linkClass}>
                  {social.label}
                </a>
              </span>
            ))}
          </li>
        </ul>
        <div className="mt-12">
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-full border-2 border-current/60 px-6 py-3 text-[1.25rem] font-bold hover:bg-current/10"
          >
            {CONTACT.downloadLabel}
          </button>
        </div>
      </div>
    </>
  )
}
