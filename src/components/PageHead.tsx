export function PageHead({
  label,
  title,
  lead,
}: {
  label: string
  title: string
  lead?: string
}) {
  return (
    <header className="page-gutter pt-12 pb-8 sm:pt-16">
      <p className="text-sm font-semibold">{label}</p>
      <h1 className="font-display mt-3 max-w-[16ch] text-[clamp(2.5rem,8vw,6rem)] leading-[0.92] font-extrabold tracking-[-0.02em]">
        {title}
      </h1>
      {lead ? (
        <p className="mt-6 max-w-[62ch] text-[1.0625rem] leading-[1.55]">{lead}</p>
      ) : null}
    </header>
  )
}
