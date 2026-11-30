import type { Meta, StoryObj } from '@storybook/react-vite'
import { ConfirmDialog } from './confirm-dialog'
import { Button } from '../buttons/button'
import { siteContent } from '../../registry/content'

const meta = {
  title: 'Overlays/ConfirmDialog',
  component: ConfirmDialog,
  args: {
    title: siteContent.confirm.title,
    message: siteContent.confirm.message,
    trigger: <Button>{siteContent.confirm.openButton}</Button>,
  },
} satisfies Meta<typeof ConfirmDialog>

export default meta
type Story = StoryObj<typeof meta>

export const Warning: Story = { args: { danger: false } }
export const Danger: Story = {
  args: {
    danger: true,
    trigger: <Button variant="destructive">{siteContent.confirm.openButton}</Button>,
  },
}
