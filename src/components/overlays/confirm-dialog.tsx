import * as React from 'react'
import { Dialog } from './dialog'
import { Button } from '../buttons/button'
import { siteContent } from '../../registry/content'

export interface ConfirmDialogProps {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  trigger?: React.ReactNode
  title?: React.ReactNode
  message?: React.ReactNode
  confirmLabel?: string
  cancelLabel?: string
  danger?: boolean
  showIcon?: boolean
  onConfirm?: () => void
  onCancel?: () => void
}

export function ConfirmDialog({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  trigger,
  title = siteContent.confirm.title,
  message = siteContent.confirm.message,
  confirmLabel = siteContent.confirm.confirm,
  cancelLabel = siteContent.confirm.cancel,
  danger = false,
  showIcon = true,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const isControlled = controlledOpen !== undefined
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const open = isControlled ? controlledOpen : internalOpen

  const cancelRef = React.useRef<HTMLButtonElement>(null)
  const confirmRef = React.useRef<HTMLButtonElement>(null)

  const handleOpenChange = (nextOpen: boolean) => {
    if (!isControlled) {
      setInternalOpen(nextOpen)
    }
    if (!nextOpen) {
      onCancel?.()
    }
    onOpenChange?.(nextOpen)
  }

  const handleCancel = () => {
    if (!isControlled) {
      setInternalOpen(false)
    }
    onCancel?.()
    onOpenChange?.(false)
  }

  const handleConfirm = () => {
    if (!isControlled) {
      setInternalOpen(false)
    }
    onConfirm?.()
    onOpenChange?.(false)
  }

  const handleOpenAutoFocus = (event: Event) => {
    event.preventDefault()
    if (danger) {
      cancelRef.current?.focus()
    } else {
      confirmRef.current?.focus()
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={handleOpenChange}
      trigger={trigger}
      title={title}
      description={message}
      className="max-w-[400px]"
      onOpenAutoFocus={handleOpenAutoFocus}
      footer={
        <>
          <Button ref={cancelRef} variant="outline" onClick={handleCancel}>
            {cancelLabel}
          </Button>
          <Button
            ref={confirmRef}
            variant={danger ? 'destructive' : 'primary'}
            onClick={handleConfirm}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      {showIcon && (
        <div
          data-testid="confirm-dialog-icon"
          className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
            danger ? 'bg-danger/10 text-danger' : 'bg-warning/10 text-warning'
          }`}
          aria-hidden="true"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>
      )}
    </Dialog>
  )
}

