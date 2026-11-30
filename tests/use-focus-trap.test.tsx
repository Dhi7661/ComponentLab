import * as React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { useFocusTrap } from '../src/hooks/use-focus-trap'

function TrapHarness({ active }: { active: boolean }) {
  const ref = React.useRef<HTMLDivElement>(null)
  useFocusTrap(ref, { active })

  return (
    <div>
      <button type="button">Outside Trigger</button>
      {active && (
        <div ref={ref} data-testid="trap-container">
          <button type="button">First</button>
          <button type="button">Middle</button>
          <button type="button">Last</button>
        </div>
      )}
    </div>
  )
}

describe('useFocusTrap', () => {
  it('moves focus to the first focusable element when activated and traps Tab / Shift+Tab', () => {
    const { rerender } = render(<TrapHarness active={false} />)
    const trigger = screen.getByRole('button', { name: 'Outside Trigger' })
    trigger.focus()
    expect(trigger).toHaveFocus()

    rerender(<TrapHarness active={true} />)
    const first = screen.getByRole('button', { name: 'First' })
    const last = screen.getByRole('button', { name: 'Last' })

    expect(first).toHaveFocus()

    // Shift+Tab from first wraps to last
    fireEvent.keyDown(document, { key: 'Shift', shiftKey: true })
    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true })
    expect(last).toHaveFocus()

    // Tab from last wraps to first
    fireEvent.keyDown(document, { key: 'Tab' })
    expect(first).toHaveFocus()

    // Deactivating restores focus to the trigger
    rerender(<TrapHarness active={false} />)
    expect(trigger).toHaveFocus()
  })
})

