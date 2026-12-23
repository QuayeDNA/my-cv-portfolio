import { useLayoutEffect, useRef, type CSSProperties } from "react";
import { AnimatedMark } from "./AnimatedMark";
import "./wordmark.css";
import "./logo-motion.css";

interface AnimatedWordmarkProps {
  className?: string;
  label?: string;
  markHeight?: string;
  beads?: boolean;
  markOnly?: boolean;
}

export function AnimatedWordmark({
  className,
  label = "DNA-Studios",
  markHeight,
  beads = false,
  markOnly = false,
}: AnimatedWordmarkProps) {
  const style = markHeight
    ? ({ "--wordmark-mark-height": markHeight } as CSSProperties)
    : undefined;
  const labelRef = useRef<HTMLSpanElement>(null);
  const chars = Array.from(label);

  useLayoutEffect(() => {
    const labelEl = labelRef.current;
    if (!labelEl) return;

    const fontSize = Number.parseFloat(getComputedStyle(labelEl).fontSize);
    if (!fontSize) return;

    // Ancestor transforms (the slab art scales from 0.5) shrink the measured rect.
    const scaleOf = (el: Element) => {
      let scale = 1;
      for (let n: Element | null = el; n; n = n.parentElement) {
        const transform = getComputedStyle(n).transform;
        if (transform && transform !== "none") {
          const m = new DOMMatrixReadOnly(transform);
          const s = Math.hypot(m.a, m.b);
          if (s) scale *= s;
        }
      }
      return scale || 1;
    };
    const scale = scaleOf(labelEl);

    labelEl
      .querySelectorAll<HTMLElement>("[data-char-inner]")
      .forEach((inner) => {
        const outer = inner.parentElement;
        if (!outer) return;
        const width =
          inner.getBoundingClientRect().width / scale / fontSize;
        outer.style.width = `${width}em`;
      });
  }, [label]);

  return (
    <span
      className={["wordmark", "logo-motion", className].filter(Boolean).join(" ")}
      style={style}
    >
      <AnimatedMark className="wordmark__mark" beads={beads} />
      {markOnly ? null : (
        <>
          <span className="wordmark__divider" data-divider aria-hidden="true" />
          <span className="wordmark__label" ref={labelRef}>
            <span className="dna-sr-only">{label}</span>
            <span aria-hidden="true">
              {chars.map((ch, index) => (
                <span
                  className="wordmark__char"
                  data-char
                  key={`${ch}-${index}`}
                >
                  <span className="wordmark__char-inner" data-char-inner>
                    {ch === " " ? "\u00A0" : ch}
                  </span>
                </span>
              ))}
            </span>
          </span>
        </>
      )}
    </span>
  );
}
