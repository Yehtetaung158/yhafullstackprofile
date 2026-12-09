# AI Coding & Design Instructions

This repository is a **frontend-only React portfolio** designed for job applications.
Before creating or modifying any code, always follow these rules:

## 1. Read the Specs First
Always treat the `docs/` directory as the single source of truth:
- `docs/00-project-brief.md` — Target roles, stack, and frontend-only constraints.
- `docs/01-design-system.md` — Colors, typography, spacing, radii, shadows, and motion tokens.
- `docs/02-layout-and-sections.md` — Page architecture, section order, and responsive behavior.
- `docs/03-content-data.md` — Personal info, projects, experience, skills, and links.
- `docs/04-components-spec.md` — Component anatomy, variants, states, and accessibility.
- `docs/05-build-checklist.md` — Ordered implementation plan and acceptance criteria.

## 2. Architecture Rules
- **Frontend-only**: No custom backend or database. Static hosting ready (Vercel / Netlify / GitHub Pages).
- **Content separation**: Never hardcode bio, projects, experience, or skill lists inside JSX components. Put all content in `src/data/` and import it into `src/sections/`.
- **Design token fidelity**: Match exact colors, fonts, spacing, and breakpoints defined in `docs/01-design-system.md`. Do not invent random palette colors.
- **Section modularity**: Keep each page section in `src/sections/` and reusable primitives in `src/components/ui/`.

## 3. Quality & Job-Application Standards
- Prioritize fast first load, clean responsive layout (mobile, tablet, desktop), keyboard navigation, and semantic HTML.
- Keep animations subtle and respect `prefers-reduced-motion`.
- Ensure the Resume/CV download link points to `/resume/...` in `public/resume/` and open external links safely (`target="_blank" rel="noopener noreferrer"`).
