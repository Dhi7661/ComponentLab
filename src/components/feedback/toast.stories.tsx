import type { Meta, StoryObj } from '@storybook/react-vite'
import { ToastProvider } from './toast'
import { useToast } from './toast-context'
import { Button } from '../buttons/button'
import { siteContent } from '../../registry/content'

function ToastDemo({ tone }: { tone: 'info' | 'success' | 'warning' | 'error' }) {
  const { toast } = useToast()
  return (
    <Button
      onClick={() =>
        toast({
          tone,
          title: siteContent.toast.sampleTitle,
          description: siteContent.toast.sampleDescription,
        })
      }
    >
      {siteContent.toast.triggerLabel}
    </Button>
  )
}

const meta = {
  title: 'Feedback/Toast',
  component: ToastDemo,
  decorators: [
    (Story) => (
      <ToastProvider>
        <Story />
      </ToastProvider>
    ),
  ],
  args: {
    tone: 'info',
  },
} satisfies Meta<typeof ToastDemo>

export default meta
type Story = StoryObj<typeof meta>

export const Info: Story = { args: { tone: 'info' } }
export const Success: Story = { args: { tone: 'success' } }
export const Warning: Story = { args: { tone: 'warning' } }
export const ErrorTone: Story = { args: { tone: 'error' } }
