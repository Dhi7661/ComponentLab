import type { ComponentRegistryEntry } from './schema'
import { siteContent } from './content'

export const confirmDialogEntry: ComponentRegistryEntry = {
  id: 'confirm-dialog',
  name: siteContent.confirm.name,
  category: 'overlays',
  description: siteContent.confirm.description,
  importPath: '@/components/overlays/confirm-dialog',
  exampleCode: `import { ConfirmDialog } from '@/components/overlays/confirm-dialog'
import { Button } from '@/components/buttons/button'

export function ConfirmDialogExample() {
  return (
    <ConfirmDialog
      trigger={<Button variant="destructive">${siteContent.confirm.openButton}</Button>}
      danger
    />
  )
}`,
  props: [
    {
      name: 'title',
      type: 'React.ReactNode',
      defaultValue: `'${siteContent.confirm.title}'`,
      description: 'Confirmation prompt heading',
      control: { type: 'text' },
    },
    {
      name: 'message',
      type: 'React.ReactNode',
      defaultValue: `'${siteContent.confirm.message}'`,
      description: 'Detailed confirmation message',
      control: { type: 'text' },
    },
    {
      name: 'danger',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Uses danger icon, destructive Confirm button, and focuses Cancel on open',
      control: { type: 'boolean' },
    },
    {
      name: 'showIcon',
      type: 'boolean',
      defaultValue: 'true',
      description: 'Displays the 40px status icon circle above the title',
      control: { type: 'boolean' },
    },
    {
      name: 'onConfirm',
      type: '() => void',
      description: 'Callback fired when the user clicks Confirm',
    },
    {
      name: 'onCancel',
      type: '() => void',
      description: 'Callback fired when the user cancels or presses Escape',
    },
  ],
  accessibility: {
    keyboardBehavior: [
      'When danger is true, initial focus lands on Cancel to prevent accidental destructive actions',
      'When danger is false, initial focus lands on Confirm',
      'Escape and Cancel close without triggering onConfirm and restore trigger focus',
    ],
    ariaAttributes: [
      'Built on Dialog with role="dialog" and aria-modal="true"',
      'Decorative warning/danger icon marked with aria-hidden="true"',
    ],
    contrastNotes:
      'Warning and danger icon badges use 10% tint fills with semantic foreground tokens.',
  },
  defaultProps: {
    title: siteContent.confirm.title,
    message: siteContent.confirm.message,
    danger: false,
    showIcon: true,
  },
}

