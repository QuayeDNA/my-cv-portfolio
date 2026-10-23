import { Children } from 'react'
import type { ReactNode } from 'react'

export function StackScroll({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={className ? `stack-scroll ${className}` : 'stack-scroll'}>
      {Children.map(children, (child, index) =>
        child == null ? null : (
          <div className="stack-card" style={{ zIndex: index + 1 }}>
            {child}
          </div>
        ),
      )}
    </div>
  )
}
