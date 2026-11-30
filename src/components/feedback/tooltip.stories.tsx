import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tooltip } from './tooltip'
import { Button } from '../buttons/button'
import { siteContent } from '../../registry/content'

const meta = {
  title: 'Feedback/Tooltip',
  component: Tooltip,
  args: {
    content: siteContent.tooltip.sampleContent,
    side: 'top',
    children: <Button variant="outline">{siteContent.tooltip.triggerLabel}</Button>,
  },
} satisfies Meta<typeof Tooltip>

export default meta
type Story = StoryObj<typeof meta>

export const Top: Story = { args: { side: 'top' } }
export const Bottom: Story = { args: { side: 'bottom' } }
export const Left: Story = { args: { side: 'left' } }
export const Right: Story = { args: { side: 'right' } }
