import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import { Tooltip } from '../src/components/feedback/tooltip'
import { Button } from '../src/components/buttons/button'
import { siteContent } from '../src/registry/content'

describe('Tooltip component', () => {
  it('shows tooltip on keyboard focus and hides on Escape', async () => {
    const user = userEvent.setup()
    render(
      <Tooltip content={siteContent.tooltip.sampleContent} delayDuration={0}>
        <Button>{siteContent.tooltip.triggerLabel}</Button>
      </Tooltip>,
    )

    const trigger = screen.getByRole('button', { name: siteContent.tooltip.triggerLabel })
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()

    await user.tab()
    expect(trigger).toHaveFocus()

    const tooltip = await screen.findByRole('tooltip')
    expect(tooltip).toBeInTheDocument()
    expect(tooltip).toHaveTextContent(siteContent.tooltip.sampleContent)
    expect(trigger).toHaveAttribute('aria-describedby')

    await user.keyboard('{Escape}')
    await waitFor(() => {
      expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
    })
  })
})

