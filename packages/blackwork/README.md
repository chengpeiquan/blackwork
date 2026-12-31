# blackwork

<p>
  <a href='https://www.npmjs.com/package/blackwork'>
    <img src="https://img.shields.io/npm/v/blackwork?color=333&label=npm" />
  </a>
  <a href="https://www.npmjs.com/package/blackwork" target="__blank">
    <img src="https://img.shields.io/npm/dt/blackwork?color=333&label=downloads" />
  </a>
  <a href="https://github.com/chengpeiquan/blackwork" target="__blank">
    <img alt="GitHub stars" src="https://img.shields.io/github/stars/chengpeiquan/blackwork?style=social" />
  </a>
</p>

Blackwork Tattoo style React UI layout for blogs, documentation sites, and other content-driven websites.

Find a component by task in the [entry guide](./llms.txt) or browse the
[component index](./components.md) by import path.

## Install

If the app already has React 19+ and Tailwind CSS v4, install this package:

```bash
pnpm add blackwork @bassist/utils clsx tailwind-merge
```

Add this only when you use `blackwork/form`:

```bash
pnpm add @tanstack/react-form
```

## Usage

Import Tailwind and the Blackwork CSS entry from your app stylesheet:

```css
@import 'tailwindcss';
@import 'blackwork/tailwind.css';
```

Set `--blackwork-font-sans` in your app stylesheet if you want to override Tailwind v4's `font-sans` token.

If you only need the shared theme tokens and globals without scanning Blackwork components, import the lower-level CSS entries directly:

```css
@import 'blackwork/theme.css';
@import 'blackwork/ui-globals.css';
```

In your layout or other components:

```tsx
// e.g. `src/app/page.tsx` or an MDX component
import {
  Alert,
  AlertDescription,
  AlertTitle,
  LayoutFooter,
  LayoutMain,
} from 'blackwork/rsc'

const Page = () => {
  return (
    <LayoutMain>
      <Alert>
        <AlertTitle>Blackwork</AlertTitle>
        <AlertDescription>
          Use the `blackwork/rsc` entry in server components when you only need
          server-renderable primitives.
        </AlertDescription>
      </Alert>

      <LayoutFooter>Blackwork</LayoutFooter>
    </LayoutMain>
  )
}

export default Page
```

For interactive controls, import from `blackwork` in a client component.
For a form that owns field state and validation, use `blackwork/form`:

```tsx
'use client'

import { FieldGroup, Form, useAppForm } from 'blackwork/form'

export const ExampleForm = () => {
  const form = useAppForm({
    defaultValues: { email: '' },
    onSubmit: async ({ value }) => {
      console.log(value)
    },
  })

  return (
    <Form form={form}>
      <FieldGroup>
        <form.AppField
          name="email"
          children={(field) => <field.TextField label="Email" type="email" />}
        />
      </FieldGroup>
      <form.AppForm>
        <form.SubmitButton>Save</form.SubmitButton>
      </form.AppForm>
    </Form>
  )
}
```

### Files, shortcuts, and loading states

Use `Item` for a row with optional `media`, `description`, and `actions`. Use `Attachment` for files: pass a thumbnail through `media`, upload feedback through `statusLabel`, and buttons through `actions`. Your app handles file selection, transfer, and removal.

```tsx
import { Attachment, Item, Kbd, Skeleton, Spinner } from 'blackwork/rsc'

export const FilePanel = () => {
  return (
    <section aria-label="Files">
      <Item actions={<Kbd>⌘K</Kbd>}>Search files</Item>
      <Attachment
        filename="notes.pdf"
        description="PDF · 240 KB"
        statusLabel="Uploaded"
      />
      <Spinner aria-label="Loading more files" />
      <Skeleton className="h-10 w-full" />
    </section>
  )
}
```

### Popovers

```tsx
'use client'

import {
  Checkbox,
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from 'blackwork'

export const FileFilters = () => {
  return (
    <Popover>
      <PopoverTrigger>Filter files</PopoverTrigger>
      <PopoverContent align="start">
        <PopoverTitle>File filters</PopoverTitle>
        <label>
          <Checkbox /> Images only
        </label>
        <PopoverClose>Done</PopoverClose>
      </PopoverContent>
    </Popover>
  )
}
```

## Linting UI controls

Enable `blackwork/prefer-controls` in `oxlint.config.mts` to flag native controls in your JSX and TSX. The plugin ships with `blackwork`. Basslint uses the same Oxlint configuration.

```ts
export default {
  jsPlugins: ['blackwork/lint'],
  rules: {
    'blackwork/prefer-controls': 'error',
  },
}
```

The rule suggests `Button`, `Dialog`, `Select`, `Table`, and `Textarea` for their native counterparts. It recommends `RadioGroup` with `RadioGroupItem` for radio inputs, `Checkbox` for checkboxes, `Slider` for ranges, `Button` for button, submit, and reset inputs, and `Input` for other visible fields. It skips hidden inputs and inputs whose type cannot be determined statically. The rule reports suggestions without rewriting event handlers or form behavior.

To keep specific native controls, use `allow` with a tag name or an input type. For example, this permits native tables and date pickers while still checking other inputs:

```ts
export default {
  jsPlugins: ['blackwork/lint'],
  rules: {
    'blackwork/prefer-controls': [
      'error',
      { allow: ['table', 'input[type=date]'] },
    ],
  },
}
```

For ESLint flat config, import the default export from `blackwork/lint` and register it as `plugins: { blackwork }` alongside the same `rules` in your JSX configuration.
In CommonJS, `require('blackwork/lint')` returns the plugin directly.

## Icons

`blackwork/icons` is removed. Import generic icons from [`lucide-react`](https://lucide.dev) in your app:

```tsx
import { Moon, Search, Sun } from 'lucide-react'
```

Lucide 1.x no longer ships brand logos. Keep GitHub, X, Zhihu, npm, and similar marks next to the feature that needs them.

## Documentation

See the [documentation site](https://ui.chengpeiquan.com) for layouts, widgets, forms, theme, and the few primitives that add behavior on top of shadcn.

Most other primitive usage follows [shadcn/ui](https://ui.shadcn.com/docs/components) patterns.
