# Astro Design System

A browsable reference site with **34 pages** of live UI components, layout patterns, and Astro feature demos — all built with Tailwind CSS and ready to copy-paste.

![Homepage](screenshots/homepage.png)

## What's Inside

### Components (15 categories)

Every component renders live with the Tailwind code shown below it. Click **Copy** to grab the code.

![Buttons page with live preview and copyable code](screenshots/buttons.png)

**Included:** Buttons, Cards, Heroes, Forms, Navigation, Badges, Pricing Tables, FAQ Accordions, Testimonials, CTA Sections, Feature Grids, Stats, Footers, Comparison Tables

### Swappable Color Themes

Colors use CSS custom properties. Switch between 4 palettes — Ocean Blue, Forest Green, Royal Purple, Sunset Orange — and every component updates instantly.

| Ocean Blue (default) | Royal Purple |
|---|---|
| ![Blue theme](screenshots/colors-blue.png) | ![Purple theme](screenshots/colors-purple.png) |

### Astro Feature Demos (9 pages)

Live, interactive examples of Astro features with "when to use this" guidance:

![Islands Architecture demo with live counters](screenshots/islands.png)

- **View Transitions** — smooth page animations (enabled site-wide)
- **Islands Architecture** — React components with `client:load` / `client:idle` / `client:visible`
- **Content Collections** — type-safe markdown/data with Zod schemas
- **Dynamic Routes** — `[slug].astro` and `[...slug].astro` patterns
- **Image Optimization** — `astro:assets` with automatic format conversion
- **Middleware** — auth guards, redirects, response headers
- **API Routes** — JSON endpoints at `src/pages/api/`
- **Glob Patterns** — `Astro.glob()` and `import.meta.glob()`

### Layout Patterns (6 templates)

Visual mockups of common page structures with copyable code:

Marketing Homepage, Directory Listing, Detail Page, Blog Post, Landing Page

### Foundations

- **Colors** — Primary scale (50–950), neutrals, semantic colors, live theme switcher
- **Typography** — Type scale, font pairings, heading styles
- **Animations** — Scroll reveals, hover effects, loading states, keyframe library

## Stack

- [Astro 5](https://astro.build) — static site generator
- [Tailwind CSS 3](https://tailwindcss.com) — utility-first styling
- [React](https://react.dev) — interactive islands (CopyButton, Counter, ThemeSwitcher)

## Getting Started

```bash
npm install
npm run dev      # → http://localhost:4321
npm run build    # → ./dist/
```

## How the Color System Works

All primary colors are CSS custom properties defined in `src/styles/global.css`. Tailwind maps `primary-*` classes to these variables:

```css
:root {
  --color-primary-600: #0071e3;  /* Ocean Blue */
}

[data-theme="forest"] {
  --color-primary-600: #16a34a;  /* Forest Green */
}
```

```html
<!-- This button changes color when you switch themes -->
<button class="bg-primary-600 text-white">Get Started</button>
```

To add a new theme, add a `[data-theme="name"]` block in `global.css` with your color scale.

## How to Add a Component Page

1. Create `src/pages/components/my-component.astro`
2. Import the layout and demo wrapper:

```astro
---
import ComponentLayout from '../../layouts/ComponentLayout.astro';
import Demo from '../../components/Demo.astro';
---

<ComponentLayout title="My Component" description="Description here.">
  <Demo title="Variant Name" code={`<button class="...">Click me</button>`}>
    <button class="...">Click me</button>
  </Demo>
</ComponentLayout>
```

3. Add a link in `src/components/Sidebar.astro`
4. Add a link on the homepage at `src/pages/index.astro`

## Project Structure

```
src/
├── styles/global.css           # Design tokens, themes, animations
├── layouts/
│   ├── BaseLayout.astro        # Sidebar + View Transitions shell
│   └── ComponentLayout.astro   # Page header + demo wrapper
├── components/
│   ├── Sidebar.astro           # Left nav with grouped links
│   ├── Demo.astro              # Preview + code block container
│   ├── CodeBlock.astro         # Code display + copy button
│   └── islands/
│       ├── CopyButton.tsx      # Copy-to-clipboard (client:idle)
│       ├── Counter.tsx         # Hydration demo (client:load/idle/visible)
│       └── ThemeSwitcher.tsx   # Live palette swapper (client:load)
└── pages/
    ├── index.astro             # Dashboard with links to everything
    ├── colors.astro            # Color system + theme switcher
    ├── typography.astro        # Type scale + font pairings
    ├── animations.astro        # Scroll reveals, hover effects
    ├── components/             # 15 component category pages
    ├── layouts/                # 6 layout pattern pages
    └── astro/                  # 9 Astro feature demo pages
```

## License

MIT
