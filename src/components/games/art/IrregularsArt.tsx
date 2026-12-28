export function IrregularsArt() {
  return (
    <>
      <div
        data-depth="1"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_28%_42%,#1c5b57_0%,#0c2c2d_34%,#071619_68%,#040b0d_100%)]"
      />
      <div data-depth="2" className="absolute inset-0 overflow-hidden">
        <div className="absolute left-[-8%] top-[8%] h-[48%] w-[62%] rounded-full bg-[#32b8b1]/25 blur-3xl [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        <svg
          className="absolute inset-0 h-full w-full text-[#0a2628]"
          viewBox="0 0 800 600"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          aria-hidden="true"
        >
          <g opacity=".95">
            <path
              d="M40 560 L120 360 L168 410 L238 190 L300 318 L352 118 L410 302 L510 220 L490 420 L600 480 L420 610 Z"
              fill="currentColor"
            />
            <path
              d="M-20 310 L88 210 L126 276 L186 142 L222 246 L270 88 L298 230 L340 310 L208 360 L150 300 L74 386 Z"
              fill="currentColor"
              opacity=".8"
            />
            <path
              d="M520 600 L560 430 L614 470 L668 330 L710 438 L760 300 L800 470 L800 600 Z"
              fill="currentColor"
              opacity=".9"
            />
          </g>
        </svg>
      </div>
      <div data-depth="3" className="absolute inset-0 overflow-hidden">
        <div className="absolute left-[23%] top-[26%] size-[32%] max-w-64 rounded-full bg-[#69e4dc]/20 blur-3xl" />
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 800 600"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="irr-front" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#061214" />
              <stop offset="1" stopColor="#020607" />
            </linearGradient>
            <linearGradient id="irr-glow" x1="0" y1="0" x2="1" y2="0">
              <stop stopColor="#69e4dc" stopOpacity="0" />
              <stop offset=".5" stopColor="#7ff2ea" stopOpacity=".85" />
              <stop offset="1" stopColor="#69e4dc" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M-40 620 L-10 470 L70 520 L110 388 L180 470 L236 356 L292 480 L360 400 L340 620 Z"
            fill="url(#irr-front)"
          />
          <path
            d="M490 620 L560 480 L616 526 L680 396 L738 492 L800 430 L840 620 Z"
            fill="url(#irr-front)"
          />
          <path
            d="M-20 140 L50 70 L96 120 L148 18 L186 104 L240 44 L232 156 L120 190 Z"
            fill="#041012"
            opacity=".85"
          />
          <path
            d="M108 352 L188 300 L226 338 L318 268 L350 308 L434 252 L418 330 L318 352 L268 398 L188 386 Z"
            fill="url(#irr-front)"
            opacity=".92"
          />
          <path
            d="M160 344 L242 302 L286 326 L354 278"
            stroke="url(#irr-glow)"
            strokeWidth="2"
            strokeLinecap="round"
            opacity=".8"
          />
          <path
            d="M590 182 L638 142 L656 168 L706 118 L724 156 L770 132"
            stroke="#69e4dc"
            strokeOpacity=".35"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="300" cy="250" r="10" fill="#7ff2ea" fillOpacity=".16" />
          <circle cx="302" cy="250" r="3" fill="#a5fff8" fillOpacity=".75" />
        </svg>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_45%,transparent_0%,rgba(3,8,10,0.35)_55%,rgba(3,8,10,0.85)_100%)]" />
      </div>
    </>
  )
}
