import type { Meta, StoryObj } from '@storybook/react-vite'
import { Input } from './input'
import { siteContent } from '../../registry/content'

const meta = {
  title: 'Form elements/Input',
  component: Input,
  args: {
    label: siteContent.input.label,
    placeholder: siteContent.input.placeholder,
    helperText: siteContent.input.helper,
  },
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const ErrorState: Story = { args: { errorMessage: siteContent.input.error } }
export const Disabled: Story = { args: { disabled: true } }
