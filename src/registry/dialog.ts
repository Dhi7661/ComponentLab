import type { ComponentRegistryEntry } from './schema'
import { siteContent } from './content'

export const dialogEntry: ComponentRegistryEntry = {
  id: 'dialog',
  name: siteContent.dialog.name,
  category: 'overlays',
  description: siteContent.dialog.description,
  importPath: '@/components/overlays/dialog',
  exampleCode: `import { Dialog } from '@/components/overlays/dialog'
import { Button } from '@/components/buttons/button'

export function DialogExample() {
  return (
    <Dialog
      trigger={<Button>${siteContent.dialog.openButton}</Button>}
      title="${siteContent.dialog.sampleTitle}"
      description="${siteContent.dialog.sampleDescription}"
    >
      <p>${siteContent.dialog.sampleBody}</p>
    </Dialog>
  )
}`,
  props: [
    {
      name: 'title',
      type: 'React.ReactNode',
      required: true,
      description: 'Accessible heading rendered at the top of the dialog panel',
      control: { type: 'text' },
    },
    {
      name: 'description',
      type: 'React.ReactNode',
      description: 'Optional muted description rendered beneath the title',
      control: { type: 'text' },
    },
    {
      name: 'open',
      type: 'boolean',
      description: 'Controlled open state of the dialog',
    },
    {
      name: 'onOpenChange',
      type: '(open: boolean) => void',
      description: 'Callback fired when the open state changes',
    },
    {
      name: 'trigger',
      type: 'React.ReactNode',
      description: 'Interactive element that opens the dialog on click',
    },
    {
      name: 'footer',
      type: 'React.ReactNode',
      description: 'Right-aligned action buttons rendered in the dialog footer',
    },
  ],
  accessibility: {
    keyboardBehavior: [
      'Tab / Shift+Tab: cycles focus exclusively within the open dialog',
      'Escape: closes the dialog and returns focus to the trigger',
    ],
    ariaAttributes: [
      'role="dialog" and aria-modal="true"',
      'aria-labelledby and aria-describedby linked to title and description',
    ],
    contrastNotes:
      'Backdrop uses 50% black scrim; dialog panel uses color-bg with color-border and shadow-md.',
  },
  defaultProps: {
    title: siteContent.dialog.sampleTitle,
    description: siteContent.dialog.sampleDescription,
  },
}

