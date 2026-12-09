# 04 — Components Specification (messi.com/en/ Edition)

> Component anatomy, variants, and accessibility standards aligned with `docs/01-design-system.md`.

## 1. UI Primitives (`src/components/ui/`)

### `Button`
- **Variants**:
  - `primary`: `#E284A5` (`--accent-primary`) fill with dark `#0D0C0D` bold text, hover `#EC6E99` (`--accent-hover`)
  - `secondary`: `#221F20` (`--bg-secondary`) fill with `1px solid var(--border-subtle)` and `#F5F5F5` text, hover border `#E284A5`
  - `ghost`: Transparent text/icon with hover `#2C282A`
- **Shape**: `rounded-[5px]`, `Montserrat` uppercase or semi-bold tracking.
- **Behavior**: Polymorphic `<button>` or `<a>`, clear `:focus-visible` outline (`2px solid #E284A5`).

### `Badge`
- **Variants**:
  - `default`: Sharp-pill `rounded-[5px]` tag with `--bg-tertiary` and `--text-secondary`
  - `accent`: Rose-pink `#E284A5` or Sky-cyan `#13D4ED` status pill with subtle indicator dot
  - `circle-stat`: `48px–64px` circular counter (`rounded-full border-2 border-[var(--accent-primary)]`) inspired by `.numeros-stats`

### `Card`
- **Variants**:
  - `default`: `rounded-[10px]` border `--border-subtle`, background `--bg-secondary`, hover border `--accent-primary`
  - `glass`: Frosted glass `--bg-glass` with `backdrop-blur-md` (for hero spotlight cards)

### `SectionHeading`
- **Props**: `eyebrow` (wide-tracked uppercase `Montserrat`), `title` (`H2` uppercase `Montserrat`), `watermark` (optional giant outlined `Big Shoulders Text` background word), `subtitle`

## 2. Layout Components (`src/components/layout/`)
- **`Container`**: `max-w-[1200px]` centered with `px-5 md:px-10`.
- **`Navbar`**:
  - Desktop horizontal uppercase nav + active `useScrollSpy` highlight (`#E284A5`)
  - Mobile / Drawer menu with gradient overlay (`linear-gradient(to bottom, rgba(226,132,165,0.94), rgba(13,12,13,0.98))`), `Escape` key closes drawer.
- **`Footer`**: Pure `#000000` background (`--bg-footer`), crisp `#FFFFFF` / `#BBBDC7` text, social links.
- **`ThemeToggle`**: Persists dark/light choice in `localStorage` (defaults to `dark`).

## 3. Accessibility & UX Checklist
- Contrast >= 4.5:1 for all body text (`#F5F5F5` / `#BBBDC7` on `#0D0C0D` and `#221F20`, `#0D0C0D` on `#E284A5`).
- `scroll-mt-20` on section anchors so sticky header never covers headings.
- Zero horizontal overflow (`overflow-x-hidden` on root wrapper when oversized watermark typography is displayed).
