import type { Meta, StoryObj } from '@storybook/react-vite'
import { Alert } from './alert'
import { siteContent } from '../../registry/content'

const meta = {
  title: 'Feedback/Alert',
  component: Alert,
  args: {
    title: siteContent.alert.sampleTitle,
    description: siteContent.alert.sampleDescription,
    tone: 'info',
    dismissible: true,
  },
} satisfies Meta<typeof Alert>

export default meta
type Story = StoryObj<typeof meta>

export const Info: Story = { args: { tone: 'info' } }
export const Success: Story = { args: { tone: 'success' } }
export const Warning: Story = { args: { tone: 'warning' } }
export const ErrorTone: Story = { args: { tone: 'error' } }
