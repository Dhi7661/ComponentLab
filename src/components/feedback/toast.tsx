import * as React from 'react'
import { cn } from '../../utils/cn'
import { siteContent } from '../../registry/content'
import {
  ToastContext,
  type ToastTone,
  type ToastOptions,
  type ToastItemData,
} from './toast-context'

function ToastIcon({ tone }: { tone: ToastTone }) {
  const toneColors: Record<ToastTone, string> = {
    info: 'text-info',
    success: 'text-success',
    warning: 'text-warning',
    error: 'text-danger',
  }
  const baseClass = cn('w-5 h-5 shrink-0 mt-0.5', toneColors[tone])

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

function ToastCard({
  item,
  onDismiss,
}: {
  item: ToastItemData
  onDismiss: (id: string) => void
}) {
  const [paused, setPaused] = React.useState(false)
  const remainingRef = React.useRef(item.duration)
  const startTimeRef = React.useRef<number>(Date.now())

  React.useEffect(() => {
    if (paused || item.duration <= 0) return

    startTimeRef.current = Date.now()
    const timer = window.setTimeout(() => {
      onDismiss(item.id)
    }, remainingRef.current)

    return () => {
      window.clearTimeout(timer)
      const elapsed = Date.now() - startTimeRef.current
      remainingRef.current = Math.max(0, remainingRef.current - elapsed)
    }
  }, [paused, item.id, item.duration, onDismiss])

  const isError = item.tone === 'error'

  return (
    <div
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className={cn(
        'w-full sm:w-[360px] p-4 bg-bg border border-border rounded-md shadow-md text-text',
        'flex items-start gap-3 transition-all duration-200 motion-reduce:transition-none',
      )}
    >
      <ToastIcon tone={item.tone} />
      <div className="flex-1 min-w-0 space-y-1">
        <div className="text-sm font-semibold text-text">{item.title}</div>
        {item.description && (
          <div className="text-sm text-text-muted">{item.description}</div>
        )}
      </div>
      <button
        type="button"
        onClick={() => onDismiss(item.id)}
        aria-label={siteContent.toast.close}
        className="p-1 rounded-md text-text-muted hover:bg-muted hover:text-text transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  )
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<ToastItemData[]>([])
  const counterRef = React.useRef(0)

  const dismiss = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const toast = React.useCallback((options: ToastOptions) => {
    counterRef.current += 1
    const id = `toast-${counterRef.current}`
    const newItem: ToastItemData = {
      id,
      title: options.title,
      description: options.description,
      tone: options.tone ?? 'info',
      duration: options.duration ?? 5000,
    }
    setToasts((prev) => [...prev, newItem])
    return id
  }, [])

  const visibleToasts = toasts.slice(-3)

  return (
    <ToastContext.Provider value={{ toasts, toast, dismiss }}>
      {children}
      <div
        data-testid="toast-viewport"
        aria-live="polite"
        className="fixed bottom-4 left-4 right-4 sm:bottom-6 sm:right-6 sm:left-auto z-50 flex flex-col gap-2 pointer-events-none"
      >
        {visibleToasts.map((item) => (
          <div key={item.id} className="pointer-events-auto">
            <ToastCard item={item} onDismiss={dismiss} />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

