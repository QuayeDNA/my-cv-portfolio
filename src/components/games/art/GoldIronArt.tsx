// placeholder art, replace when art direction exists
export function GoldIronArt() {
  return (
    <>
      <div data-depth="1" className="absolute inset-0 overflow-hidden bg-[#3a4046]">
        <div className="absolute inset-0 bg-[linear-gradient(125deg,#e4b13a_0%,#c68f1d_100%)] [clip-path:polygon(0_0,62%_0,34%_100%,0_100%)]" />
        <div className="absolute inset-0 bg-[repeating-linear-gradient(115deg,rgba(255,255,255,0.05)_0_1px,transparent_1px_9px)] opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_24%_42%,rgba(242,201,76,0.35)_0%,transparent_56%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_82%_52%,rgba(18,22,27,0.2)_0%,rgba(18,22,27,0.8)_72%)]" />
      </div>
      <div data-depth="2" className="absolute inset-0">
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 800 600"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M496 0 L272 600"
            stroke="#171b1f"
            strokeOpacity=".75"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M488 0 L264 600"
            stroke="#f2c94c"
            strokeOpacity=".55"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M506 0 L282 600"
            stroke="#f1ede2"
            strokeOpacity=".18"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
      <div data-depth="3" className="absolute inset-0 overflow-hidden">
        <div className="absolute left-[18%] top-[28%] size-40 rounded-full border border-[#f2c94c]/35" />
        <div className="absolute left-[22%] top-[36%] size-24 rotate-45 border border-[#2b3035]/30 bg-[#2b3035]/20" />
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 800 600"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          aria-hidden="true"
        >
          <g stroke="#f1ede2" strokeOpacity=".16" strokeWidth="1">
            <path d="M580 370 L730 370 M580 386 L690 386 M580 402 L710 402" />
          </g>
          <g fill="#f2c94c" fillOpacity=".55">
            <circle cx="600" cy="220" r="2.5" />
            <circle cx="624" cy="220" r="2.5" />
            <circle cx="648" cy="220" r="2.5" />
          </g>
          <path
            d="M86 468 L102 452 L118 468 L102 484 Z"
            stroke="#f2c94c"
            strokeOpacity=".7"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    </>
  )
}
