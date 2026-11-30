import type { ComponentRegistry, ComponentRegistryEntry, ComponentCategory } from './schema'
import { buttonEntry } from './button'
import { inputEntry } from './input'
import { checkboxEntry } from './checkbox'
import { radioGroupEntry } from './radio-group'
import { selectEntry } from './select'
import { badgeEntry } from './badge'
import { avatarEntry } from './avatar'
import { cardEntry } from './card'
import { tableEntry } from './table'
import { dialogEntry } from './dialog'
import { confirmDialogEntry } from './confirm-dialog'
import { alertEntry } from './alert'
import { toastEntry } from './toast'
import { tooltipEntry } from './tooltip'

export * from './schema'
export * from './content'
export * from './button'
export * from './input'
export * from './checkbox'
export * from './radio-group'
export * from './select'
export * from './badge'
export * from './avatar'
export * from './card'
export * from './table'
export * from './dialog'
export * from './confirm-dialog'
export * from './alert'
export * from './toast'
export * from './tooltip'

export const registry: ComponentRegistry = {
  [buttonEntry.id]: buttonEntry,
  [inputEntry.id]: inputEntry,
  [checkboxEntry.id]: checkboxEntry,
  [radioGroupEntry.id]: radioGroupEntry,
  [selectEntry.id]: selectEntry,
  [badgeEntry.id]: badgeEntry,
  [avatarEntry.id]: avatarEntry,
  [cardEntry.id]: cardEntry,
  [tableEntry.id]: tableEntry,
  [dialogEntry.id]: dialogEntry,
  [confirmDialogEntry.id]: confirmDialogEntry,
  [alertEntry.id]: alertEntry,
  [toastEntry.id]: toastEntry,
  [tooltipEntry.id]: tooltipEntry,
}

export function registerComponent(entry: ComponentRegistryEntry): void {
  registry[entry.id] = entry
}

export function getComponent(id: string): ComponentRegistryEntry | undefined {
  return registry[id]
}

export function getComponentsByCategory(category: ComponentCategory): ComponentRegistryEntry[] {
  return Object.values(registry).filter((entry) => entry.category === category)
}

export function getAllComponents(): ComponentRegistryEntry[] {
  return Object.values(registry)
}
