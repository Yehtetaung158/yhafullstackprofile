# 02 — Layout & Sections (messi.com/en/ Editorial Flow)

> Page architecture translating `https://messi.com/en/`'s iconic sections into a high-impact React job-application portfolio.

## 1. Navigation Bar (`Navbar` — Minimal Floating + Slide Drawer)
- **Inspiration**: `messi.com/en/` top-left `MENU` trigger + slide-out full-height gradient drawer + top-right compact utility actions.
- **Left**: `MENU` toggle button + `YHA.dev` monogram (opens a sleek `100vh` vertical slide-over navigation drawer with rose-pink gradient `linear-gradient(to bottom, rgba(226,132,165,0.95), rgba(13,12,13,0.98))` or dark obsidian backdrop).
- **Center (Desktop)**: Clean uppercase tracked links (`ABOUT`, `EXPERIENCE`, `PROJECTS`, `STACK`, `CONTACT`) for instant recruiter scanning.
- **Right Actions**:
  - Theme toggle (`Dark` / `Light`)
  - `RESUME` button (`#E284A5` or crisp outline button linking to `/resume/YeHtetAung-CV.pdf`)

## 2. Section Order (Top to Bottom)

### Section 1: Cinematic Hero (`#hero`)
- **Inspiration**: Full-viewport `.tota_pagina` hero with wide-tracked first name (`L I O N E L`), massive bold statement (`M E S S I`), and giant `Big Shoulders Text` background numeral/watermark (`10` -> `DEV` or `01`).
- **Scroll Behavior (Sticky Curtain)**: Hero stays pinned (`md:sticky md:top-16 md:z-0`) while the content layer below (`z-10`, opaque `--bg-primary` with subtle top border, no upward drop shadow) slides upward to cover it, accompanied by a subtle fade & scale-down on scroll (disabled when `prefers-reduced-motion: reduce)`).
- **Elements**:
  - Background: Deep obsidian gradient + subtle geometric grid/radial spotlight + oversized `Big Shoulders Text` watermark (`YE HTET` / `DEV`)
  - Wide-tracked uppercase eyebrow: `Y E   H T E T   A U N G`
  - Massive H1 (`Montserrat` / `Big Shoulders Text`): `FRONTEND DEVELOPER` (with rose-pink `#E284A5` highlight strip)
  - Concise engineering pitch (2 lines)
  - CTAs: `VIEW PROJECTS` (`#E284A5` primary) + `DOWNLOAD CV` (crisp secondary)
  - Social icons row (`GitHub`, `LinkedIn`, `Email`)

### Section 2: Spotlight Cards Strip (`#spotlight` inside Hero/Experience transition)
- **Inspiration**: The 3-column frosted dark `.caixa-partidos` ("Next Match" / Highlights) strip with the elevated center card (`scale(1.04)` on desktop) and solid `#E284A5` top header block.
- **Portfolio Adaptation**: **3 Career & Availability Spotlights**:
  1. Left card: **Current Focus** (`React` + `TypeScript` SPA architecture)
  2. Center elevated card (highlighted): **Target Role** (`Open to Work` — Frontend / React Developer)
  3. Right card: **Code Standards** (`WCAG AA` + `Responsive` + `Clean Data Layer`)

### Section 3: Featured Projects (`#projects`)
- **Inspiration**: Borderless split-arc showcase pairing a scroll-driven C-curve project arc on the left with a stationary editorial detail panel on the right.
- **Layout & Scroll Mechanics**:
  - **Sticky Viewport Lock (`lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)]`)**: Section expands to `100vh - 4rem + (N - 1) * 40vh + 65vh` scroll runway on desktop so the showcase locks cleanly below the navbar without outer or right-panel card borders.
  - **Left Column (`lg:col-span-6`)**: 5-card curved C-arc (`offset -2..+2`, compact `515px` height). During the project-cycling phase, only the left arc rotates through projects `1..N` with full opacity (`opacity: 1`).
  - **Right Column (`lg:col-span-6`)**: Borderless stationary panel displaying the `Projects` heading, description, category filter tabs (`All`, `React`, `UI/UX`, `Full-Stack`), and the active project's details, tech stack, and `Live Demo` / `GitHub` links.
  - **Split-Wing Exit Transition**: Once the final project finishes, the left card column swings/rotates upward-left (`-36vw`, `-24deg`) and the right text column swings/rotates upward-right (`+36vw`, `+24deg`) before fading out, revealing the `#skills` constellation bursting outward up the center (`lg:-mt-[calc(165vh-4rem)]`).
  - **Mobile (`< 1024px`)**: Stacks cleanly with heading/filters on top and full project cards below without arc offsets.

### Section 4: Skills Constellation (`#skills`)
- **Inspiration**: Organic floating diamond (`rotate(45deg)`) and upright rounded-square skill constellation matching the user's wireframe, with counter-rotated crisp horizontal labels (`-rotate-45`).
- **Radial Fan-Out Entrance**: As `#projects` splits left and right, `#skills` tiles burst outward from bottom-center (`50%, 88%`) into their staggered constellation positions (`React` pink diamond, `TypeScript` cyan diamond, `Tailwind`, `Zustand`, `REST APIs`, `Vite`, `WCAG AA`, etc.), with hover/click inspecting each skill's summary.

### Section 5: About / Engineering Brand (`#about`)
- **Inspiration**: `THE MESSI BRAND` full-width split statement block highlighting core values (`excellence, precision, humility` -> `clean code, performance, accessibility`).
- **Layout**: Editorial 2-column grid — left narrative block + right crisp value/highlight cards with rose-pink & cyan accents.

### Section 6: Experience & Timeline (`#experience`)
- **Inspiration**: Clean dark editorial cards with date badge & impact bullets.
- **Per Item**: Role title, company/self-employed, period badge (`#E284A5`), location, bullet highlights, tech tags.

### Section 7: Contact & Black Footer (`#contact`, `Footer`)
- **Inspiration**: High-contrast editorial invitation card + pure `#000000` footer (`Copyright`, legal/contact info, social links).
- **Elements**: Copyable email button, `mailto:` CTA, and `#000000` full-width footer bar.
