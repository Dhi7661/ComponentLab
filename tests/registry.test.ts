import { describe, it, expect } from 'vitest'
import {
  registerComponent,
  getComponent,
  getComponentsByCategory,
  getAllComponents,
  buttonEntry,
  inputEntry,
  checkboxEntry,
  radioGroupEntry,
  selectEntry,
  badgeEntry,
  avatarEntry,
  cardEntry,
  tableEntry,
  dialogEntry,
  confirmDialogEntry,
  alertEntry,
  toastEntry,
  tooltipEntry,
  type ComponentRegistryEntry,
} from '../src/registry'

describe('Component Registry Schema', () => {
  it('registers and retrieves component entries', () => {
    const mockEntry: ComponentRegistryEntry = {
      id: 'mock-button',
      name: 'Mock Button',
      category: 'buttons',
      description: 'Test button component',
      importPath: "import { Button } from '@/components/buttons/button'",
      exampleCode: '<Button variant="primary">Click</Button>',
      props: [
        {
          name: 'variant',
          type: 'ButtonVariant',
          defaultValue: "'primary'",
          description: 'Visual style variant',
          control: {
            type: 'select',
            options: ['primary', 'secondary', 'outline', 'ghost', 'destructive'],
          },
        },
      ],
    }

    registerComponent(mockEntry)
    expect(getComponent('mock-button')).toEqual(mockEntry)
    expect(getComponentsByCategory('buttons')).toContainEqual(mockEntry)
  })

  it('includes pre-registered Button and Form entries', () => {
    expect(getComponent('button')).toEqual(buttonEntry)
    expect(getComponent('input')).toEqual(inputEntry)
    expect(getComponent('checkbox')).toEqual(checkboxEntry)
    expect(getComponent('radio-group')).toEqual(radioGroupEntry)
    expect(getComponent('select')).toEqual(selectEntry)

    const forms = getComponentsByCategory('forms')
    expect(forms).toHaveLength(4)
    expect(forms).toContainEqual(inputEntry)
    expect(forms).toContainEqual(checkboxEntry)
    expect(forms).toContainEqual(radioGroupEntry)
    expect(forms).toContainEqual(selectEntry)

    expect(getComponent('badge')).toEqual(badgeEntry)
    expect(getComponent('avatar')).toEqual(avatarEntry)
    expect(getComponent('card')).toEqual(cardEntry)
    expect(getComponent('table')).toEqual(tableEntry)

    const dataDisplay = getComponentsByCategory('data-display')
    expect(dataDisplay).toHaveLength(4)
    expect(dataDisplay).toContainEqual(badgeEntry)
    expect(dataDisplay).toContainEqual(avatarEntry)
    expect(dataDisplay).toContainEqual(cardEntry)
    expect(dataDisplay).toContainEqual(tableEntry)

    expect(getComponent('dialog')).toEqual(dialogEntry)
    expect(getComponent('confirm-dialog')).toEqual(confirmDialogEntry)

    const overlays = getComponentsByCategory('overlays')
    expect(overlays).toHaveLength(2)
    expect(overlays).toContainEqual(dialogEntry)
    expect(overlays).toContainEqual(confirmDialogEntry)

    expect(getComponent('alert')).toEqual(alertEntry)
    expect(getComponent('toast')).toEqual(toastEntry)
    expect(getComponent('tooltip')).toEqual(tooltipEntry)

    const feedback = getComponentsByCategory('feedback')
    expect(feedback).toHaveLength(3)
    expect(feedback).toContainEqual(alertEntry)
    expect(feedback).toContainEqual(toastEntry)
    expect(feedback).toContainEqual(tooltipEntry)

    expect(getAllComponents()).toContainEqual(buttonEntry)
  })
})
