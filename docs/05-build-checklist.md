# 05 — Build Checklist (messi.com/en/ Design Implementation)

## Phase 1: Design System & Fonts
- [x] Configure Google Fonts (`Big Shoulders Text`, `Montserrat`, `Source Sans 3`, `JetBrains Mono`) in `index.html`
- [x] Define `messi.com/en/` color tokens (`#0D0C0D`, `#221F20`, `#E284A5`, `#13D4ED`, `#FE616A`, `#000000`) in `src/styles/index.css`
- [x] Add `.text-stroke-accent` utility for giant outlined `Big Shoulders Text` watermarks

## Phase 2: Data Layer (`src/data/`)
- [x] `profile.ts` — Hero headlines, spotlight highlights, brand statement, social links
- [x] `experience.ts` — Timeline roles and highlights
- [x] `projects.ts` — Featured projects and category filters
- [x] `skills.ts` — Interactive category tabs (`ALL`, `FRONTEND`, `STYLING`, `STATE & API`, `TOOLING`) with metrics

## Phase 3: UI & Layout Components
- [x] `Button`, `Badge`, `Card`, `SectionHeading` updated with `5px`/`10px` editorial radii and `#E284A5` tokens
- [x] `Navbar` with gradient slide-out drawer + `Footer` with `#000000` band

## Phase 4: Sections
- [x] `Hero` — Full-bleed dark editorial hero + giant watermark + 3 frosted-glass spotlight cards
- [x] `Projects` — Category filter tabs (`#E284A5` active, `#2E3B58` hover) + zoom-hover cards
- [x] `About` — Editorial brand statement section
- [x] `Experience` — Timeline cards with rose-pink period badges
- [x] `Skills` — `messi.com` stats-inspired interactive tab switcher + outlined watermark + gradient bars
- [x] `Contact` — Direct email & copy-email CTA card

## Phase 5: Verification
- [ ] Run `npm run build` (`tsc -b && vite build`) with zero errors
- [ ] Run `npm run dev` and inspect desktop & mobile responsive layouts
