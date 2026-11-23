import * as React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { Select, SelectOption } from '../src/components/forms/select'
import { siteContent } from '../src/registry/content'

const options: SelectOption[] = [
  { value: 'react', label: siteContent.select.options.react },
  { value: 'vue', label: siteContent.select.options.vue },
  { value: 'svelte', label: siteContent.select.options.svelte },
]

describe('Select component', () => {
  it('renders trigger button with label, placeholder, and chevron icon', () => {
    render(
      <Select
        label={siteContent.select.label}
        placeholder={siteContent.select.placeholder}
        options={options}
      />,
    )

    const label = screen.getByText(siteContent.select.label)
    const trigger = screen.getByRole('combobox')

    expect(label).toBeInTheDocument()
    expect(trigger).toBeInTheDocument()
    expect(trigger).toHaveTextContent(siteContent.select.placeholder)
    expect(screen.getByTestId('select-chevron-icon')).toBeInTheDocument()
    expect(trigger).toHaveClass('h-10', 'px-3', 'text-base', 'rounded-md', 'bg-bg', 'text-text')
  })

  it('opens menu and selects an option', async () => {
    const handleValueChange = vi.fn()
    render(
      <Select
        label={siteContent.select.label}
        placeholder={siteContent.select.placeholder}
        options={options}
        onValueChange={handleValueChange}
      />,
    )

    const trigger = screen.getByRole('combobox')
    fireEvent.click(trigger)

    // Verify options are in document
    const optionReact = await screen.findByRole('option', {
      name: siteContent.select.options.react,
    })
    const optionVue = screen.getByRole('option', {
      name: siteContent.select.options.vue,
    })

    expect(optionReact).toBeInTheDocument()
    expect(optionVue).toBeInTheDocument()

    // Click Vue option
    fireEvent.click(optionVue)

    expect(handleValueChange).toHaveBeenCalledWith('vue')
    await waitFor(() => {
      expect(trigger).toHaveTextContent(siteContent.select.options.vue)
    })
  })

  it('renders error message with role="alert", error icon, and sets aria-invalid="true"', () => {
    render(
      <Select
        label={siteContent.select.label}
        options={options}
        errorMessage={siteContent.select.error}
      />,
    )

    const trigger = screen.getByRole('combobox')
    const errorAlert = screen.getByRole('alert')

    expect(errorAlert).toBeInTheDocument()
    expect(errorAlert).toHaveTextContent(siteContent.select.error)
    expect(screen.getByTestId('select-error-icon')).toBeInTheDocument()
    expect(trigger).toHaveAttribute('aria-invalid', 'true')
    expect(trigger).toHaveClass('border-danger')
  })

  it('renders helper text linked via aria-describedby', () => {
    render(
      <Select
        id="framework-select"
        label={siteContent.select.label}
        helperText={siteContent.select.helper}
        options={options}
      />,
    )

    const trigger = screen.getByRole('combobox')
    const helper = screen.getByText(siteContent.select.helper)

    expect(helper).toBeInTheDocument()
    expect(helper).toHaveAttribute('id', 'framework-select-helper')
    expect(trigger).toHaveAttribute('aria-describedby', 'framework-select-helper')
  })

  it('handles disabled state', () => {
    render(
      <Select
        label={siteContent.select.label}
        options={options}
        disabled
      />,
    )

    const trigger = screen.getByRole('combobox')
    expect(trigger).toBeDisabled()
    expect(trigger).toHaveClass('bg-muted', 'opacity-60', 'cursor-not-allowed')
  })

  it('forwards ref to the trigger button', () => {
    const ref = React.createRef<HTMLButtonElement>()
    render(<Select ref={ref} options={options} />)

    expect(ref.current).toBeInstanceOf(HTMLButtonElement)
  })
})
