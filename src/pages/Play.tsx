import { PageHead } from '../components/PageHead'
import { PLAY } from '../data'

export function Play() {
  return (
    <>
      <PageHead label={PLAY.label} title={PLAY.title} lead={PLAY.lead} />
      <ul className="pb-14">
        {PLAY.items.map((item) => (
          <li key={item.name} className="mx-(--page-gutter) border-t border-current/25 py-8">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,18rem)]">
              <div>
                <h2 className="font-display text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.05] font-bold">
                  {item.name}
                </h2>
                <p className="mt-2 text-sm font-semibold">{item.kind}</p>
                <p className="mt-4 max-w-[62ch] text-[1.0625rem] leading-[1.55]">{item.note}</p>
              </div>
              <div className="flex aspect-16/10 items-center justify-center self-start rounded-[10px] border-8 border-bone bg-current/10 text-sm font-semibold">
                {item.name} — 16:10
              </div>
            </div>
          </li>
        ))}
        <li className="mx-(--page-gutter) border-t border-current/25" />
      </ul>
    </>
  )
}
