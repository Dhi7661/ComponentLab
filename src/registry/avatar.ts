import type { ComponentRegistryEntry } from './schema'
import { siteContent } from './content'

export const avatarEntry: ComponentRegistryEntry = {
  id: 'avatar',
  name: siteContent.avatar.name,
  category: 'data-display',
  description: siteContent.avatar.description,
  importPath: '@/components/data-display/avatar',
  exampleCode: `import { Avatar } from '@/components/data-display/avatar'

export function AvatarExample() {
  return (
    <Avatar
      alt="${siteContent.avatar.sampleName}"
      name="${siteContent.avatar.sampleName}"
      size="md"
    />
  )
}`,
  props: [
    {
      name: 'alt',
      type: 'string',
      required: true,
      description: 'Accessible alternative text describing the person or entity',
      control: { type: 'text' },
    },
    {
      name: 'name',
      type: 'string',
      description: 'Full name used to compute initials when no image is available',
      control: { type: 'text' },
    },
    {
      name: 'size',
      type: "'sm' | 'md' | 'lg'",
      defaultValue: "'md'",
      description: 'Diameter of the avatar (32px, 40px, or 56px)',
      control: {
        type: 'select',
        options: ['sm', 'md', 'lg'],
      },
    },
    {
      name: 'src',
      type: 'string',
      description: 'Optional image URL; falls back to initials if omitted or on load error',
      control: { type: 'text' },
    },
  ],
  accessibility: {
    keyboardBehavior: ['Non-interactive visual element'],
    ariaAttributes: [
      '<img> requires an alt attribute',
      'Initials fallback uses role="img" with aria-label set to the full name',
    ],
    contrastNotes:
      'Initials use color-on-secondary over color-secondary for high contrast in both light and dark modes.',
  },
  defaultProps: {
    alt: siteContent.avatar.sampleName,
    name: siteContent.avatar.sampleName,
    size: 'md',
    src: '',
  },
}

