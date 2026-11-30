# Contributing to ComponentLab

Thank you for contributing to ComponentLab! Please follow these guidelines to keep the library consistent, accessible, and maintainable.

## Setup

```bash
npm install
npm run dev
```

## Conventions

- Read [CONVENTIONS.md](./CONVENTIONS.md) before making changes.
- Use design tokens from `src/styles/tokens.ts` and `src/styles/globals.css` — never hardcode raw hex colors.
- Store UI copy in `src/registry/content.ts`.
- Follow **Conventional Commits** (`feat(...)`, `fix(...)`, `test(...)`, `docs(...)`, `chore(...)`).

## Verification

Before opening a pull request, ensure all checks pass:

```bash
npm run lint
npm run test
npm run build
npm run build-storybook
```
