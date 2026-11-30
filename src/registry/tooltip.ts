import type { ComponentRegistryEntry } from './schema'
import { siteContent } from './content'

export const tooltipEntry: ComponentRegistryEntry = {
  id: 'tooltip',
  name: siteContent.tooltip.name,
  category: 'feedback',
  description: siteContent.tooltip.description,
  importPath: '@/components/feedback/tooltip',
  exampleCode: `import { Tooltip } from '@/components/feedback/tooltip'
import { Button } from '@/components/buttons/button'

export function TooltipExample() {
  return (
    <Tooltip content="${siteContent.tooltip.sampleContent}">
      <Button variant="outline">${siteContent.tooltip.triggerLabel}</Button>
    </Tooltip>
  )
}`,
  props: [
    {
      name: 'content',
      type: 'React.ReactNode',
      required: true,
      description: 'Text or node rendered inside the tooltip bubble',
      control: { type: 'text' },
    },
    {
      name: 'side',
      type: "'top' | 'right' | 'bottom' | 'left'",
      defaultValue: "'top'",
      description: 'Preferred side of the trigger to position the tooltip',
      control: {
        type: 'select',
        options: ['top', 'right', 'bottom', 'left'],
      },
    },
    {
      name: 'delayDuration',
      type: 'number',
      defaultValue: '300',
      description: 'Delay in milliseconds before showing on hover',
    },
    {
      name: 'children',
      type: 'React.ReactElement',
      required: true,
      description: 'Single interactive trigger element',
    },
  ],
  accessibility: {
    keyboardBehavior: [
      'Shows on keyboard focus of the trigger',
      'Hides on blur or Escape',
    ],
    ariaAttributes: [
      'Bubble uses role="tooltip" and is linked to trigger via aria-describedby',
      'Trigger retains its own accessible name',
    ],
    contrastNotes: 'Inverted surface (color-text background with color-bg text) for crisp legibility.',
  },
  defaultProps: {
    content: siteContent.tooltip.sampleContent,
    side: 'top',
  },
}

