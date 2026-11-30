import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox } from './checkbox'
import { siteContent } from '../../registry/content'

const meta = {
  title: 'Form elements/Checkbox',
  component: Checkbox,
  args: {
    label: siteContent.checkbox.label,
  },
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

export const Unchecked: Story = { args: { checked: false } }
export const Checked: Story = { args: { checked: true, label: siteContent.checkbox.checked } }
export const Indeterminate: Story = { args: { indeterminate: true, label: siteContent.checkbox.indeterminate } }
export const Disabled: Story = { args: { disabled: true, label: siteContent.checkbox.disabled } }
