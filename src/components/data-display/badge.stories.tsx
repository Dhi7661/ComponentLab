import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from './badge'
import { siteContent } from '../../registry/content'

const meta = {
  title: 'Data display/Badge',
  component: Badge,
  args: {
    children: siteContent.badge.tones.primary,
    tone: 'primary',
    dot: true,
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Neutral: Story = { args: { tone: 'neutral', children: siteContent.badge.tones.neutral } }
export const Primary: Story = { args: { tone: 'primary', children: siteContent.badge.tones.primary } }
export const Success: Story = { args: { tone: 'success', children: siteContent.badge.tones.success } }
export const Warning: Story = { args: { tone: 'warning', children: siteContent.badge.tones.warning } }
export const Danger: Story = { args: { tone: 'danger', children: siteContent.badge.tones.danger } }
export const Info: Story = { args: { tone: 'info', children: siteContent.badge.tones.info } }
