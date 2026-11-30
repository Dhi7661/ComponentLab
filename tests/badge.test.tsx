import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Badge, type BadgeTone } from '../src/components/data-display/badge'
import { siteContent } from '../src/registry/content'

describe('Badge component', () => {
  it('renders pill shape with height 20px, padding-x 8px, text-xs, weight 500, and radius-full', () => {
    render(<Badge>{siteContent.badge.tones.neutral}</Badge>)

    const badge = screen.getByText(siteContent.badge.tones.neutral)
    expect(badge).toBeInTheDocument()
    expect(badge).toHaveClass('h-5', 'px-2', 'text-xs', 'font-medium', 'rounded-full')
  })

  it.each<[BadgeTone, string, string]>([
    ['neutral', 'bg-muted', 'text-text'],
    ['primary', 'bg-primary/10', 'text-primary'],
    ['success', 'bg-success/10', 'text-success-text'],
    ['warning', 'bg-warning/10', 'text-warning-text'],
    ['danger', 'bg-danger/10', 'text-danger-text'],
    ['info', 'bg-info/10', 'text-info-text'],
  ])('applies %s tone token classes', (tone, expectedBg, expectedText) => {
    render(<Badge tone={tone}>{tone}</Badge>)
    const badge = screen.getByText(tone)
    expect(badge).toHaveClass(expectedBg, expectedText)
  })

  it('renders optional leading dot with aria-hidden="true"', () => {
    const { rerender } = render(<Badge tone="success">Active</Badge>)
    expect(screen.queryByTestId('badge-dot')).not.toBeInTheDocument()

    rerender(
      <Badge tone="success" dot>
        Active
      </Badge>,
    )
    const dot = screen.getByTestId('badge-dot')
    expect(dot).toBeInTheDocument()
    expect(dot).toHaveAttribute('aria-hidden', 'true')
  })
})

