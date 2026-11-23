import * as React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { Input } from '../src/components/forms/input'
import { siteContent } from '../src/registry/content'

describe('Input component', () => {
  it('renders input with placeholder and value', () => {
    render(
      <Input
        placeholder={siteContent.input.placeholder}
        defaultValue="test@example.com"
      />,
    )

    const input = screen.getByPlaceholderText(siteContent.input.placeholder)
    expect(input).toBeInTheDocument()
    expect(input).toHaveValue('test@example.com')
    expect(input).toHaveClass('h-10', 'px-3', 'text-base', 'rounded-md', 'bg-bg', 'text-text')
  })

  it('renders label linked with htmlFor matching input id', () => {
    render(
      <Input
        id="custom-input-id"
        label={siteContent.input.label}
        placeholder={siteContent.input.placeholder}
      />,
    )

    const label = screen.getByText(siteContent.input.label)
    const input = screen.getByLabelText(siteContent.input.label)

    expect(label).toBeInTheDocument()
    expect(label).toHaveAttribute('for', 'custom-input-id')
    expect(input).toHaveAttribute('id', 'custom-input-id')
  })

  it('generates unique id and links label when no id is provided', () => {
    render(
      <Input
        label={siteContent.input.label}
        placeholder={siteContent.input.placeholder}
      />,
    )

    const label = screen.getByText(siteContent.input.label)
    const input = screen.getByLabelText(siteContent.input.label)

    expect(label.getAttribute('for')).toBeTruthy()
    expect(input.getAttribute('id')).toBe(label.getAttribute('for'))
  })

  it('renders helper text linked via aria-describedby', () => {
    render(
      <Input
        id="email-field"
        label={siteContent.input.label}
        helperText={siteContent.input.helper}
      />,
    )

    const input = screen.getByLabelText(siteContent.input.label)
    const helper = screen.getByText(siteContent.input.helper)

    expect(helper).toBeInTheDocument()
    expect(helper).toHaveAttribute('id', 'email-field-helper')
    expect(input).toHaveAttribute('aria-describedby', 'email-field-helper')
    expect(input).not.toHaveAttribute('aria-invalid')
  })

  it('renders error message with role="alert", icon, and sets aria-invalid="true"', () => {
    render(
      <Input
        id="email-error-field"
        label={siteContent.input.label}
        errorMessage={siteContent.input.error}
      />,
    )

    const input = screen.getByLabelText(siteContent.input.label)
    const errorAlert = screen.getByRole('alert')

    expect(errorAlert).toBeInTheDocument()
    expect(errorAlert).toHaveTextContent(siteContent.input.error)
    expect(errorAlert).toHaveAttribute('id', 'email-error-field-error')

    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAttribute('aria-describedby', 'email-error-field-error')
    expect(input).toHaveClass('border-danger')
    expect(screen.getByTestId('input-error-icon')).toBeInTheDocument()
  })

  it('includes both error and helper in aria-describedby when both provided', () => {
    render(
      <Input
        id="both-field"
        label={siteContent.input.label}
        helperText={siteContent.input.helper}
        errorMessage={siteContent.input.error}
      />,
    )

    const input = screen.getByLabelText(siteContent.input.label)
    expect(input).toHaveAttribute(
      'aria-describedby',
      'both-field-error both-field-helper',
    )
  })

  it('renders disabled state with appropriate attributes and styling', () => {
    render(
      <Input
        label={siteContent.input.label}
        disabled
      />,
    )

    const input = screen.getByLabelText(siteContent.input.label)
    expect(input).toBeDisabled()
    expect(input).toHaveClass('bg-muted', 'opacity-60', 'cursor-not-allowed')
  })

  it('forwards ref to the underlying HTMLInputElement', () => {
    const ref = React.createRef<HTMLInputElement>()
    render(<Input ref={ref} placeholder="ref input" />)

    expect(ref.current).toBeInstanceOf(HTMLInputElement)
    expect(ref.current?.placeholder).toBe('ref input')
  })

  it('handles user input and triggers onChange event', () => {
    const handleChange = vi.fn()
    render(<Input label="Type here" onChange={handleChange} />)

    const input = screen.getByLabelText('Type here')
    fireEvent.change(input, { target: { value: 'Hello world' } })

    expect(handleChange).toHaveBeenCalledTimes(1)
    expect(input).toHaveValue('Hello world')
  })
})
