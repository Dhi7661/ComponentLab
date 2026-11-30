import type { ComponentRegistryEntry } from './schema'
import { siteContent } from './content'

export const checkboxEntry: ComponentRegistryEntry = {
  id: 'checkbox',
  name: siteContent.checkbox.name,
  category: 'forms',
  description: siteContent.checkbox.description,
  importPath: '@/components/forms/checkbox',
  exampleCode: `import { Checkbox } from '@/components/forms/checkbox'

export function CheckboxExample() {
  return <Checkbox label="${siteContent.checkbox.label}" />
}`,
  props: [
    {
      name: 'label',
      type: 'React.ReactNode',
      description: 'Label displayed to the right of the checkbox',
      control: { type: 'text' },
    },
    {
      name: 'checked',
      type: 'boolean',
      description: 'Controlled checked state of the checkbox',
      control: { type: 'boolean' },
    },
    {
      name: 'indeterminate',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Displays a dash icon and sets the DOM indeterminate property',
      control: { type: 'boolean' },
    },
    {
      name: 'disabled',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Disables interaction and reduces opacity to 50%',
      control: { type: 'boolean' },
    },
    {
      name: 'defaultChecked',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Initial checked state when uncontrolled',
    },
  ],
  accessibility: {
    keyboardBehavior: [
      'Tab: moves focus to the checkbox',
      'Space: toggles the checked state',
    ],
    ariaAttributes: [
      'Built on native <input type="checkbox"> with htmlFor label association',
      'DOM indeterminate property synced via ref',
      'aria-hidden="true" on decorative check and dash SVG icons',
    ],
    contrastNotes:
      'Checked and indeterminate backgrounds use color-primary with color-on-primary icons for 4.5:1+ contrast.',
  },
  defaultProps: {
    label: siteContent.checkbox.label,
    checked: false,
    indeterminate: false,
    disabled: false,
  },
}

