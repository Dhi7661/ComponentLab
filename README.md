# ComponentLab

A reusable, WCAG 2.2 AA accessible React and TypeScript UI component library with an interactive showcase site and Storybook documentation. Browse all 14 components, customize props in a live playground, preview light and dark modes at Mobile/Tablet/Desktop widths, and copy ready-to-use TypeScript code.

- **Live showcase**: https://dhi7661.github.io/ComponentLab/
- **Storybook**: https://dhi7661.github.io/ComponentLab/storybook/

## Components (14)

- **Buttons**: `Button`
- **Form elements**: `Input`, `Checkbox`, `RadioGroup`, `Select`
- **Data display**: `Badge`, `Avatar`, `Card`, `Table`
- **Overlays**: `Dialog`, `ConfirmDialog` (plus `useFocusTrap` hook)
- **Feedback**: `Alert`, `ToastProvider` + `useToast`, `Tooltip`

## Getting started

```bash
git clone https://github.com/Dhi7661/ComponentLab.git
cd ComponentLab
npm install
```

## Scripts

```bash
npm run dev             # start the showcase site
npm run test            # run unit, keyboard, and vitest-axe accessibility tests
npm run lint            # lint and type check
npm run build           # build the showcase and TypeScript output
npm run storybook       # start Storybook on port 6006
npm run build-storybook # build static Storybook
```

## Usage

Import components from `src/index.ts` or their category modules:

```tsx
import { Button, Input, Dialog, ToastProvider, useToast } from './index'

export function Example() {
  return (
    <ToastProvider>
      <Input label="Email address" placeholder="you@example.com" />
      <Button variant="primary">Save</Button>
    </ToastProvider>
  )
}
```

## Project structure

See the folder map and coding conventions in [CONVENTIONS.md](./CONVENTIONS.md).

## Accessibility

Components target **WCAG 2.2 AA**:
- Verified with `vitest-axe` across all 14 components (`tests/a11y.test.tsx`).
- Verified with keyboard-only integration tests (`tests/keyboard.test.tsx`, `tests/forms.test.tsx`).
- Respects `prefers-reduced-motion` and uses `:focus-visible` focus rings on all interactive controls.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) and [CONVENTIONS.md](./CONVENTIONS.md).

## License

MIT. See [LICENSE](./LICENSE).
