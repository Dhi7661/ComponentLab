import type { Meta, StoryObj } from '@storybook/react-vite'
import { Card, CardHeader, CardTitle, CardDescription, CardBody, CardFooter } from './card'
import { Button } from '../buttons/button'
import { siteContent } from '../../registry/content'

const meta = {
  title: 'Data display/Card',
  component: Card,
  args: {
    variant: 'default',
  },
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>{siteContent.card.sampleTitle}</CardTitle>
        <CardDescription>{siteContent.card.sampleDescription}</CardDescription>
      </CardHeader>
      <CardBody>{siteContent.card.sampleBody}</CardBody>
      <CardFooter>
        <Button size="sm">{siteContent.card.sampleAction}</Button>
      </CardFooter>
    </Card>
  ),
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Interactive: Story = { args: { variant: 'interactive' } }
