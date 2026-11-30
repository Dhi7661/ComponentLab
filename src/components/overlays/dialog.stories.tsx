import type { Meta, StoryObj } from '@storybook/react-vite'
import { Dialog } from './dialog'
import { Button } from '../buttons/button'
import { siteContent } from '../../registry/content'

const meta = {
  title: 'Overlays/Dialog',
  component: Dialog,
  args: {
    title: siteContent.dialog.sampleTitle,
    description: siteContent.dialog.sampleDescription,
    trigger: <Button>{siteContent.dialog.openButton}</Button>,
    children: <p>{siteContent.dialog.sampleBody}</p>,
    footer: (
      <Button variant="primary" size="sm">
        {siteContent.dialog.saveAction}
      </Button>
    ),
  },
} satisfies Meta<typeof Dialog>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
