export function Hello() {
  return (
    <section id="hello" className="pg on relative flex flex-col" aria-label="Hello">
      <div className="relative z-1 grid w-full flex-1 grid-cols-1 gap-6 lg:min-h-0 lg:grid-cols-[1.05fr_0.95fr] lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-6">
        <p className="hi relative flex flex-wrap items-baseline gap-x-3 gap-y-1 pt-2 sm:pt-4 lg:col-start-1 lg:row-start-1">
          <span>Hi, I&rsquo;m</span>
          <span className="dave">Dave</span>
        </p>

        <figure className="relative m-0 mx-auto w-full max-w-[320px] -rotate-2 self-start bg-[#f8f4ea] p-3 shadow-[0_18px_40px_rgba(0,0,0,0.35)] sm:max-w-87.5 lg:col-start-2 lg:row-span-2 lg:mx-0 lg:justify-self-center lg:max-w-90">
          <span aria-hidden="true" className="absolute -top-3 left-1/2 z-1 h-7 w-28 -translate-x-1/2 -rotate-3 bg-amber-100/70 shadow-sm" />
          <div className="relative aspect-4/5 overflow-hidden ring-1 ring-black/10">
            <img
              src="/shots/dave.jpg"
              alt="Portrait of David Quaye"
              className="absolute inset-0 h-full w-full object-cover object-[50%_18%] grayscale contrast-[1.06]"
              draggable="false"
            />
          </div>
          <figcaption className="dave pt-2 text-center text-[1.4rem] text-[#2b2118]">David Quaye</figcaption>
        </figure>

        <div className="relative min-h-0 lg:col-start-1 lg:row-start-2" aria-hidden="true" />
      </div>
    </section>
  )
}
