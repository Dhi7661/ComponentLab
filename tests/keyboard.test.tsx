import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { Dialog, ConfirmDialog, Button, RadioGroup, Select } from '../src'
import { siteContent } from '../src/registry/content'

describe('Keyboard-only tests for overlays and forms', () => {
  it('navigates Dialog using only keyboard (Enter to open, Tab within, Escape to close)', async () => {
    const user = userEvent.setup()
    render(
      <Dialog
        trigger={<Button>{siteContent.dialog.openButton}</Button>}
        title={siteContent.dialog.sampleTitle}
        footer={
          <>
            <Button variant="outline">{siteContent.dialog.cancelAction}</Button>
            <Button variant="primary">{siteContent.dialog.saveAction}</Button>
          </>
        }
      >
        <p>{siteContent.dialog.sampleBody}</p>
      </Dialog>,
    )

    await user.tab()
    const trigger = screen.getByRole('button', { name: siteContent.dialog.openButton })
    expect(trigger).toHaveFocus()

    await user.keyboard('{Enter}')
    expect(await screen.findByRole('dialog')).toBeInTheDocument()

    // Focus stays inside dialog across Tabs
    await user.tab()
    await user.tab()
    await user.tab()
    const dialog = screen.getByRole('dialog')
    expect(dialog.contains(document.activeElement)).toBe(true)

    // Escape closes dialog and restores focus to trigger
    await user.keyboard('{Escape}')
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })
    expect(trigger).toHaveFocus()
  })

  it('ConfirmDialog keyboard-only flow does not confirm when Escape is pressed', async () => {
    const user = userEvent.setup()
    const onConfirm = vi.fn()
    render(
      <ConfirmDialog
        trigger={<Button variant="destructive">{siteContent.confirm.openButton}</Button>}
        danger
        onConfirm={onConfirm}
      />,
    )

    await user.tab()
    await user.keyboard(' ')
    const cancelBtn = await screen.findByRole('button', { name: siteContent.confirm.cancel })
    expect(cancelBtn).toHaveFocus()

    await user.keyboard('{Escape}')
    expect(onConfirm).not.toHaveBeenCalled()
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })
  })

  it('navigates RadioGroup and Select with keyboard only', async () => {
    const user = userEvent.setup()
    const onSelectChange = vi.fn()

    render(
      <div>
        <RadioGroup
          label={siteContent.radioGroup.legend}
          defaultValue="all"
          options={[
            { value: 'all', label: siteContent.radioGroup.options.all },
            { value: 'mentions', label: siteContent.radioGroup.options.mentions },
          ]}
        />
        <Select
          label={siteContent.select.label}
          placeholder={siteContent.select.placeholder}
          onValueChange={onSelectChange}
          options={[
            { value: 'react', label: siteContent.select.options.react },
            { value: 'vue', label: siteContent.select.options.vue },
          ]}
        />
      </div>,
    )

    await user.tab()
    expect(screen.getByRole('radio', { name: siteContent.radioGroup.options.all })).toHaveFocus()
    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('radio', { name: siteContent.radioGroup.options.mentions })).toBeChecked()

    await user.tab()
    const selectTrigger = screen.getByRole('combobox')
    expect(selectTrigger).toHaveFocus()

    await user.keyboard('{ArrowDown}')
    const reactOption = await screen.findByRole('option', { name: siteContent.select.options.react })
    expect(reactOption).toBeInTheDocument()

    await user.keyboard('{Escape}')
    await waitFor(() => {
      expect(screen.queryByRole('option', { name: siteContent.select.options.react })).not.toBeInTheDocument()
    })
    expect(selectTrigger).toHaveFocus()
  })
})

