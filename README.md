# QubeGrid – Theme Customization Interface

## Setup Instructions

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

For a production build:

```bash
npm run build
npm start
```

## Component Architecture & State Management

- **State Management (`src/hooks/useThemeEditor.ts`)**: A custom React hook using `useState`, `useEffect`, and `useCallback` to manage the `ThemeConfig` state, `localStorage` persistence, an undo/redo history stack, section reordering, and reset functionality.
- **Dashboard (`src/components/ThemeEditor/ThemeCustomizerDashboard.tsx`)**: Split-screen layout containing the top toolbar (undo/redo, desktop/mobile toggle, reset confirmation), a collapsible tabbed sidebar, and the live preview area.
- **Customization Panels (`src/components/ThemeEditor/panels/`)**: Modular form components (`GeneralPanel`, `HeaderPanel`, `HeroPanel`, `FeaturedProductsPanel`, `FooterPanel`) that update their respective slice of state.
- **Live Preview (`src/components/ThemeEditor/StorefrontPreview.tsx` & `preview/`)**: Composes `PreviewHeader`, `PreviewHero`, `PreviewProducts`, and `PreviewFooter`, applying `--theme-primary` and `--theme-secondary` CSS variables dynamically.
