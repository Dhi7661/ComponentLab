import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { Dialog } from '../src/components/overlays/dialog'
import { ConfirmDialog } from '../src/components/overlays/confirm-dialog'
import { Button } from '../src/components/buttons/button'
import { siteContent } from '../src/registry/content'

describe('Dialog and ConfirmDialog components', () => {
  it('opens Dialog from trigger, exposes aria attributes, closes on Escape, and returns focus to trigger', async () => {
    const user = userEvent.setup()
    render(
      <Dialog
        trigger={<Button>{siteContent.dialog.openButton}</Button>}
        title={siteContent.dialog.sampleTitle}
        description={siteContent.dialog.sampleDescription}
      >
        <p>{siteContent.dialog.sampleBody}</p>
      </Dialog>,
    )

    const trigger = screen.getByRole('button', { name: siteContent.dialog.openButton })
    await user.click(trigger)

    const dialog = await screen.findByRole('dialog')
    expect(dialog).toBeInTheDocument()
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(screen.getByText(siteContent.dialog.sampleTitle)).toBeInTheDocument()
    expect(screen.getByText(siteContent.dialog.sampleDescription)).toBeInTheDocument()
    expect(screen.getByText(siteContent.dialog.sampleBody)).toBeInTheDocument()

    // Escape closes dialog and returns focus to trigger
    await user.keyboard('{Escape}')
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })
    expect(trigger).toHaveFocus()
  })

  it('closes Dialog via close button and returns focus to trigger', async () => {
    const user = userEvent.setup()
    render(
      <Dialog
        trigger={<Button>{siteContent.dialog.openButton}</Button>}
        title={siteContent.dialog.sampleTitle}
      >
        <p>{siteContent.dialog.sampleBody}</p>
      </Dialog>,
    )

    const trigger = screen.getByRole('button', { name: siteContent.dialog.openButton })
    await user.click(trigger)

    const closeButton = await screen.findByRole('button', { name: siteContent.dialog.close })
    await user.click(closeButton)

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })
    expect(trigger).toHaveFocus()
  })

  it('focuses Confirm by default on ConfirmDialog and calls onConfirm', async () => {
    const user = userEvent.setup()
    const handleConfirm = vi.fn()
    const handleCancel = vi.fn()

    render(
      <ConfirmDialog
        trigger={<Button>{siteContent.confirm.openButton}</Button>}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      />,
    )

    const trigger = screen.getByRole('button', { name: siteContent.confirm.openButton })
    await user.click(trigger)

    const confirmBtn = await screen.findByRole('button', { name: siteContent.confirm.confirm })
    expect(confirmBtn).toHaveFocus()
    expect(screen.getByTestId('confirm-dialog-icon')).toHaveClass('bg-warning/10', 'text-warning')

    await user.click(confirmBtn)
    expect(handleConfirm).toHaveBeenCalledTimes(1)
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })
  })

  it('focuses Cancel when danger is true and closes without confirming on Cancel/Escape', async () => {
    const user = userEvent.setup()
    const handleConfirm = vi.fn()
    const handleCancel = vi.fn()

    render(
      <ConfirmDialog
        trigger={<Button>{siteContent.confirm.openButton}</Button>}
        danger
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      />,
    )

    const trigger = screen.getByRole('button', { name: siteContent.confirm.openButton })
    await user.click(trigger)

    const cancelBtn = await screen.findByRole('button', { name: siteContent.confirm.cancel })
    const confirmBtn = screen.getByRole('button', { name: siteContent.confirm.confirm })

    expect(cancelBtn).toHaveFocus()
    expect(confirmBtn).toHaveClass('bg-danger')
    expect(screen.getByTestId('confirm-dialog-icon')).toHaveClass('bg-danger/10', 'text-danger')

    await user.click(cancelBtn)
    expect(handleConfirm).not.toHaveBeenCalled()
    expect(handleCancel).toHaveBeenCalledTimes(1)
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })
    expect(trigger).toHaveFocus()
  })
})

