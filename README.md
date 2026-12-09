# YeHtetAungDeveloper — Frontend-Only React Portfolio

A spec-driven React portfolio repository structured so you can define your design and content clearly in Markdown (`docs/`) before generating code with AI.

## Folder Structure

```text
YeHtetAungDeveloper/
├── AGENTS.md                        # Instructions for AI coding assistants
├── README.md                        # Project overview & workflow
├── docs/                            # Design & content specifications (fill these first)
│   ├── 00-project-brief.md
│   ├── 01-design-system.md
│   ├── 02-layout-and-sections.md
│   ├── 03-content-data.md
│   ├── 04-components-spec.md
│   └── 05-build-checklist.md
├── public/                          # Static assets (no bundling required)
│   ├── images/
│   │   ├── profile/                 # Profile photo / avatar
│   │   └── projects/                # Project thumbnails & screenshots
│   └── resume/                      # CV / Resume PDF
└── src/                             # React application source
    ├── assets/                      # Imported SVGs & local assets
    ├── components/
    │   ├── layout/                  # Navbar, Footer, Container, ThemeToggle
    │   └── ui/                      # Reusable primitives (Button, Card, Badge, etc.)
    ├── data/                        # Portfolio content separated from UI
    ├── hooks/                       # Custom React hooks
    ├── sections/                    # Page sections matching 02-layout-and-sections.md
    ├── styles/                      # Global CSS & design tokens
    └── utils/                       # Pure helper functions
```

## Recommended Workflow

1. **Fill in `docs/`** from `00-project-brief.md` through `04-components-spec.md`.
2. **Add assets** to `public/images/` and `public/resume/`.
3. **Initialize React + Vite** (or ask your AI assistant to scaffold Vite + Tailwind CSS into this workspace).
4. **Build section-by-section** following `docs/05-build-checklist.md`.
