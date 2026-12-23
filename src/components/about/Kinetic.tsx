import { Fragment, type ReactNode } from 'react'

/** Splits a sentence into words. Each word is an inline-block (.ax-w) so scroll can fade and lift it. */
export function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(' ').map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          {i > 0 ? ' ' : null}
          <span className="ax-w">{word}</span>
        </Fragment>
      ))}
    </>
  )
}

/** Splits a word into letters so each can be animated on its own. */
export function Chars({ text }: { text: string }) {
  return (
    <span className="ax-w ax-chars" data-ax="chars">
      <span className="ax-sr">{text}</span>
      <span aria-hidden="true">
        {[...text].map((c, i) => (
          <span key={i} className="ax-ch">{c}</span>
        ))}
      </span>
    </span>
  )
}

/** Slot-machine word: scrolling the paragraph steps through the items (the first is repeated at the end to loop). */
export function Roll({ items }: { items: string[] }) {
  return (
    <span className="ax-w ax-roll" data-ax="roll">
      <span className="ax-sr">{items.join(', ')}</span>
      <span className="ax-roll-list" aria-hidden="true">
        {[...items, items[0]].map((t, i) => (
          <b key={i}>{t}</b>
        ))}
      </span>
    </span>
  )
}

const SCRIBBLES = {
  underline: { vb: '0 0 100 30', d: 'M2 20 C20 12 40 26 60 18 C75 12 90 22 98 16' },
  strike: { vb: '0 0 100 30', d: 'M2 16 C30 10 60 21 98 12' },
  circle: { vb: '0 0 100 50', d: 'M50 4 C20 2 3 14 5 28 C7 42 35 48 62 46 C88 44 98 30 94 18 C90 6 66 3 40 6' },
  box: { vb: '0 0 100 50', d: 'M4 7 L96 4 L97 44 L5 47 Z' },
} as const

/** A hand-drawn mark around a word. It is revealed left to right when the word scrolls into view. */
export function Scribble({ kind, children }: { kind: keyof typeof SCRIBBLES; children: ReactNode }) {
  const { vb, d } = SCRIBBLES[kind]
  return (
    <span className={`ax-w ax-sc ax-sc--${kind}`}>
      {children}
      <svg data-ax="sc" viewBox={vb} preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d={d} />
      </svg>
    </span>
  )
}

/** A dashed stitch line, for "the seam". */
export function Stitch({ children }: { children: ReactNode }) {
  return (
    <span className="ax-w ax-sc ax-sc--stitch">
      {children}
      <svg data-ax="sc" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M0 6 H100" />
      </svg>
    </span>
  )
}