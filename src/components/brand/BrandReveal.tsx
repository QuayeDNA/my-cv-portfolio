import { useLayoutEffect, useRef } from "react";
import { AnimatedWordmark } from "./AnimatedWordmark";
import { buildReveal, type RevealTimes } from "./reveal";
import { prefersReduced } from "@/hooks/motion";

const TIMES: RevealTimes = {
  drawAt: [0.12, 0.2, 0.28],
  thickenAt: [0.55, 0.62, 0.69],
  scaleAt: 0.4,
  swellAt: 1.22,
  squareAt: 2.15,
  pingAt: 2.2,
  total: 2.85,
};

interface BrandRevealProps {
  className?: string;
  markHeight?: string;
}

/** The real DNA-Studios animated lockup: plays its reveal once on mount (final frame when reduced). */
export function BrandReveal({ className, markHeight }: BrandRevealProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const tl = buildReveal(el, TIMES);
    if (prefersReduced()) tl.progress(1);
    else tl.play(0);
    return () => {
      tl.kill();
    };
  }, []);

  return (
    <span ref={ref} className={["brand-reveal", className].filter(Boolean).join(" ")}>
      <AnimatedWordmark markHeight={markHeight} />
    </span>
  );
}
