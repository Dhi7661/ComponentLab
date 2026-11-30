import type { ComponentRegistryEntry } from './schema'
import { siteContent } from './content'

export const badgeEntry: ComponentRegistryEntry = {
  id: 'badge',
  name: siteContent.badge.name,
  category: 'data-display',
  description: siteContent.badge.description,
  importPath: '@/components/data-display/badge',
  exampleCode: `import { Badge } from '@/components/data-display/badge'

export function BadgeExample() {
  return (
    <Badge tone="primary" dot>
      ${siteContent.badge.tones.primary}
    </Badge>
  )
}`,
  props: [
    {
      name: 'tone',
      type: "'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info'",
      defaultValue: "'neutral'",
      description: 'Semantic color tone of the badge pill',
      control: {
        type: 'select',
        options: ['neutral', 'primary', 'success', 'warning', 'danger', 'info'],
      },
    },
    {
      name: 'dot',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Displays a leading 6px status dot before the label',
      control: { type: 'boolean' },
    },
    {
      name: 'children',
      type: 'React.ReactNode',
      required: true,
      description: 'Text label inside the badge',
      control: { type: 'text' },
    },
  ],
  accessibility: {
    keyboardBehavior: ['Non-interactive status indicator; not focusable'],
    ariaAttributes: [
      'Meaning is always conveyed by visible text, never color alone',
      'aria-hidden="true" on the decorative leading dot',
    ],
    contrastNotes:
      'Uses status text tokens (color-info-text, color-success-text, etc.) at 4.5:1+ contrast.',
  },
  defaultProps: {
    tone: 'primary',
    dot: true,
    children: siteContent.badge.tones.primary,
  },
}

