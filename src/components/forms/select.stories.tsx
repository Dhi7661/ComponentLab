import type { Meta, StoryObj } from '@storybook/react-vite'
import { Select } from './select'
import { siteContent } from '../../registry/content'

const meta = {
  title: 'Form elements/Select',
  component: Select,
  args: {
    label: siteContent.select.label,
    placeholder: siteContent.select.placeholder,
    helperText: siteContent.select.helper,
    options: [
      { value: 'react', label: siteContent.select.options.react },
      { value: 'vue', label: siteContent.select.options.vue },
      { value: 'svelte', label: siteContent.select.options.svelte },
      { value: 'angular', label: siteContent.select.options.angular },
    ],
  },
} satisfies Meta<typeof Select>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const ErrorState: Story = { args: { errorMessage: siteContent.select.error } }
export const Disabled: Story = { args: { disabled: true } }
