import { render } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { axe } from 'vitest-axe'
import {
  Button,
  Input,
  Checkbox,
  RadioGroup,
  Select,
  Badge,
  Avatar,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardBody,
  Table,
  Dialog,
  ConfirmDialog,
  Alert,
  ToastProvider,
  Tooltip,
} from '../src'
import { siteContent } from '../src/registry/content'

describe('Accessibility (vitest-axe) across all 14 components', () => {
  it('Button has zero axe violations', async () => {
    const { container } = render(
      <div>
        <Button variant="primary">{siteContent.button.primary}</Button>
        <Button variant="secondary">{siteContent.button.secondary}</Button>
        <Button variant="outline">{siteContent.button.outline}</Button>
        <Button variant="ghost">{siteContent.button.ghost}</Button>
        <Button variant="destructive">{siteContent.button.destructive}</Button>
        <Button loading>{siteContent.button.loading}</Button>
        <Button disabled>{siteContent.button.disabled}</Button>
      </div>,
    )
    expect((await axe(container)).violations).toHaveLength(0)
  })

  it('Form elements (Input, Checkbox, RadioGroup, Select) have zero axe violations', async () => {
    const { container } = render(
      <form aria-label="Accessibility test form">
        <Input
          label={siteContent.input.label}
          placeholder={siteContent.input.placeholder}
          helperText={siteContent.input.helper}
        />
        <Input
          label="Email with error"
          errorMessage={siteContent.input.error}
        />
        <Checkbox label={siteContent.checkbox.label} />
        <Checkbox label={siteContent.checkbox.checked} checked onChange={() => {}} />
        <RadioGroup
          label={siteContent.radioGroup.legend}
          defaultValue="all"
          options={[
            { value: 'all', label: siteContent.radioGroup.options.all },
            { value: 'mentions', label: siteContent.radioGroup.options.mentions },
          ]}
        />
        <Select
          label={siteContent.select.label}
          placeholder={siteContent.select.placeholder}
          options={[
            { value: 'react', label: siteContent.select.options.react },
            { value: 'vue', label: siteContent.select.options.vue },
          ]}
        />
      </form>,
    )
    expect((await axe(container)).violations).toHaveLength(0)
  })

  it('Data display (Badge, Avatar, Card, Table) have zero axe violations', async () => {
    const { container } = render(
      <div>
        <Badge tone="neutral" dot>{siteContent.badge.tones.neutral}</Badge>
        <Badge tone="primary" dot>{siteContent.badge.tones.primary}</Badge>
        <Badge tone="success" dot>{siteContent.badge.tones.success}</Badge>
        <Avatar alt={siteContent.avatar.sampleName} name={siteContent.avatar.sampleName} />
        <Card>
          <CardHeader>
            <CardTitle>{siteContent.card.sampleTitle}</CardTitle>
            <CardDescription>{siteContent.card.sampleDescription}</CardDescription>
          </CardHeader>
          <CardBody>{siteContent.card.sampleBody}</CardBody>
        </Card>
        <Table
          caption="Sample users"
          columns={[
            { key: 'name', label: 'Name', sortable: true },
            { key: 'role', label: 'Role' },
          ]}
          data={[{ name: 'Ada Lovelace', role: 'Engineer' }]}
        />
      </div>,
    )
    expect((await axe(container)).violations).toHaveLength(0)
  })

  it('Overlays (Dialog, ConfirmDialog) have zero axe violations', async () => {
    const { container } = render(
      <div>
        <Dialog
          open={true}
          title={siteContent.dialog.sampleTitle}
          description={siteContent.dialog.sampleDescription}
        >
          <p>{siteContent.dialog.sampleBody}</p>
        </Dialog>
        <ConfirmDialog
          open={false}
          trigger={<Button>{siteContent.confirm.openButton}</Button>}
        />
      </div>,
    )
    expect((await axe(container)).violations).toHaveLength(0)
  })

  it('Feedback (Alert, ToastProvider, Tooltip) have zero axe violations', async () => {
    const { container } = render(
      <ToastProvider>
        <Alert tone="info" title={siteContent.alert.sampleTitle} description={siteContent.alert.sampleDescription} dismissible />
        <Alert tone="error" title="Error alert" />
        <Tooltip content={siteContent.tooltip.sampleContent}>
          <Button variant="outline">{siteContent.tooltip.triggerLabel}</Button>
        </Tooltip>
      </ToastProvider>,
    )
    expect((await axe(container)).violations).toHaveLength(0)
  })
})

