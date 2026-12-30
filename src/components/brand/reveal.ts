import gsap from "gsap";
import { MOTION } from "./motion";
import {
  SQUARE_FINAL,
  SQUARE_PING,
  SQUARE_SEED,
  initStrokes,
  swell,
} from "./logoWeight";

export type RevealTimes = {
  drawAt: number[];
  thickenAt: number[];
  scaleAt: number;
  swellAt: number;
  squareAt: number;
  pingAt: number;
  total: number;
};

const at = (list: number[], index: number) =>
  list[Math.min(index, list.length - 1)] ?? 0;

/** Builds the brand reveal (skeleton draw, thicken, swell, square + ping) for one lockup. */
export function buildReveal(root: HTMLElement, times: RevealTimes, animateWeight = true): gsap.core.Timeline {
  const strokes = Array.from(root.querySelectorAll<SVGPathElement>("[data-skeleton]"));
  const mark = root.querySelector<SVGSVGElement>("[data-mark-svg]");
  const square = root.querySelector<SVGRectElement>("[data-square]") ?? undefined;
  const ping = root.querySelector<SVGRectElement>("[data-ping]") ?? undefined;
  const divider = root.querySelector<HTMLElement>("[data-divider]") ?? undefined;
  const chars = Array.from(root.querySelectorAll<HTMLElement>("[data-char-inner]"));

  if (strokes.length) {
    initStrokes(
      strokes,
      strokes.map((stroke) => stroke.getTotalLength()),
      false
    );
  }
  if (square) gsap.set(square, { attr: SQUARE_SEED, opacity: 0 });
  if (ping) gsap.set(ping, { opacity: 0 });
  if (divider) gsap.set(divider, { scaleY: 0, transformOrigin: "center" });
  if (chars.length) gsap.set(chars, { opacity: 0, fontWeight: animateWeight ? 300 : 800 });

  const tl = gsap.timeline({ paused: true });

  strokes.forEach((stroke, index) => {
    tl.to(
      stroke,
      {
        attr: { "stroke-dashoffset": 0 },
        duration: MOTION.reveal.draw,
        ease: "power2.out",
      },
      at(times.drawAt, index)
    );
  });

  strokes.forEach((stroke, index) => {
    tl.to(
      stroke,
      {
        attr: { "stroke-width": MOTION.weight.final },
        duration: MOTION.reveal.thicken,
        ease: "power3.inOut",
      },
      at(times.thickenAt, index)
    );
  });

  if (mark) {
    tl.fromTo(
      mark,
      { scale: 0.94, transformOrigin: "50% 50%" },
      { scale: 1, duration: 1.1, ease: "back.out(1.7)" },
      times.scaleAt
    );
  }

  if (square) {
    tl.set(square, { attr: SQUARE_SEED, opacity: 1 }, times.squareAt);
    tl.to(
      square,
      { attr: SQUARE_FINAL, duration: 0.28, ease: "back.out(2.6)" },
      times.squareAt
    );
  }

  if (ping) {
    tl.fromTo(
      ping,
      { attr: SQUARE_FINAL, opacity: 0.9 },
      {
        attr: SQUARE_PING,
        opacity: 0,
        duration: MOTION.reveal.ping,
        ease: "power2.out",
        immediateRender: false,
      },
      times.pingAt
    );
  }

  swell(tl, divider, chars, times.swellAt, animateWeight);

  tl.set({}, {}, times.total);
  return tl;
}
