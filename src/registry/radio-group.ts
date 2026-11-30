import type { ComponentRegistryEntry } from './schema'
import { siteContent } from './content'

export const radioGroupEntry: ComponentRegistryEntry = {
  id: 'radio-group',
  name: siteContent.radioGroup.name,
  category: 'forms',
  description: siteContent.radioGroup.description,
  importPath: '@/components/forms/radio-group',
  exampleCode: `import { RadioGroup } from '@/components/forms/radio-group'

export function RadioGroupExample() {
  return (
    <RadioGroup
      label="${siteContent.radioGroup.legend}"
      defaultValue="all"
      options={[
        { value: 'all', label: '${siteContent.radioGroup.options.all}' },
        { value: 'mentions', label: '${siteContent.radioGroup.options.mentions}' },
        { value: 'none', label: '${siteContent.radioGroup.options.none}' },
      ]}
    />
  )
}`,
  props: [
    {
      name: 'label',
      type: 'string',
      description: 'Legend text describing the radio group',
      control: { type: 'text' },
    },
    {
      name: 'options',
      type: 'RadioOption[]',
      description: 'Array of radio options with value, label, and optional disabled flag',
    },
    {
      name: 'orientation',
      type: "'vertical' | 'horizontal'",
      defaultValue: "'vertical'",
      description: 'Layout direction of the radio options',
      control: {
        type: 'select',
        options: ['vertical', 'horizontal'],
      },
    },
    {
      name: 'disabled',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Disables all options in the radio group at 50% opacity',
      control: { type: 'boolean' },
    },
    {
      name: 'value',
      type: 'string',
      description: 'Controlled selected option value',
    },
    {
      name: 'defaultValue',
      type: 'string',
      description: 'Initial selected option value when uncontrolled',
    },
  ],
  accessibility: {
    keyboardBehavior: [
      'Tab: enters the radio group on the selected option (single tab stop)',
      'ArrowDown / ArrowRight: moves focus and selection to the next enabled option',
      'ArrowUp / ArrowLeft: moves focus and selection to the previous enabled option',
    ],
    ariaAttributes: [
      'Semantic <fieldset> and <legend> with role="radiogroup"',
      'aria-orientation reflects vertical or horizontal layout',
      'Native <input type="radio"> with shared name and roving tabIndex',
    ],
    contrastNotes:
      'Selected ring and 8px inner dot use color-primary for clear visual contrast against color-bg.',
  },
  defaultProps: {
    label: siteContent.radioGroup.legend,
    orientation: 'vertical',
    disabled: false,
  },
}

