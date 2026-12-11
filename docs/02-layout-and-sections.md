# 02 — Layout & Sections (messi.com/en/ Editorial Flow)

> Page architecture translating `https://messi.com/en/`'s iconic sections into a high-impact React job-application portfolio.

## 1. Navigation Bar (`Navbar` — Minimal Floating + Slide Drawer)
- **Inspiration**: `messi.com/en/` top-left `MENU` trigger + slide-out full-height gradient drawer + top-right compact utility actions.
- **Left**: `MENU` toggle button + `YHA.dev` monogram (opens a sleek `100vh` vertical slide-over navigation drawer with rose-pink gradient `linear-gradient(to bottom, rgba(226,132,165,0.95), rgba(13,12,13,0.98))` or dark obsidian backdrop).
- **Positioning**: Fixed to the top of the viewport, overlays page sections, and does not reserve layout space.
- **Scroll State**: At the top of the page, the navbar background and border are transparent. After scrolling, a rounded translucent light-gray glass surface appears with monochrome dark text and controls.
- **Proverb Contrast**: While the white Burmese Proverb section is active, the Navbar uses a light glass surface and dark controls, including when the site theme is dark.
- **Center (Desktop)**: Clean uppercase tracked links (`ABOUT`, `EXPERIENCE`, `PROJECTS`, `STACK`, `CONTACT`) for instant recruiter scanning.
- **Right Actions**:
  - Theme toggle (`Dark` / `Light`)
  - `RESUME` button (`#E284A5` or crisp outline button linking to `/resume/YeHtetAung-CV.pdf`)

## 2. Section Order (Top to Bottom)

### Section 1: Cinematic Hero (`#hero`)
- **Inspiration**: Full-viewport `.tota_pagina` hero with wide-tracked first name (`L I O N E L`), massive bold statement (`M E S S I`), and giant `Big Shoulders Text` background numeral/watermark (`10` -> `DEV` or `01`).
- **Scroll Behavior**: Hero scrolls normally beneath the fixed Navbar. Its content starts below the overlay, and the section fills the viewport on desktop.
- **Elements**:
  - Background: Flat black canvas with the portrait visual and an oversized white `Big Shoulders Text` watermark (`YE HTET` / `DEV`); no color gradients or Africa palette accents.
  - Wide-tracked uppercase eyebrow: `Y E   H T E T   A U N G`
  - Massive H1 (`Montserrat` / `Big Shoulders Text`): `FRONTEND DEVELOPER` in white.
  - Concise engineering pitch (2 lines)
  - CTAs: `VIEW PROJECTS` + `DOWNLOAD CV` with white text and monochrome surfaces.
  - Social icons row (`GitHub`, `LinkedIn`, `Email`)

### Section 2: Skills Marquee
- Full-width skill-icon marquee at the bottom of the Hero, using the Navbar's translucent light glass background and dark icons/text. It moves right to left; reduced-motion users can start or pause it manually.

### Interlude: Burmese Proverb (`#proverb`)
- A centered full-viewport-height section directly after the Hero, sticky beneath the navbar with a white background, quotation icon, oversized Burmese proverb, and a concise explanation. The Projects surface overlays it while scrolling.
- The proverb and supporting copy live in `src/data/proverb.ts`.

### Section 3: Featured Projects (`#projects`)
- **Inspiration**: Fixed bright yellow (`#FFF100`) grid canvas with the active project name and description on one side, and its image with compact technology boxes on the other.
- **Layout & Scroll Mechanics**:
  - **Sticky Viewport Lock (`lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)]`)**: Section expands to `100vh - 4rem + (N - 1) * 40vh + 65vh` scroll runway on desktop so the showcase locks cleanly below the navbar without outer or right-panel card borders.
  - Scrolling cycles through the project name, description, image, and technology boxes together; horizontal progress segments remain visible and can be selected directly.
  - The project canvas and showcase stay pinned during the final 65vh; `#skills` overlays them from below instead of the projects fading or moving away (`lg:-mt-[65vh]`).
  - On mobile, the image and text stack vertically and progress segments can select projects.

### Section 4: Skills Brand Reveal (`#skills`)
- **Background**: Full-bleed `/images/profile/animation_girl.jpg` with no color overlay.
- **Navbar layering**: The full-viewport sticky canvas starts at the top of the viewport, beneath the fixed Navbar. Oversized letters continue behind the Navbar rather than being clipped at its lower edge.
- **Scroll Motion**: The yellow `YHAUNG.DEV` wordmark emerges from the right, moves left, and scales up as the section scrolls into view. The previous skill tiles and cards are removed.

### Section 5: About / Engineering Brand (`#about`)
- **Inspiration**: `THE MESSI BRAND` full-width split statement block highlighting core values (`excellence, precision, humility` -> `clean code, performance, accessibility`).
- **Layout**: Editorial 2-column grid — left narrative block + right crisp value/highlight cards with rose-pink & cyan accents.

### Section 6: Experience & Timeline (`#experience`)
- **Inspiration**: Clean dark editorial cards with date badge & impact bullets.
- **Per Item**: Role title, company/self-employed, period badge (`#E284A5`), location, bullet highlights, tech tags.

### Section 7: Contact & Black Footer (`#contact`, `Footer`)
- **Inspiration**: High-contrast editorial invitation card + pure `#000000` footer (`Copyright`, legal/contact info, social links).
- **Elements**: Copyable email button, `mailto:` CTA, and `#000000` full-width footer bar.
