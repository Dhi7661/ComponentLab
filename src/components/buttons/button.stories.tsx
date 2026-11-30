import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './button'
import { siteContent } from '../../registry/content'

const meta = {
  title: 'Buttons/Button',
  component: Button,
  args: {
    children: siteContent.button.label,
    variant: 'primary',
    size: 'md',
    loading: false,
    disabled: false,
    fullWidth: false,
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {}
export const Secondary: Story = { args: { variant: 'secondary', children: siteContent.button.secondary } }
export const Outline: Story = { args: { variant: 'outline', children: siteContent.button.outline } }
export const Ghost: Story = { args: { variant: 'ghost', children: siteContent.button.ghost } }
export const Destructive: Story = { args: { variant: 'destructive', children: siteContent.button.destructive } }
export const Loading: Story = { args: { loading: true, children: siteContent.button.loading } }
export const Disabled: Story = { args: { disabled: true, children: siteContent.button.disabled } }
