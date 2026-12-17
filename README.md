# bernardo-ds

A small Vue 3 design system in TypeScript, built for my portfolio. It has a button, a chip, and design tokens for light and dark themes. The cobalt blue and square corners come from azulejos, the painted tiles of Lisbon, where I live.

[Open the Storybook](https://bernardo-santos-2001.github.io/bernardo-ds/)

## Development

```bash
pnpm install
pnpm dev              # Storybook at http://localhost:6006
pnpm test             # unit tests and token checks
pnpm build            # type check, then build the library into dist/
pnpm deploy:storybook # build Storybook and publish it to GitHub Pages
```

## Usage

The package is not on npm yet. To try it, run `pnpm build && pnpm pack` and install the `.tgz` file in your project.

```vue
<script setup lang="ts">
import { BDSButton, BDSChip } from "@bernardo-santos/ds";
import "@bernardo-santos/ds/style.css";
</script>

<template>
  <BDSButton label="Download CV" variant="primary" />
  <BDSChip label="Vue 3" />
</template>
```

## Tokens

`style.css` includes the tokens from `src/tokens.css`. Set `data-theme="dark"` on the root element for the dark theme.

| Token                     | Use                           | Light     | Dark      |
| ------------------------- | ----------------------------- | --------- | --------- |
| `--bernardo-ds-accent`    | Primary button, accent chip   | `#1c4690` | `#9dbcf2` |
| `--bernardo-ds-on-accent` | Text on the accent            | `#ffffff` | `#0e1a33` |
| `--bernardo-ds-bg`        | Page background               | `#f6f8fa` | `#0e131c` |
| `--bernardo-ds-card`      | Button and chip background    | `#ffffff` | `#171e2a` |
| `--bernardo-ds-fg`        | Text                          | `#14213a` | `#e8edf5` |
| `--bernardo-ds-fg-soft`   | Secondary text, hover borders | `#4a5a75` | `#a3b0c4` |
| `--bernardo-ds-rule`      | Borders                       | `#b9c4d4` | `#39455a` |

### Sizes

Padding and gaps use one size scale. The larger steps grow on wide screens, so components adapt without their own media queries.

| Token                   | Phones         | From 48rem (768px) |
| ----------------------- | -------------- | ------------------ |
| `--bernardo-ds-size-xs` | 0.25rem (4px)  | 0.25rem (4px)      |
| `--bernardo-ds-size-sm` | 0.5rem (8px)   | 0.5rem (8px)       |
| `--bernardo-ds-size-md` | 0.75rem (12px) | 0.75rem (12px)     |
| `--bernardo-ds-size-lg` | 1rem (16px)    | 1.25rem (20px)     |
| `--bernardo-ds-size-xl` | 1.5rem (24px)  | 1.75rem (28px)     |

Text uses `--bernardo-ds-text-sm`, `-md` and `-lg` (0.75, 0.875 and 1rem). Corners use `--bernardo-ds-radius` (0.25rem) and `--bernardo-ds-radius-sm` (0.125rem). All of them are in `rem`, so they follow the reader's browser font size.

The package does not include the Instrument Sans font. Load it in your app, or the components use the system font.

## Accessibility

The tests check that text colors meet the WCAG AA contrast of 4.5:1 in both themes, and that a disabled link cannot be opened with the keyboard.

## License

[MIT](LICENSE)
