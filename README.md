# QubeGrid Storefront Theme Customizer

This is a frontend theme customization tool built with Next.js (App Router), React, TypeScript, and Tailwind CSS. It lets you edit different parts of an e-commerce storefront and see the updates immediately in a live preview without any backend.

## What's Included

- **Split-screen editor:** A collapsible left sidebar for settings and a live preview on the right.
- **5 customizable sections:** General (store name, primary/secondary colors, font), Header (logo URL or local file upload, announcement bar, nav links), Hero, Featured Products (heading, count, product selection), and Footer.
- **Desktop & Mobile views:** Toggle between full-width desktop and a `375px` mobile frame.
- **Undo / Redo & Reset:** History tracking for changes, plus a confirmation prompt before resetting to defaults.
- **Drag-and-drop ordering:** Reorder storefront sections directly from the sidebar.
- **Local persistence:** Settings are saved in `localStorage` so they stay after a page reload.

## How It's Structured

- `src/types/theme.ts` — TypeScript interfaces for the theme config, sections, and mock products.
- `src/data/mockTheme.ts` — Default theme values and a small list of sample products.
- `src/hooks/useThemeEditor.ts` — Custom hook that manages theme state, `localStorage` sync, undo/redo history, and section reordering.
- `src/components/ThemeEditor/ThemeCustomizerDashboard.tsx` — Main layout with the top toolbar, collapsible tabbed sidebar, and reset modal.
- `src/components/ThemeEditor/panels/` — Individual form panels (`GeneralPanel`, `HeaderPanel`, `HeroPanel`, `FeaturedProductsPanel`, `FooterPanel`).
- `src/components/ThemeEditor/StorefrontPreview.tsx` — Renders the storefront using CSS custom properties (`--theme-primary`, `--theme-secondary`) so color and font changes apply right away.

## Running Locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

To create a production build:

```bash
npm run build
```
