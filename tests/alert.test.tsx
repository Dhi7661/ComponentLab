import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { Alert, type AlertTone } from '../src/components/feedback/alert'
import { siteContent } from '../src/registry/content'

describe('Alert component', () => {
  it.each<[AlertTone, 'status' | 'alert', string]>([
    ['info', 'status', 'border-info'],
    ['success', 'status', 'border-success'],
    ['warning', 'alert', 'border-warning'],
    ['error', 'alert', 'border-danger'],
  ])('renders %s tone with role="%s" and %s border', (tone, expectedRole, expectedBorder) => {
    render(
      <Alert
        tone={tone}
        title={siteContent.alert.sampleTitle}
        description={siteContent.alert.sampleDescription}
      />,
    )

    const alertEl = screen.getByRole(expectedRole)
    expect(alertEl).toBeInTheDocument()
    expect(alertEl).toHaveClass('p-4', 'rounded-md', 'border', expectedBorder)
    expect(screen.getByText(siteContent.alert.sampleTitle)).toHaveClass('text-sm', 'font-semibold')
    expect(screen.getByText(siteContent.alert.sampleDescription)).toHaveClass('text-sm')
  })

  it('calls onDismiss when dismiss button is clicked', () => {
    const handleDismiss = vi.fn()
    render(
      <Alert
        tone="info"
        title={siteContent.alert.sampleTitle}
        dismissible
        onDismiss={handleDismiss}
      />,
    )

    const dismissBtn = screen.getByRole('button', { name: siteContent.alert.dismiss })
    fireEvent.click(dismissBtn)
    expect(handleDismiss).toHaveBeenCalledTimes(1)
  })
})

