export function UiArt() {
  return (
    <>
      <div data-depth="1" className="absolute inset-0 bg-[#18211f]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_26%_42%,rgba(70,96,86,0.6)_0%,rgba(20,30,27,0.86)_58%,#0c1311_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(241,237,226,0.16)_1px,transparent_1px)] bg-[size:24px_24px] opacity-35" />
      </div>
      <div data-depth="2" className="absolute inset-0">
        <div className="absolute left-[6%] top-[11%] h-[80%] w-[62%] max-w-[min(22rem,64cqw)] -rotate-2 rounded-2xl border border-bone/25 bg-bone p-4 text-ink shadow-[0_28px_60px_-28px_rgba(0,0,0,0.75)] sm:p-5 @2xl:max-w-[min(30rem,42cqw)]">
          <div className="flex items-center justify-between border-b border-ink/15 pb-2">
            <div className="flex gap-1.5">
              <span className="size-2 rounded-full bg-[#d9a21b]" />
              <span className="size-2 rounded-full bg-ink/25" />
              <span className="size-2 rounded-full bg-ink/15" />
            </div>
            <div className="h-1.5 w-20 rounded-full bg-ink/15" />
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-ink/15 bg-ink/[0.04] p-3">
              <div className="mb-3 flex items-center justify-between">
                <span className="h-1.5 w-10 rounded-full bg-ink/35" />
                <span className="h-1.5 w-6 rounded-full bg-ink/15" />
              </div>
              <div className="flex gap-1">
                {Array.from({ length: 7 }, (_, i) => (
                  <span
                    key={i}
                    className={`h-2.5 flex-1 rounded-[2px] ${i < 5 ? 'bg-[#d9a21b]' : 'bg-ink/15'}`}
                  />
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-ink/15 bg-ink/[0.04] p-3">
              <div className="mb-2 h-1.5 w-12 rounded-full bg-ink/35" />
              <div className="grid grid-cols-3 gap-1.5">
                {Array.from({ length: 6 }, (_, i) => (
                  <span
                    key={i}
                    className="aspect-square rounded-md border border-ink/15 bg-bone"
                  >
                    <span
                      className={`m-auto mt-1.5 block size-2.5 ${
                        i % 3 === 0
                          ? 'rounded-full bg-[#2e6b4f]'
                          : i % 3 === 1
                            ? 'rotate-45 bg-[#d9a21b]'
                            : 'rounded-sm border border-ink/40'
                      }`}
                    />
                  </span>
                ))}
              </div>
            </div>
            <div className="relative col-span-2 rounded-xl border border-ink/20 bg-bone pt-4">
              <span className="absolute -top-2 left-3 rounded-md bg-[#d9a21b] px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider">
                Name
              </span>
              <div className="space-y-1.5 p-3">
                <span className="block h-1.5 w-[86%] rounded-full bg-ink/25" />
                <span className="block h-1.5 w-[62%] rounded-full bg-ink/15" />
              </div>
            </div>
            <div className="col-span-2 flex items-center gap-2">
              <span className="h-7 flex-1 rounded-lg bg-[#d9a21b]" />
              <span className="h-7 flex-1 rounded-lg border border-ink/35" />
              <span className="h-7 flex-1 rounded-lg bg-ink/10" />
            </div>
          </div>
        </div>
      </div>
      <div data-depth="3" className="absolute inset-0 overflow-hidden">
        <div className="absolute left-[13%] top-[17%] size-3 rounded-full border-2 border-[#f2c94c]" />
        <div className="absolute right-[28%] top-[21%] h-7 w-20 rounded-full border border-bone/25 bg-[#123a32]/80 shadow-[0_8px_24px_rgba(0,0,0,0.3)]">
          <div className="flex h-full items-center gap-1 px-2">
            {Array.from({ length: 6 }, (_, i) => (
              <span
                key={i}
                className={`h-1.5 flex-1 rounded-full ${i < 4 ? 'bg-[#f2c94c]' : 'bg-bone/20'}`}
              />
            ))}
          </div>
        </div>
        <div className="absolute left-[37%] top-[72%] h-8 w-14 rounded-lg border border-[#f2c94c]/50 bg-[#f2c94c]/15 rotate-6" />
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 800 600"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M560 140 L620 140 L620 164"
            stroke="#f1ede2"
            strokeOpacity=".28"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M134 474 L134 520 M110 498 L158 498"
            stroke="#f2c94c"
            strokeOpacity=".55"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </>
  )
}
