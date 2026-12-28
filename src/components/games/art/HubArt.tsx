export function HubArt() {
  return (
    <>
      <div data-depth="1" className="absolute inset-0 bg-[radial-gradient(circle_at_28%_42%,#245c4f_0%,#123a32_42%,#0a201b_100%)]">
        <div className="absolute left-[-10%] top-[6%] size-[46%] rounded-full bg-[#f2c94c]/10 blur-3xl" />
        <div className="absolute left-[36%] top-[22%] size-[48%] rounded-full bg-[#7fe3d4]/10 blur-3xl" />
        <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(241,237,226,0.03)_0_1px,transparent_1px_24px)]" />
      </div>
      <div data-depth="2" className="absolute inset-0">
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 800 600"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          aria-hidden="true"
        >
          <g stroke="#f1ede2" strokeOpacity=".45" strokeWidth="1.8" strokeLinecap="round">
            <path d="M302 206 C350 206 356 300 386 300" />
            <path d="M292 300 H386" />
            <path d="M302 394 C350 394 356 300 386 300" />
          </g>
          <circle cx="260" cy="206" r="26" fill="#f2c94c" />
          <circle cx="240" cy="300" r="22" fill="#f1ede2" fillOpacity=".88" />
          <circle cx="260" cy="394" r="26" fill="#7fe3d4" fillOpacity=".85" />
          <circle
            cx="430"
            cy="300"
            r="92"
            fill="#0f3029"
            stroke="#f1ede2"
            strokeOpacity=".55"
            strokeWidth="2.5"
          />
          <circle cx="430" cy="300" r="56" fill="#f2c94c" fillOpacity=".16" />
          <path
            d="M398 300 H462 M430 268 V332 M410 280 L450 320 M450 280 L410 320"
            stroke="#f1ede2"
            strokeOpacity=".55"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <g fill="none" stroke="#f1ede2" strokeOpacity=".24" strokeWidth="1.5">
            <rect x="586" y="176" width="116" height="176" rx="30" />
            <path d="M622 206 H666" strokeLinecap="round" />
            <path d="M620 262 H668 M620 282 H650" strokeLinecap="round" />
            <rect x="620" y="316" width="48" height="18" rx="9" fill="#f2c94c" fillOpacity=".6" stroke="none" />
          </g>
        </svg>
      </div>
      <div data-depth="3" className="absolute inset-0 overflow-hidden">
        <div className="absolute left-[31%] top-[16%] size-32 rounded-[2.5rem] border border-bone/15 bg-bone/[0.04] rotate-12" />
        <div className="absolute left-[9%] top-[53%] size-20 rounded-3xl border border-[#f2c94c]/25 bg-[#f2c94c]/10 -rotate-12" />
        <div className="absolute left-[45%] top-[20%] size-5 rounded-full bg-bone/80 shadow-[0_0_0_10px_rgba(241,237,226,0.08)]" />
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 800 600"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M142 178 C184 128 250 112 302 138"
            stroke="#f1ede2"
            strokeOpacity=".18"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M490 410 C558 436 628 436 686 404"
            stroke="#f2c94c"
            strokeOpacity=".28"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </>
  )
}
