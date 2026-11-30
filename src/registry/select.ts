import type { ComponentRegistryEntry } from './schema'
import { siteContent } from './content'

export const selectEntry: ComponentRegistryEntry = {
  id: 'select',
  name: siteContent.select.name,
  category: 'forms',
  description: siteContent.select.description,
  importPath: '@/components/forms/select',
  exampleCode: `import { Select } from '@/components/forms/select'

export function SelectExample() {
  return (
    <Select
      label="${siteContent.select.label}"
      placeholder="${siteContent.select.placeholder}"
      options={[
        { value: 'react', label: '${siteContent.select.options.react}' },
        { value: 'vue', label: '${siteContent.select.options.vue}' },
        { value: 'svelte', label: '${siteContent.select.options.svelte}' },
        { value: 'angular', label: '${siteContent.select.options.angular}' },
      ]}
    />
  )
}`,
  props: [
    {
      name: 'label',
      type: 'string',
      description: 'Label displayed above the select trigger and linked via htmlFor',
      control: { type: 'text' },
    },
    {
      name: 'placeholder',
      type: 'string',
      defaultValue: "'Select an option...'",
      description: 'Placeholder text displayed when no option is selected',
      control: { type: 'text' },
    },
    {
      name: 'helperText',
      type: 'string',
      description: 'Helper text displayed below the select when there is no error',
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
      description: 'Disables the select trigger at 60% opacity',
      control: { type: 'boolean' },
    },
    {
      name: 'options',
      type: 'SelectOption[]',
      description: 'Array of selectable options with value, label, and optional disabled flag',
    },
  ],
  accessibility: {
    keyboardBehavior: [
      'Tab: moves focus to the select trigger',
      'Enter / Space / ArrowDown: opens the dropdown menu',
      'ArrowUp / ArrowDown: navigates between options',
      'Enter: selects the highlighted option and closes the menu',
      'Escape: closes the menu and returns focus to the trigger',
    ],
    ariaAttributes: [
      'Built on @radix-ui/react-select with role="combobox" and role="listbox"',
      'aria-invalid="true" and role="alert" when errorMessage is present',
      'aria-describedby links helper text or error message',
    ],
    contrastNotes:
      'Trigger, menu surface, highlighted item background (color-muted), and check icon meet WCAG AA contrast.',
  },
  defaultProps: {
    label: siteContent.select.label,
    placeholder: siteContent.select.placeholder,
    helperText: siteContent.select.helper,
    errorMessage: '',
    disabled: false,
  },
}

