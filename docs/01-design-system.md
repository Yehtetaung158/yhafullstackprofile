# 01 — Design System (Africa Theme & Single-File Tokens)

> Centralized visual rules for the **Africa Theme** using strictly the 4 Pan-African colors: **Black (`#000000`)**, **Green (`#009E1B`)**, **Yellow (`#FFE600`)**, and **Red (`#DC1414`)**. All components read CSS custom properties from `src/styles/index.css` with zero hardcoded hex/rgba values in TSX files.

## 1. Visual Direction / Aesthetic
- **Theme Style**: Bold Colorful Pan-African Editorial — vibrant multi-zone Green/Yellow/Red/Black backgrounds (`--bg-*-africa`) paired with colorful `.text-africa-gradient` headings and Green/Yellow/Red typography tokens.
- **Default Theme**: `dark` (with Light mode toggle).
- **Single-File Theme Rule**: Never hardcode `#hex` or `rgba(...)` inside `src/components/` or `src/sections/`.

## 2. Color Tokens (Strict 4-Color Africa Palette)

### Dark Mode (Primary)
- `--bg-primary`: `#000000` (pure black canvas)
- `--bg-secondary`: `#0E0E0E` (elevated black card surface)
- `--bg-tertiary`: `#181818` (hover / pill surface)
- `--bg-glass`: `rgba(10, 10, 10, 0.88)` (frosted glass spotlight cards)
- `--bg-footer`: `#000000` (pure black footer band)
- `--text-primary`: `#FFFFFF` (headings & primary copy)
- `--text-secondary`: `#E5E5E5` (body copy)
- `--text-muted`: `#A3A3A3` (metadata)
- `--accent-primary`: `#FFE600` (Africa Yellow — primary CTA, Hero highlight, active tabs)
- `--projects-accent`: `#FFF100` (requested Projects showcase canvas)
- `--projects-grid-line`: `rgba(0, 0, 0, 0.12)` (subtle grid on the fixed Projects canvas)
- `--accent-hover`: `#E6CF00`
- `--on-accent`: `#000000` (pure Black text on Yellow/Green/Red badges & buttons)
- `--accent-cyan`: `#009E1B` (Africa Green — secondary accent slot)
- `--accent-coral`: `#DC1414` (Africa Red — tertiary accent slot)
- `--accent-navy`: `#009E1B` (Africa Green hover accent)
- `--border-subtle`: `rgba(255, 255, 255, 0.16)`
- `--africa-stripe`: `linear-gradient(90deg, #009E1B 0%, #009E1B 33.3%, #FFE600 33.3%, #FFE600 66.6%, #DC1414 66.6%, #DC1414 100%)`

### Light Mode
- `--bg-primary`: `#F5F5F2`
- `--bg-secondary`: `#FFFFFF`
- `--text-primary`: `#000000`
- `--accent-primary`: `#FFE600` (`--on-accent`: `#000000`)
- `--accent-cyan`: `#009E1B`
- `--accent-coral`: `#DC1414`

## 3. Typography & Motion
- **Fonts**: `'Big Shoulders Text'`, `'Montserrat'`, `'Source Sans 3'`, `'JetBrains Mono'`.
- **Motion**: Scroll-driven animations (Hero sticky curtain, Projects showcase, Skills brand reveal) honor `@media (prefers-reduced-motion: reduce)`.
