# Srishti — Frontend Engineering Portfolio

A focused, zero-bloat frontend portfolio built purely with **semantic HTML5**, **modern CSS3** (Custom Properties, Grid, Flexbox, CSS Modules), and **React.js** — with zero UI component libraries or backend overhead.

## Architecture

```
├── index.html                        # Semantic HTML5 entry point
├── package.json                      # React + ReactDOM + Vite only
├── vite.config.js
└── src/
    ├── main.jsx                      # React 18 StrictMode mount
    ├── App.jsx                       # Top-level semantic layout
    ├── data/
    │   └── portfolioData.js          # Frontend-focused portfolio content
    ├── hooks/
    │   ├── useTheme.js               # Dark/light theme with localStorage & OS sync
    │   ├── useScrollSpy.js           # IntersectionObserver active nav tracking
    │   └── useModal.js               # Accessible modal Escape & scroll-lock hook
    ├── styles/
    │   ├── tokens.css                # CSS3 design tokens & [data-theme] variables
    │   └── global.css                # Reset, focus-visible, skip-link, layout primitives
    └── components/
        ├── common/                   # Inline SVG Icons & SectionHeader
        ├── layout/                   # Sticky glassmorphic Navbar & Footer
        └── sections/                 # Hero, Skills, Projects (+ Modal), Experience, Contact
```

## Running Locally

```powershell
npm install
npm run dev
```

Build for production:

```powershell
npm run build
npm run preview
```
