# 01 — Design System (Africa Theme & Single-File Tokens)

> Centralized visual rules for the **Africa Theme** (Black, Red, Gold/Yellow, Green). All components read CSS custom properties from `src/styles/index.css` with zero hardcoded hex/rgba values in TSX files.

## 1. Visual Direction / Aesthetic
- **Theme Style**: Vibrant Pan-African Editorial — deep obsidian black surfaces paired with bold Gold/Yellow, Emerald Green, and Crimson Red accents.
- **Default Theme**: `dark` (with Light mode toggle).
- **Single-File Theme Rule**: Never hardcode `#hex` or `rgba(...)` inside `src/components/` or `src/sections/`. Changing the palette in `:root` / `html.dark` inside `src/styles/index.css` updates the entire portfolio at once.

## 2. Color Tokens

### Dark Mode (Primary — Africa Theme)
- `--bg-primary`: `#080808` (deep obsidian black canvas)
- `--bg-secondary`: `#141414` (elevated charcoal surface)
- `--bg-tertiary`: `#1F1F1F` (hover / pill surface)
- `--bg-glass`: `rgba(20, 20, 20, 0.86)` (frosted glass spotlight cards)
- `--bg-footer`: `#000000` (pure black footer band)
- `--text-primary`: `#FAFAFA` (crisp white headings & primary copy)
- `--text-secondary`: `#D4D4D8` (readable light neutral body copy)
- `--text-muted`: `#A1A1AA` (timestamps & metadata)
- `--accent-primary`: `#FACC15` (Pan-African Gold/Yellow — primary CTA, Hero highlight, active tabs)
- `--accent-hover`: `#EAB308`
- `--on-accent`: `#080808` (high-contrast dark text on Gold/Green/Red accents)
- `--accent-cyan`: `#22C55E` (Pan-African Green — secondary accent slot)
- `--accent-coral`: `#EF4444` (Pan-African Red — tertiary accent slot)
- `--accent-navy`: `#15803D` (deep green filter hover accent)
- `--border-subtle`: `rgba(255, 255, 255, 0.14)`
- `--africa-stripe`: `linear-gradient(90deg, #DC2626 0%, #FACC15 50%, #16A34A 100%)`
- `--bg-drawer`: `linear-gradient(to bottom, rgba(220, 38, 38, 0.94) 0%, rgba(250, 204, 21, 0.9) 34%, rgba(22, 163, 74, 0.92) 68%, rgba(8, 8, 8, 0.98) 100%)`

### Light Mode
- `--bg-primary`: `#FAF8F2` (warm ivory canvas)
- `--bg-secondary`: `#FFFFFF`
- `--bg-tertiary`: `#EFECE3`
- `--text-primary`: `#111111`
- `--text-secondary`: `#44403C`
- `--accent-primary`: `#A16207` (accessible deep gold)
- `--on-accent`: `#FFFFFF`
- `--accent-cyan`: `#15803D` (Pan-African Green)
- `--accent-coral`: `#DC2626` (Pan-African Red)
- `--border-subtle`: `rgba(17, 17, 17, 0.12)`

## 3. Typography
- **Display / Watermark / Stat Numbers Font**: `'Big Shoulders Text', sans-serif`
- **Primary Headings & UI Font**: `'Montserrat', sans-serif`
- **Body Reading Font**: `'Source Sans 3', sans-serif`
- **Monospace Font**: `'JetBrains Mono', monospace`

## 4. Layout & Motion Rules
- **Max Content Width**: `1200px`
- **Motion**: All scroll-driven animations (Hero sticky curtain, Projects 5-card C-curve & split-wing exit, Skills diamond constellation fan-out) remain intact and honor `@media (prefers-reduced-motion: reduce)`.
