import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardBody,
  CardFooter,
} from '../src/components/data-display/card'
import { siteContent } from '../src/registry/content'

describe('Card component', () => {
  it('renders article element with header, body, and footer slots', () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>{siteContent.card.sampleTitle}</CardTitle>
          <CardDescription>{siteContent.card.sampleDescription}</CardDescription>
        </CardHeader>
        <CardBody>{siteContent.card.sampleBody}</CardBody>
        <CardFooter>
          <button type="button">{siteContent.card.sampleAction}</button>
        </CardFooter>
      </Card>,
    )

    const card = screen.getByRole('article')
    expect(card).toHaveClass('bg-bg', 'border', 'border-border', 'rounded-lg', 'p-6', 'shadow-sm')

    const title = screen.getByRole('heading', { name: siteContent.card.sampleTitle })
    expect(title).toHaveClass('text-lg', 'font-semibold', 'text-text')

    const description = screen.getByText(siteContent.card.sampleDescription)
    expect(description).toHaveClass('text-sm', 'text-text-muted')

    const action = screen.getByRole('button', { name: siteContent.card.sampleAction })
    expect(action.parentElement).toHaveClass(
      'border-t',
      'border-border',
      'pt-4',
      'flex',
      'items-center',
      'justify-end',
    )
  })

  it('supports interactive variant with hover shadow and pointer cursor', () => {
    render(
      <Card variant="interactive" as="section" aria-label="Interactive card">
        <CardBody>{siteContent.card.sampleBody}</CardBody>
      </Card>,
    )

    const card = screen.getByRole('region', { name: 'Interactive card' })
    expect(card).toHaveClass('hover:shadow-md', 'cursor-pointer')
  })

  it('renders link on the title rather than wrapping the entire card', () => {
    render(
      <Card variant="interactive">
        <CardHeader>
          <CardTitle href="/components/button">{siteContent.card.sampleTitle}</CardTitle>
        </CardHeader>
        <CardBody>{siteContent.card.sampleBody}</CardBody>
      </Card>,
    )

    const link = screen.getByRole('link', { name: siteContent.card.sampleTitle })
    expect(link).toHaveAttribute('href', '/components/button')
    expect(screen.getByRole('article').tagName).toBe('ARTICLE')
  })
})

