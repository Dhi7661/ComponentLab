import * as React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { useFocusTrap } from '../src/hooks/use-focus-trap'
import { useToast } from '../src/components/feedback/toast-context'
import { cn } from '../src/utils/cn'

function CustomTrapHarness({
  active,
  restoreFocus = true,
  useInitialRef = false,
  empty = false,
}: {
  active: boolean
  restoreFocus?: boolean
  useInitialRef?: boolean
  empty?: boolean
}) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const initialFocusRef = React.useRef<HTMLButtonElement>(null)

  useFocusTrap(containerRef, {
    active,
    restoreFocus,
    initialFocusRef: useInitialRef ? initialFocusRef : undefined,
  })

  return (
    <div>
      <button type="button">Launcher</button>
      {active && (
        <div ref={containerRef} tabIndex={-1} data-testid="trap-box">
          {!empty && (
            <>
              <button type="button">One</button>
              <button ref={initialFocusRef} type="button">
                Two
              </button>
            </>
          )}
        </div>
      )}
    </div>
  )
}

function InvalidToastCaller() {
  useToast()
  return null
}

describe('Hooks and utilities unit tests', () => {
  it('useFocusTrap respects initialFocusRef and restoreFocus=false', () => {
    const { rerender } = render(
      <CustomTrapHarness active={false} restoreFocus={false} useInitialRef={true} />,
    )

    const launcher = screen.getByRole('button', { name: 'Launcher' })
    launcher.focus()

    rerender(<CustomTrapHarness active={true} restoreFocus={false} useInitialRef={true} />)
    expect(screen.getByRole('button', { name: 'Two' })).toHaveFocus()

    rerender(<CustomTrapHarness active={false} restoreFocus={false} useInitialRef={true} />)
    expect(launcher).not.toHaveFocus()
  })

  it('useFocusTrap handles containers with no focusable children safely', () => {
    render(<CustomTrapHarness active={true} empty={true} />)
    const box = screen.getByTestId('trap-box')
    expect(box).toHaveFocus()
    fireEvent.keyDown(document, { key: 'Tab' })
    expect(box).toHaveFocus()
  })

  it('useToast throws a descriptive error when used outside ToastProvider', () => {
    expect(() => render(<InvalidToastCaller />)).toThrow(
      'useToast must be used within a ToastProvider',
    )
  })

  it('cn merges Tailwind utility classes and resolves conflicts', () => {
    const isDanger = false
    expect(cn('px-2 py-1', 'px-4')).toBe('py-1 px-4')
    expect(cn('bg-primary', isDanger && 'bg-danger', undefined)).toBe('bg-primary')
  })
})

