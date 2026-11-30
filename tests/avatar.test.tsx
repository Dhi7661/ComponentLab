import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Avatar } from '../src/components/data-display/avatar'
import { siteContent } from '../src/registry/content'
import type { Size } from '../src/types'

describe('Avatar component', () => {
  it('renders image with alt text and object-cover inside circular container', () => {
    render(
      <Avatar
        src="https://example.com/avatar.png"
        alt={siteContent.avatar.sampleName}
      />,
    )

    const img = screen.getByRole('img', { name: siteContent.avatar.sampleName })
    expect(img).toBeInTheDocument()
    expect(img).toHaveAttribute('src', 'https://example.com/avatar.png')
    expect(img).toHaveAttribute('alt', siteContent.avatar.sampleName)
    expect(img).toHaveClass('object-cover', 'w-full', 'h-full')
    expect(img.parentElement).toHaveClass('rounded-full')
  })

  it('renders initials fallback with aria-label when src is omitted', () => {
    render(<Avatar alt={siteContent.avatar.sampleName} name={siteContent.avatar.sampleName} />)

    const fallback = screen.getByRole('img', { name: siteContent.avatar.sampleName })
    expect(fallback).toBeInTheDocument()
    expect(fallback).toHaveTextContent('AL')
    expect(fallback).toHaveClass('bg-secondary', 'text-on-secondary', 'font-semibold', 'rounded-full')
  })

  it('falls back to initials when image fails to load', () => {
    render(
      <Avatar
        src="https://example.com/broken.png"
        alt={siteContent.avatar.sampleName}
        name={siteContent.avatar.sampleName}
      />,
    )

    const img = screen.getByRole('img', { name: siteContent.avatar.sampleName })
    fireEvent.error(img)

    const fallback = screen.getByRole('img', { name: siteContent.avatar.sampleName })
    expect(fallback.tagName).toBe('DIV')
    expect(fallback).toHaveTextContent('AL')
  })

  it.each<[Size, string[]]>([
    ['sm', ['w-8', 'h-8', 'text-xs']],
    ['md', ['w-10', 'h-10', 'text-sm']],
    ['lg', ['w-14', 'h-14', 'text-lg']],
  ])('applies %s size classes', (size, expectedClasses) => {
    render(<Avatar alt={siteContent.avatar.sampleName} size={size} />)
    const avatar = screen.getByRole('img', { name: siteContent.avatar.sampleName })
    expect(avatar).toHaveClass(...expectedClasses)
  })
})

