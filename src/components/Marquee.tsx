import { Fragment } from 'react'
import type { CSSProperties } from 'react'

type MarqueeProps = {
  stock: string
  ink: string
  text: string
}

const REPEATS = 14

export function Marquee({ stock, ink, text }: MarqueeProps) {
  return (
    <div
      className="mq"
      style={{ '--ms': stock, '--mc': ink } as CSSProperties}
      aria-hidden="true"
    >
      <div className="mt">
        {Array.from({ length: REPEATS }, (_, index) => (
          <Fragment key={index}>
            <span>{text}</span>
            <i />
          </Fragment>
        ))}
      </div>
    </div>
  )
}
