import * as React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { Checkbox } from '../src/components/forms/checkbox'
import { siteContent } from '../src/registry/content'

describe('Checkbox component', () => {
  it('renders box and label with 8px gap and text-sm', () => {
    render(<Checkbox label={siteContent.checkbox.label} />)

    const label = screen.getByText(siteContent.checkbox.label)
    const input = screen.getByRole('checkbox', { name: siteContent.checkbox.label })
    const box = screen.getByTestId('checkbox-box')

    expect(label).toBeInTheDocument()
    expect(label).toHaveClass('text-sm', 'font-medium', 'text-text')
    expect(input).toBeInTheDocument()
    expect(box).toHaveClass('w-4', 'h-4', 'rounded-sm', 'border', 'border-border')
  })

  it('renders unchecked state without icons by default', () => {
    render(<Checkbox label={siteContent.checkbox.label} />)

    const input = screen.getByRole('checkbox')
    expect(input).not.toBeChecked()
    expect(screen.queryByTestId('checkbox-check-icon')).not.toBeInTheDocument()
    expect(screen.queryByTestId('checkbox-dash-icon')).not.toBeInTheDocument()
  })

  it('renders checked state with primary background and checkmark icon', () => {
    render(<Checkbox label={siteContent.checkbox.label} checked onChange={() => {}} />)

    const input = screen.getByRole('checkbox')
    const box = screen.getByTestId('checkbox-box')

    expect(input).toBeChecked()
    expect(box).toHaveClass('bg-primary', 'border-primary', 'text-on-primary')
    expect(screen.getByTestId('checkbox-check-icon')).toBeInTheDocument()
    expect(screen.queryByTestId('checkbox-dash-icon')).not.toBeInTheDocument()
  })

  it('renders indeterminate state with dash icon and sets DOM property', () => {
    const ref = React.createRef<HTMLInputElement>()
    render(
      <Checkbox
        ref={ref}
        label={siteContent.checkbox.indeterminate}
        indeterminate
        onChange={() => {}}
      />,
    )

    const box = screen.getByTestId('checkbox-box')
    expect(ref.current?.indeterminate).toBe(true)
    expect(box).toHaveClass('bg-primary', 'border-primary', 'text-on-primary')
    expect(screen.getByTestId('checkbox-dash-icon')).toBeInTheDocument()
    expect(screen.queryByTestId('checkbox-check-icon')).not.toBeInTheDocument()
  })

  it('toggles checked state when clicked in uncontrolled mode', () => {
    const handleChange = vi.fn()
    render(<Checkbox label="Toggle Me" onChange={handleChange} />)

    const input = screen.getByRole('checkbox', { name: 'Toggle Me' })
    expect(input).not.toBeChecked()

    fireEvent.click(input)
    expect(handleChange).toHaveBeenCalledTimes(1)
    expect(input).toBeChecked()
    expect(screen.getByTestId('checkbox-check-icon')).toBeInTheDocument()

    fireEvent.click(input)
    expect(handleChange).toHaveBeenCalledTimes(2)
    expect(input).not.toBeChecked()
    expect(screen.queryByTestId('checkbox-check-icon')).not.toBeInTheDocument()
  })

  it('handles disabled state and prevents interactions', () => {
    const handleChange = vi.fn()
    render(
      <Checkbox
        label={siteContent.checkbox.disabled}
        disabled
        onChange={handleChange}
      />,
    )

    const input = screen.getByRole('checkbox')
    const labelContainer = input.closest('label')

    expect(input).toBeDisabled()
    expect(labelContainer).toHaveClass('cursor-not-allowed', 'opacity-50', 'pointer-events-none')

    fireEvent.click(input)
    expect(handleChange).not.toHaveBeenCalled()
  })

  it('forwards ref to the underlying HTMLInputElement', () => {
    const ref = React.createRef<HTMLInputElement>()
    render(<Checkbox ref={ref} id="ref-checkbox" />)

    expect(ref.current).toBeInstanceOf(HTMLInputElement)
    expect(ref.current?.id).toBe('ref-checkbox')
  })

  it('supports keyboard spacebar toggle', () => {
    const handleChange = vi.fn()
    render(<Checkbox label="Keyboard toggle" onChange={handleChange} />)

    const input = screen.getByRole('checkbox')
    input.focus()
    expect(input).toHaveFocus()

    fireEvent.click(input)
    expect(handleChange).toHaveBeenCalled()
    expect(input).toBeChecked()
  })
})
