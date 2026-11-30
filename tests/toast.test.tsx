import { render, screen, fireEvent, act } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { ToastProvider } from '../src/components/feedback/toast'
import { useToast } from '../src/components/feedback/toast-context'
import { siteContent } from '../src/registry/content'

function ToastHarness() {
  const { toast } = useToast()

  return (
    <div>
      <button
        type="button"
        onClick={() =>
          toast({
            title: siteContent.toast.sampleTitle,
            description: siteContent.toast.sampleDescription,
            tone: 'info',
          })
        }
      >
        Show Info Toast
      </button>
      <button
        type="button"
        onClick={() =>
          toast({
            title: 'Error occurred',
            tone: 'error',
          })
        }
      >
        Show Error Toast
      </button>
    </div>
  )
}

describe('ToastProvider and useToast', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('announces info toasts with aria-live="polite" and error toasts with aria-live="assertive"', () => {
    render(
      <ToastProvider>
        <ToastHarness />
      </ToastProvider>,
    )

    const viewport = screen.getByTestId('toast-viewport')
    expect(viewport).toHaveAttribute('aria-live', 'polite')

    fireEvent.click(screen.getByRole('button', { name: 'Show Info Toast' }))
    const statusToast = screen.getByRole('status')
    expect(statusToast).toHaveAttribute('aria-live', 'polite')
    expect(statusToast).toHaveTextContent(siteContent.toast.sampleTitle)

    fireEvent.click(screen.getByRole('button', { name: 'Show Error Toast' }))
    const alertToast = screen.getByRole('alert')
    expect(alertToast).toHaveAttribute('aria-live', 'assertive')
    expect(alertToast).toHaveTextContent('Error occurred')
  })

  it('auto-dismisses after 5 seconds and pauses on hover', () => {
    render(
      <ToastProvider>
        <ToastHarness />
      </ToastProvider>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Show Info Toast' }))
    const toastEl = screen.getByRole('status')
    expect(toastEl).toBeInTheDocument()

    // Hover pauses timer
    fireEvent.mouseEnter(toastEl)
    act(() => {
      vi.advanceTimersByTime(6000)
    })
    expect(screen.getByRole('status')).toBeInTheDocument()

    // Mouse leave resumes timer and dismisses after remaining duration
    fireEvent.mouseLeave(toastEl)
    act(() => {
      vi.advanceTimersByTime(5000)
    })
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('caps visible toasts at 3 and supports manual close', () => {
    render(
      <ToastProvider>
        <ToastHarness />
      </ToastProvider>,
    )

    const infoBtn = screen.getByRole('button', { name: 'Show Info Toast' })
    fireEvent.click(infoBtn)
    fireEvent.click(infoBtn)
    fireEvent.click(infoBtn)
    fireEvent.click(infoBtn)

    expect(screen.getAllByRole('status')).toHaveLength(3)

    // Closing one visible toast brings the 4th queued toast into view (still 3 visible)
    fireEvent.click(screen.getAllByRole('button', { name: siteContent.toast.close })[0])
    expect(screen.getAllByRole('status')).toHaveLength(3)

    // Closing another leaves 2 visible
    fireEvent.click(screen.getAllByRole('button', { name: siteContent.toast.close })[0])
    expect(screen.getAllByRole('status')).toHaveLength(2)
  })
})
