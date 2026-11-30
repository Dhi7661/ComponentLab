import type { ComponentRegistryEntry } from './schema'
import { siteContent } from './content'

export const toastEntry: ComponentRegistryEntry = {
  id: 'toast',
  name: siteContent.toast.name,
  category: 'feedback',
  description: siteContent.toast.description,
  importPath: '@/components/feedback/toast',
  exampleCode: `import { ToastProvider, useToast } from '@/components/feedback/toast'
import { Button } from '@/components/buttons/button'

export function ToastExample() {
  const { toast } = useToast()
  return (
    <Button onClick={() => toast({ title: '${siteContent.toast.sampleTitle}' })}>
      ${siteContent.toast.triggerLabel}
    </Button>
  )
}`,
  props: [
    {
      name: 'tone',
      type: "'info' | 'success' | 'warning' | 'error'",
      defaultValue: "'info'",
      description: 'Semantic tone icon and announcement urgency',
      control: {
        type: 'select',
        options: ['info', 'success', 'warning', 'error'],
      },
    },
    {
      name: 'title',
      type: 'React.ReactNode',
      required: true,
      description: 'Toast notification heading',
      control: { type: 'text' },
    },
    {
      name: 'description',
      type: 'React.ReactNode',
      description: 'Optional notification body message',
      control: { type: 'text' },
    },
    {
      name: 'duration',
      type: 'number',
      defaultValue: '5000',
      description: 'Auto-dismiss delay in milliseconds (pauses on hover and focus)',
    },
  ],
  accessibility: {
    keyboardBehavior: [
      'Close button is keyboard reachable and pauses auto-dismiss on focus',
      'Hovering also pauses the auto-dismiss timer',
    ],
    ariaAttributes: [
      'Viewport uses aria-live="polite"',
      'Error toasts use role="alert" and aria-live="assertive"',
      'Info, success, and warning toasts use role="status" and aria-live="polite"',
    ],
    contrastNotes: 'Toast card uses color-bg with color-border and shadow-md.',
  },
  defaultProps: {
    tone: 'info',
    title: siteContent.toast.sampleTitle,
    description: siteContent.toast.sampleDescription,
  },
}

