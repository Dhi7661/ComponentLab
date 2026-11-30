import type { Meta, StoryObj } from '@storybook/react-vite'
import { Avatar } from './avatar'
import { siteContent } from '../../registry/content'

const meta = {
  title: 'Data display/Avatar',
  component: Avatar,
  args: {
    alt: siteContent.avatar.sampleName,
    name: siteContent.avatar.sampleName,
    size: 'md',
  },
} satisfies Meta<typeof Avatar>

export default meta
type Story = StoryObj<typeof meta>

export const Small: Story = { args: { size: 'sm' } }
export const Medium: Story = { args: { size: 'md' } }
export const Large: Story = { args: { size: 'lg' } }
