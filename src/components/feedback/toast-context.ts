import * as React from 'react'

export type ToastTone = 'info' | 'success' | 'warning' | 'error'

export interface ToastOptions {
  title: React.ReactNode
  description?: React.ReactNode
  tone?: ToastTone
  duration?: number
}

export interface ToastItemData extends ToastOptions {
  id: string
  tone: ToastTone
  duration: number
}

export interface ToastContextValue {
  toasts: ToastItemData[]
  toast: (options: ToastOptions) => string
  dismiss: (id: string) => void
}

export const ToastContext = React.createContext<ToastContextValue | null>(null)

export function useToast(): ToastContextValue {
  const ctx = React.useContext(ToastContext)
  if (!ctx) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return ctx
}
