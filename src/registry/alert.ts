import type { ComponentRegistryEntry } from './schema'
import { siteContent } from './content'

export const alertEntry: ComponentRegistryEntry = {
  id: 'alert',
  name: siteContent.alert.name,
  category: 'feedback',
  description: siteContent.alert.description,
  importPath: '@/components/feedback/alert',
  exampleCode: `import { Alert } from '@/components/feedback/alert'

export function AlertExample() {
  return (
    <Alert
      tone="info"
      title="${siteContent.alert.sampleTitle}"
      description="${siteContent.alert.sampleDescription}"
    />
  )
}`,
  props: [
    {
      name: 'tone',
      type: "'info' | 'success' | 'warning' | 'error'",
      defaultValue: "'info'",
      description: 'Semantic tone controlling border, tint background, and ARIA role',
      control: {
        type: 'select',
        options: ['info', 'success', 'warning', 'error'],
      },
    },
    {
      name: 'title',
      type: 'React.ReactNode',
      required: true,
      description: 'Primary alert heading text',
      control: { type: 'text' },
    },
    {
      name: 'description',
      type: 'React.ReactNode',
      description: 'Optional supporting detail text',
      control: { type: 'text' },
    },
    {
      name: 'dismissible',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Shows a dismiss button on the right',
      control: { type: 'boolean' },
    },
    {
      name: 'onDismiss',
      type: '() => void',
      description: 'Callback fired when the dismiss button is clicked',
    },
  ],
  accessibility: {
    keyboardBehavior: ['Dismiss button is focusable via Tab and activated with Enter or Space'],
    ariaAttributes: [
      'error and warning tones use role="alert"',
      'info and success tones use role="status"',
      'aria-hidden="true" on decorative tone icons',
    ],
    contrastNotes: 'All tone borders and text meet WCAG AA contrast against 10% tinted backgrounds.',
  },
  defaultProps: {
    tone: 'info',
    title: siteContent.alert.sampleTitle,
    description: siteContent.alert.sampleDescription,
    dismissible: false,
  },
}

