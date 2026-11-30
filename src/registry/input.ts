import type { ComponentRegistryEntry } from './schema'
import { siteContent } from './content'

export const inputEntry: ComponentRegistryEntry = {
  id: 'input',
  name: siteContent.input.name,
  category: 'forms',
  description: siteContent.input.description,
  importPath: '@/components/forms/input',
  exampleCode: `import { Input } from '@/components/forms/input'

export function InputExample() {
  return (
    <Input
      label="${siteContent.input.label}"
      placeholder="${siteContent.input.placeholder}"
      helperText="${siteContent.input.helper}"
    />
  )
}`,
  props: [
    {
      name: 'label',
      type: 'string',
      description: 'Visible label displayed above the input and linked via htmlFor',
      control: { type: 'text' },
    },
    {
      name: 'placeholder',
      type: 'string',
      description: 'Placeholder text displayed when the input is empty',
      control: { type: 'text' },
    },
    {
      name: 'helperText',
      type: 'string',
      description: 'Helper text displayed below the input when there is no error',
      control: { type: 'text' },
    },
    {
      name: 'errorMessage',
      type: 'string',
      description: 'Error message displayed with an alert icon; sets aria-invalid="true"',
      control: { type: 'text' },
    },
    {
      name: 'disabled',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Disables the input and applies muted styling at 60% opacity',
      control: { type: 'boolean' },
    },
    {
      name: 'type',
      type: 'string',
      defaultValue: "'text'",
      description: 'HTML input type attribute (e.g. text, email, password)',
    },
  ],
  accessibility: {
    keyboardBehavior: [
      'Tab: moves focus into and out of the input field',
      'Standard text editing keys operate natively',
    ],
    ariaAttributes: [
      'htmlFor / id links the <label> to the <input>',
      'aria-describedby connects helper text or error message',
      'aria-invalid="true" when errorMessage is present',
      'role="alert" on the error message container',
    ],
    contrastNotes:
      'Input text, border, and error messages meet WCAG AA contrast requirements in both light and dark modes.',
  },
  defaultProps: {
    label: siteContent.input.label,
    placeholder: siteContent.input.placeholder,
    helperText: siteContent.input.helper,
    errorMessage: '',
    disabled: false,
  },
}

