import type { Meta, StoryObj } from '@storybook/react-vite'
import { RadioGroup } from './radio-group'
import { siteContent } from '../../registry/content'

const meta = {
  title: 'Form elements/RadioGroup',
  component: RadioGroup,
  args: {
    label: siteContent.radioGroup.legend,
    defaultValue: 'all',
    options: [
      { value: 'all', label: siteContent.radioGroup.options.all },
      { value: 'mentions', label: siteContent.radioGroup.options.mentions },
      { value: 'none', label: siteContent.radioGroup.options.none },
    ],
  },
} satisfies Meta<typeof RadioGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Vertical: Story = { args: { orientation: 'vertical' } }
export const Horizontal: Story = { args: { orientation: 'horizontal' } }
export const Disabled: Story = { args: { disabled: true } }
