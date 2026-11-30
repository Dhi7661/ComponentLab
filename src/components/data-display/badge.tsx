import * as React from 'react'
import { cn } from '../../utils/cn'
import type { StatusTone } from '../../types'

export type BadgeTone = 'neutral' | 'primary' | StatusTone

const badgeTones: Record<BadgeTone, string> = {
  neutral: 'bg-muted text-text',
  primary: 'bg-primary/10 text-primary',
  success: 'bg-success/10 text-success-text',
  warning: 'bg-warning/10 text-warning-text',
  danger: 'bg-danger/10 text-danger-text',
  info: 'bg-info/10 text-info-text',
}

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone
  dot?: boolean
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ tone = 'neutral', dot = false, className, children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center gap-1.5 h-5 px-2 text-xs font-medium rounded-full whitespace-nowrap select-none',
          badgeTones[tone],
          className,
        )}
        {...props}
      >
        {dot && (
          <span
            data-testid="badge-dot"
            className="w-1.5 h-1.5 rounded-full bg-current shrink-0"
            aria-hidden="true"
          />
        )}
        {children}
      </span>
    )
  },
)

Badge.displayName = 'Badge'

