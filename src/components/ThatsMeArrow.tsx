export function ThatsMeArrow() {
  return (
    <>
      <svg
        className="absolute inset-0 hidden h-full w-full overflow-visible lg:block"
        viewBox="0 0 256 100"
        preserveAspectRatio="xMinYMin meet"
        aria-hidden="true"
        focusable="false"
      >
        <path
          className="animate-[arrow-draw_1.1s_ease-in-out_var(--arrow-delay,0.4s)_forwards] [stroke-dasharray:100] [stroke-dashoffset:100] fill-none stroke-current stroke-linecap-round stroke-linejoin-round stroke-[1.8] motion-reduce:animate-none motion-reduce:[stroke-dashoffset:0]"
          pathLength={100}
          d="M4 22 C28 14 64 28 96 38 C110 41 127 32 130 18 C132 2 107 -1 102 16 C96 30 116 44 138 44 C168 44 204 49 240 64"
        />
        <path
          className="animate-[arrow-fade_0.25s_ease-out_calc(var(--arrow-delay,0.4s)+0.95s)_forwards] fill-none stroke-current opacity-0 stroke-linecap-round stroke-linejoin-round stroke-[1.8] motion-reduce:animate-none motion-reduce:opacity-100"
          d="M224.1 66.1 L240.0 64.0 L230.3 51.3"
        />
      </svg>
      <svg
        className="absolute inset-0 h-full w-full overflow-visible lg:hidden"
        viewBox="0 0 96 100"
        preserveAspectRatio="xMinYMin meet"
        aria-hidden="true"
        focusable="false"
      >
        <path
          className="animate-[arrow-draw_1.1s_ease-in-out_var(--arrow-delay,0.4s)_forwards] [stroke-dasharray:100] [stroke-dashoffset:100] fill-none stroke-current stroke-linecap-round stroke-linejoin-round stroke-[1.6] motion-reduce:animate-none motion-reduce:[stroke-dashoffset:0]"
          pathLength={100}
          d="M2 11 C12 6 22 5 32 9 C40 11 50 15 52 24 C53 33 41 35 38 25 C36 17 48 12 60 12 C76 12 84 24 84 44 C84 62 84 78 84 94"
        />
        <path
          className="animate-[arrow-fade_0.25s_ease-out_calc(var(--arrow-delay,0.4s)+0.95s)_forwards] fill-none stroke-current opacity-0 stroke-linecap-round stroke-linejoin-round stroke-[1.6] motion-reduce:animate-none motion-reduce:opacity-100"
          d="M79.5 86.2 L84.0 94.0 L88.5 86.2"
        />
      </svg>
    </>
  )
}
