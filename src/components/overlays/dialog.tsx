import * as React from 'react'
import * as RadixDialog from '@radix-ui/react-dialog'
import { cn } from '../../utils/cn'
import { siteContent } from '../../registry/content'

export interface DialogProps {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  trigger?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  footer?: React.ReactNode
  children?: React.ReactNode
  className?: string
  onOpenAutoFocus?: (event: Event) => void
}

export function Dialog({
  open,
  defaultOpen,
  onOpenChange,
  trigger,
  title,
  description,
  footer,
  children,
  className,
  onOpenAutoFocus,
}: DialogProps) {
  return (
    <RadixDialog.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger && <RadixDialog.Trigger asChild>{trigger}</RadixDialog.Trigger>}

      <RadixDialog.Portal>
        <RadixDialog.Overlay
          data-testid="dialog-backdrop"
          className="fixed inset-0 z-50 bg-black/50 transition-opacity duration-150 motion-reduce:transition-none"
        />
        <RadixDialog.Content
          aria-modal="true"
          onOpenAutoFocus={onOpenAutoFocus}
          className={cn(
            'fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-[480px] -translate-x-1/2 -translate-y-1/2',
            'bg-bg border border-border rounded-lg p-6 shadow-md text-text',
            'transition-all duration-150 motion-reduce:transition-none',
            'focus-visible:outline-none',
            className,
          )}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1.5">
              <RadixDialog.Title className="text-lg font-semibold text-text">
                {title}
              </RadixDialog.Title>
              {description && (
                <RadixDialog.Description className="text-sm text-text-muted">
                  {description}
                </RadixDialog.Description>
              )}
            </div>

            <RadixDialog.Close asChild>
              <button
                type="button"
                aria-label={siteContent.dialog.close}
                className="p-1.5 rounded-md bg-transparent text-text-muted hover:bg-muted hover:text-text transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </RadixDialog.Close>
          </div>

          {children && <div className="mt-4 text-sm text-text">{children}</div>}

          {footer && (
            <div className="mt-6 flex items-center justify-end gap-2">
              {footer}
            </div>
          )}
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  )
}

