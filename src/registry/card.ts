import type { ComponentRegistryEntry } from './schema'
import { siteContent } from './content'

export const cardEntry: ComponentRegistryEntry = {
  id: 'card',
  name: siteContent.card.name,
  category: 'data-display',
  description: siteContent.card.description,
  importPath: '@/components/data-display/card',
  exampleCode: `import { Card, CardHeader, CardTitle, CardDescription, CardBody } from '@/components/data-display/card'

export function CardExample() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>${siteContent.card.sampleTitle}</CardTitle>
        <CardDescription>${siteContent.card.sampleDescription}</CardDescription>
      </CardHeader>
      <CardBody>${siteContent.card.sampleBody}</CardBody>
    </Card>
  )
}`,
  props: [
    {
      name: 'variant',
      type: "'default' | 'interactive'",
      defaultValue: "'default'",
      description: 'Visual style; interactive adds hover shadow-md and pointer cursor',
      control: {
        type: 'select',
        options: ['default', 'interactive'],
      },
    },
    {
      name: 'as',
      type: "'article' | 'section'",
      defaultValue: "'article'",
      description: 'Semantic container element',
      control: {
        type: 'select',
        options: ['article', 'section'],
      },
    },
    {
      name: 'header',
      type: 'React.ReactNode',
      description: 'Optional header slot (or use CardHeader child)',
    },
    {
      name: 'footer',
      type: 'React.ReactNode',
      description: 'Optional footer slot (or use CardFooter child)',
    },
  ],
  accessibility: {
    keyboardBehavior: ['Interactive links inside CardTitle receive standard Tab focus'],
    ariaAttributes: [
      'Renders semantic <article> or <section>',
      'Clickable cards place the <a> link on CardTitle rather than wrapping the whole card',
    ],
    contrastNotes: 'Card surface uses color-bg with color-border and readable text tokens.',
  },
  defaultProps: {
    variant: 'default',
    as: 'article',
  },
}

