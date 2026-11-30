import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { Input } from '../src/components/forms/input'
import { Checkbox } from '../src/components/forms/checkbox'
import { RadioGroup } from '../src/components/forms/radio-group'
import { Select } from '../src/components/forms/select'
import { siteContent } from '../src/registry/content'

describe('Form elements integration: labels, error announcements, and keyboard use', () => {
  it('associates labels with all form controls and allows label-click activation', async () => {
    const user = userEvent.setup()
    render(
      <form>
        <Input
          label={siteContent.input.label}
          placeholder={siteContent.input.placeholder}
        />
        <Checkbox label={siteContent.checkbox.label} />
        <RadioGroup
          label={siteContent.radioGroup.legend}
          options={[
            { value: 'all', label: siteContent.radioGroup.options.all },
            { value: 'mentions', label: siteContent.radioGroup.options.mentions },
          ]}
          defaultValue="all"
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

    // Input label focuses input
    await user.click(screen.getByText(siteContent.input.label))
    expect(screen.getByLabelText(siteContent.input.label)).toHaveFocus()

    // Checkbox label toggles checkbox
    const checkbox = screen.getByRole('checkbox', { name: siteContent.checkbox.label })
    expect(checkbox).not.toBeChecked()
    await user.click(screen.getByText(siteContent.checkbox.label))
    expect(checkbox).toBeChecked()

    // RadioGroup legend and option labels
    expect(screen.getByRole('radiogroup', { name: siteContent.radioGroup.legend })).toBeInTheDocument()
    const mentionsRadio = screen.getByRole('radio', { name: siteContent.radioGroup.options.mentions })
    await user.click(screen.getByText(siteContent.radioGroup.options.mentions))
    expect(mentionsRadio).toBeChecked()

    // Select label exists and trigger is accessible
    expect(screen.getByText(siteContent.select.label)).toBeInTheDocument()
    expect(screen.getByRole('combobox')).toBeInTheDocument()
  })

  it('announces error messages with role="alert", aria-invalid, and aria-describedby', () => {
    render(
      <form>
        <Input
          id="form-email"
          label={siteContent.input.label}
          errorMessage={siteContent.input.error}
        />
        <Select
          id="form-framework"
          label={siteContent.select.label}
          errorMessage={siteContent.select.error}
          options={[
            { value: 'react', label: siteContent.select.options.react },
          ]}
        />
      </form>,
    )

    const alerts = screen.getAllByRole('alert')
    expect(alerts).toHaveLength(2)
    expect(alerts[0]).toHaveTextContent(siteContent.input.error)
    expect(alerts[1]).toHaveTextContent(siteContent.select.error)

    const input = screen.getByLabelText(siteContent.input.label)
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAttribute('aria-describedby', 'form-email-error')

    const selectTrigger = screen.getByRole('combobox')
    expect(selectTrigger).toHaveAttribute('aria-invalid', 'true')
    expect(selectTrigger).toHaveAttribute('aria-describedby', 'form-framework-error')
  })

  it('supports keyboard navigation across Input, Checkbox, RadioGroup, and Select', async () => {
    const user = userEvent.setup()
    const handleRadioChange = vi.fn()
    const handleSelectChange = vi.fn()

    render(
      <form>
        <Input label={siteContent.input.label} />
        <Checkbox label={siteContent.checkbox.label} />
        <RadioGroup
          label={siteContent.radioGroup.legend}
          defaultValue="all"
          onChange={handleRadioChange}
          options={[
            { value: 'all', label: siteContent.radioGroup.options.all },
            { value: 'mentions', label: siteContent.radioGroup.options.mentions },
            { value: 'none', label: siteContent.radioGroup.options.none },
          ]}
        />
        <Select
          label={siteContent.select.label}
          placeholder={siteContent.select.placeholder}
          onValueChange={handleSelectChange}
          options={[
            { value: 'react', label: siteContent.select.options.react },
            { value: 'vue', label: siteContent.select.options.vue },
          ]}
        />
      </form>,
    )

    // 1. Tab to Input and type
    await user.tab()
    const input = screen.getByLabelText(siteContent.input.label)
    expect(input).toHaveFocus()
    await user.keyboard('user@example.com')
    expect(input).toHaveValue('user@example.com')

    // 2. Tab to Checkbox and toggle with Space
    await user.tab()
    const checkbox = screen.getByRole('checkbox', { name: siteContent.checkbox.label })
    expect(checkbox).toHaveFocus()
    await user.keyboard(' ')
    expect(checkbox).toBeChecked()

    // 3. Tab to RadioGroup (single tab stop on selected item) and navigate with ArrowDown
    await user.tab()
    const allRadio = screen.getByRole('radio', { name: siteContent.radioGroup.options.all })
    const mentionsRadio = screen.getByRole('radio', { name: siteContent.radioGroup.options.mentions })
    expect(allRadio).toHaveFocus()

    await user.keyboard('{ArrowDown}')
    expect(handleRadioChange).toHaveBeenCalledWith('mentions')
    expect(mentionsRadio).toHaveFocus()

    // 4. Tab directly out of RadioGroup to Select trigger
    await user.tab()
    const selectTrigger = screen.getByRole('combobox')
    expect(selectTrigger).toHaveFocus()

    // Open Select with Enter, close with Escape, and verify focus returns to trigger
    await user.keyboard('{Enter}')
    const reactOption = await screen.findByRole('option', {
      name: siteContent.select.options.react,
    })
    expect(reactOption).toBeInTheDocument()

    await user.keyboard('{Escape}')
    await waitFor(() => {
      expect(screen.queryByRole('option', { name: siteContent.select.options.react })).not.toBeInTheDocument()
    })
    expect(selectTrigger).toHaveFocus()
  })

  it('passes axe accessibility checks for form controls', async () => {
    const { container } = render(
      <form aria-label="Sample form">
        <Input
          label={siteContent.input.label}
          helperText={siteContent.input.helper}
        />
        <Checkbox label={siteContent.checkbox.label} />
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

    const results = await axe(container)
    expect(results.violations).toHaveLength(0)
  })
})

