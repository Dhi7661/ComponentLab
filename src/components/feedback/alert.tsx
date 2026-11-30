import * as React from 'react'
import { cn } from '../../utils/cn'
import { siteContent } from '../../registry/content'

export type AlertTone = 'info' | 'success' | 'warning' | 'error'

const alertStyles: Record<AlertTone, string> = {
  info: 'border-info bg-info/10 text-info-text',
  success: 'border-success bg-success/10 text-success-text',
  warning: 'border-warning bg-warning/10 text-warning-text',
  error: 'border-danger bg-danger/10 text-danger-text',
}

function AlertIcon({ tone }: { tone: AlertTone }) {
  const baseClass = 'w-5 h-5 shrink-0 mt-0.5'
  if (tone === 'success') {
    return (
      <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  }
  if (tone === 'warning') {
    return (
      <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    )
  }
  if (tone === 'error') {
    return (
      <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  }
  return (
    <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  )
}

export interface AlertProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  tone?: AlertTone
  title: React.ReactNode
  description?: React.ReactNode
  dismissible?: boolean
  onDismiss?: () => void
}

export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  (
    {
      tone = 'info',
      title,
      description,
      dismissible = false,
      onDismiss,
      className,
      ...props
    },
    ref,
  ) => {
    const role = tone === 'error' || tone === 'warning' ? 'alert' : 'status'

    return (
      <div
        ref={ref}
        role={role}
        className={cn(
          'flex items-start gap-3 p-4 rounded-md border',
          alertStyles[tone],
          className,
        )}
        {...props}
      >
        <AlertIcon tone={tone} />
        <div className="flex-1 min-w-0 space-y-1">
          <div className="text-sm font-semibold">{title}</div>
          {description && <div className="text-sm text-text">{description}</div>}
        </div>
        {dismissible && (
          <button
            type="button"
            onClick={onDismiss}
            aria-label={siteContent.alert.dismiss}
            className="p-1 rounded-md text-current hover:bg-muted transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    )
  },
)

Alert.displayName = 'Alert'

