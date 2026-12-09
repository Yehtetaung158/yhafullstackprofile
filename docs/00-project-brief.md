# 00 — Project Brief

> Spec-driven brief for Ye Htet Aung's frontend-only React portfolio, styled after the editorial athletic luxury aesthetic of **messi.com/en/**.

## 1. Goal & Target Audience
- **Owner Name**: Ye Htet Aung
- **Target Job Role(s)**: Frontend Developer / React & TypeScript Developer
- **Target Audience**: Tech recruiters, engineering managers, hiring teams
- **Primary Call-To-Action (CTA)**:
  1. Explore Featured Projects
  2. Download Resume (PDF)
  3. Contact via Email / LinkedIn / GitHub

## 2. Scope & Constraints (Frontend-Only)
- **Architecture**: Static SPA (Single Page Application) — no custom backend server or database.
- **Tech Stack**:
  - Framework: React (Vite)
  - Language: TypeScript
  - Styling: Tailwind CSS + CSS Custom Properties (`src/styles/index.css`)
  - Icons: `lucide-react`
- **Contact Form Strategy** (frontend-only):
  - Option A: Direct `mailto:` + copy-email button (zero dependencies)
  - *Selected*: Option A
- **Deployment Target**: Vercel / Netlify / GitHub Pages

## 3. Design Direction Reference
- **Visual Benchmark**: `https://messi.com/en/`
- **Core Aesthetic**: Full-bleed dark editorial canvas (`#000000` / `#221F20`), oversized condensed display typography (`Big Shoulders Text`) with outlined stroke watermarks, wide-tracked uppercase labels (`Montserrat`), frosted glass spotlight cards (`backdrop-filter`), and high-contrast Rose Pink (`#E284A5`) & Sky Cyan (`#13D4ED`) accents.

## 4. Non-Goals (Out of Scope)
- No login/admin dashboard
- No custom backend CMS or database
- No heavy blocking splash loaders or third-party trackers
