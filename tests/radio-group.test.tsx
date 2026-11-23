import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { RadioGroup, RadioOption } from '../src/components/forms/radio-group'
import { siteContent } from '../src/registry/content'

const testOptions: RadioOption[] = [
  { value: 'all', label: siteContent.radioGroup.options.all },
  { value: 'mentions', label: siteContent.radioGroup.options.mentions },
  { value: 'none', label: siteContent.radioGroup.options.none },
]

describe('RadioGroup component', () => {
  it('renders fieldset, legend, and options with 12px gap', () => {
    render(
      <RadioGroup
        label={siteContent.radioGroup.legend}
        options={testOptions}
        defaultValue="all"
      />,
    )

    const fieldset = screen.getByRole('radiogroup', { name: siteContent.radioGroup.legend })
    const legend = screen.getByText(siteContent.radioGroup.legend)

    expect(fieldset).toBeInTheDocument()
    expect(legend).toBeInTheDocument()
    expect(legend).toHaveClass('text-sm', 'font-medium', 'text-text')

    const optionsContainer = fieldset.querySelector('div')
    expect(optionsContainer).toHaveClass('flex-col', 'gap-3')

    const radios = screen.getAllByRole('radio')
    expect(radios).toHaveLength(3)
  })

  it('renders selected option with border-primary and 8px dot', () => {
    render(
      <RadioGroup
        label={siteContent.radioGroup.legend}
        options={testOptions}
        value="mentions"
        onChange={() => {}}
      />,
    )

    const selectedRadio = screen.getByRole('radio', {
      name: siteContent.radioGroup.options.mentions,
    })
    expect(selectedRadio).toBeChecked()

    const radioCircles = screen.getAllByTestId('radio-circle')
    expect(radioCircles[1]).toHaveClass('border-primary')

    const dot = screen.getByTestId('radio-dot')
    expect(dot).toBeInTheDocument()
    expect(dot).toHaveClass('w-2', 'h-2', 'rounded-full', 'bg-primary')
  })

  it('selects option on click and calls onChange', () => {
    const handleChange = vi.fn()
    render(
      <RadioGroup
        label={siteContent.radioGroup.legend}
        options={testOptions}
        onChange={handleChange}
      />,
    )

    const mentionsRadio = screen.getByRole('radio', {
      name: siteContent.radioGroup.options.mentions,
    })
    expect(mentionsRadio).not.toBeChecked()

    fireEvent.click(mentionsRadio)
    expect(handleChange).toHaveBeenCalledWith('mentions')
    expect(mentionsRadio).toBeChecked()
  })

  it('navigates with ArrowDown and ArrowRight, wrapping around', () => {
    const handleChange = vi.fn()
    render(
      <RadioGroup
        label={siteContent.radioGroup.legend}
        options={testOptions}
        defaultValue="all"
        onChange={handleChange}
      />,
    )

    const radios = screen.getAllByRole('radio')
    radios[0].focus()

    // Press ArrowDown: moves from 'all' to 'mentions'
    fireEvent.keyDown(radios[0], { key: 'ArrowDown' })
    expect(handleChange).toHaveBeenCalledWith('mentions')
    expect(radios[1]).toHaveFocus()

    // Press ArrowRight: moves from 'mentions' to 'none'
    fireEvent.keyDown(radios[1], { key: 'ArrowRight' })
    expect(handleChange).toHaveBeenCalledWith('none')
    expect(radios[2]).toHaveFocus()

    // Press ArrowDown: wraps from 'none' back to 'all'
    fireEvent.keyDown(radios[2], { key: 'ArrowDown' })
    expect(handleChange).toHaveBeenCalledWith('all')
    expect(radios[0]).toHaveFocus()
  })

  it('navigates with ArrowUp and ArrowLeft, wrapping around', () => {
    const handleChange = vi.fn()
    render(
      <RadioGroup
        label={siteContent.radioGroup.legend}
        options={testOptions}
        defaultValue="all"
        onChange={handleChange}
      />,
    )

    const radios = screen.getAllByRole('radio')
    radios[0].focus()

    // Press ArrowUp: wraps from 'all' to 'none'
    fireEvent.keyDown(radios[0], { key: 'ArrowUp' })
    expect(handleChange).toHaveBeenCalledWith('none')
    expect(radios[2]).toHaveFocus()

    // Press ArrowLeft: moves from 'none' to 'mentions'
    fireEvent.keyDown(radios[2], { key: 'ArrowLeft' })
    expect(handleChange).toHaveBeenCalledWith('mentions')
    expect(radios[1]).toHaveFocus()
  })

  it('skips disabled options during arrow navigation', () => {
    const optionsWithDisabled: RadioOption[] = [
      { value: 'all', label: 'All' },
      { value: 'mentions', label: 'Mentions', disabled: true },
      { value: 'none', label: 'None' },
    ]

    const handleChange = vi.fn()
    render(
      <RadioGroup
        label="Preferences"
        options={optionsWithDisabled}
        defaultValue="all"
        onChange={handleChange}
      />,
    )

    const radios = screen.getAllByRole('radio')
    radios[0].focus()

    // Press ArrowDown: skips 'mentions' and moves directly to 'none'
    fireEvent.keyDown(radios[0], { key: 'ArrowDown' })
    expect(handleChange).toHaveBeenCalledWith('none')
    expect(radios[2]).toHaveFocus()
  })

  it('enforces single tab stop: only selected item has tabIndex 0', () => {
    render(
      <RadioGroup
        label={siteContent.radioGroup.legend}
        options={testOptions}
        value="mentions"
        onChange={() => {}}
      />,
    )

    const radios = screen.getAllByRole('radio')
    expect(radios[0]).toHaveAttribute('tabIndex', '-1')
    expect(radios[1]).toHaveAttribute('tabIndex', '0')
    expect(radios[2]).toHaveAttribute('tabIndex', '-1')
  })

  it('supports horizontal orientation layout', () => {
    render(
      <RadioGroup
        label={siteContent.radioGroup.legend}
        options={testOptions}
        orientation="horizontal"
      />,
    )

    const fieldset = screen.getByRole('radiogroup')
    expect(fieldset).toHaveAttribute('aria-orientation', 'horizontal')

    const optionsContainer = fieldset.querySelector('div')
    expect(optionsContainer).toHaveClass('flex-row')
  })

  it('handles group-level disabled state', () => {
    const handleChange = vi.fn()
    render(
      <RadioGroup
        label={siteContent.radioGroup.legend}
        options={testOptions}
        disabled
        onChange={handleChange}
      />,
    )

    const radios = screen.getAllByRole('radio')
    radios.forEach((radio) => {
      expect(radio).toBeDisabled()
    })

    fireEvent.click(radios[0])
    expect(handleChange).not.toHaveBeenCalled()
  })
})
