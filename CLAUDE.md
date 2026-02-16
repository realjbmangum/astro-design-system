# Design System — site-design-system

A browsable reference site for every UI component, layout pattern, and Astro feature used across the portfolio.

## Stack

- **Framework:** Astro 5
- **Styling:** Tailwind CSS 3 with CSS custom property color tokens
- **Islands:** React (for interactive components like CopyButton, Counter)
- **Build target:** Static site (Cloudflare Pages)

## Color System

All colors use CSS custom properties defined in `src/styles/global.css`. Tailwind maps `primary-*` and `neutral-*` to these variables via `tailwind.config.mjs`.

Themes can be swapped by setting `data-theme` on the root element:
- Default: Ocean Blue
- `data-theme="forest"`: Forest Green
- `data-theme="purple"`: Royal Purple
- `data-theme="sunset"`: Sunset Orange

## Key Files

| File | Purpose |
|------|---------|
| `src/layouts/BaseLayout.astro` | Root layout with sidebar + ViewTransitions |
| `src/layouts/ComponentLayout.astro` | Page wrapper for component/feature docs |
| `src/components/Demo.astro` | Live preview + code block container |
| `src/components/CodeBlock.astro` | Syntax-highlighted code with copy button |
| `src/components/Sidebar.astro` | Navigation sidebar with all page links |
| `src/styles/global.css` | Design tokens + base styles + animations |

## How to Add a New Component Page

1. Create `src/pages/components/my-component.astro`
2. Import `ComponentLayout` and `Demo`:
   ```astro
   ---
   import ComponentLayout from '../../layouts/ComponentLayout.astro';
   import Demo from '../../components/Demo.astro';
   ---
   ```
3. Wrap content in `<ComponentLayout title="..." description="...">`
4. Add demos with `<Demo title="..." code={`...`}>` containing live preview HTML
5. Add the link to `src/components/Sidebar.astro` in the appropriate section
6. Add the link to `src/pages/index.astro` in the homepage grid

## Build

```bash
npm run build    # Build static site
npm run dev      # Dev server on localhost:4321
```
