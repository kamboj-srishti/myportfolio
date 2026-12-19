export const portfolioData = {
  owner: {
    name: 'Srishti',
    role: 'Frontend Software Engineer',
    company: 'Open Access Technology Inc (OATI)',
    location: 'Mohali, Punjab',
    phone: '+91-9518290349',
    email: 'srishtikamboj1602@gmail.com',
    linkedin: 'https://www.linkedin.com',
    github: 'https://github.com',
    availability: 'Frontend Engineer @ OATI · Mar. 2023 – Present',
    headline:
      'Crafting fast, accessible, and resilient React.js interfaces with semantic HTML5 and modern CSS3.',
    summary:
      'I build production enterprise web applications with a focus on clean component architecture, predictable client state, responsive CSS Grid/Flexbox layouts, and measurable runtime performance.',
  },

  impactMetrics: [
    {
      value: '20%',
      label: 'Faster Page Loads',
      detail: 'Code-splitting, memoization & lean DOM rendering',
    },
    {
      value: '30%',
      label: 'Search UX Accuracy',
      detail: 'Debounced filtering & responsive result states',
    },
    {
      value: '85%',
      label: 'UI Test Coverage',
      detail: '40% fewer regressions with component testing',
    },
    {
      value: '25%',
      label: 'State Sync Speedup',
      detail: 'Normalized client state & optimistic UI flows',
    },
  ],

  frontendPillars: [
    {
      title: 'Semantic HTML5 & Accessibility',
      description:
        'Landmark structure, keyboard-navigable widgets, ARIA dialog/tablist patterns, and WCAG-conscious contrast.',
      code: '<main aria-label="Portfolio">',
    },
    {
      title: 'Pure CSS3 Design Systems',
      description:
        'CSS Custom Properties, CSS Modules, fluid clamp() typography, Grid/Flexbox layouts, and zero-runtime theming.',
      code: 'grid-template-columns: repeat(auto-fit, minmax(280px, 1fr))',
    },
    {
      title: 'React.js Architecture',
      description:
        'Composable hooks, predictable state flows, clean separation of presentation and logic, and smooth UI transitions.',
      code: 'const activeId = useScrollSpy(sections)',
    },
  ],

  skillCategories: ['All', 'HTML & CSS', 'JavaScript & React', 'UI Engineering'],

  skills: [
    {
      name: 'HTML5',
      category: 'HTML & CSS',
      level: 96,
      note: 'Semantic landmarks, forms, native validation, WCAG a11y',
    },
    {
      name: 'CSS3',
      category: 'HTML & CSS',
      level: 94,
      note: 'Grid, Flexbox, Custom Properties, CSS Modules, animations',
    },
    {
      name: 'Responsive Design',
      category: 'HTML & CSS',
      level: 94,
      note: 'Mobile-first fluid layouts, clamp(), media & container queries',
    },
    {
      name: 'React.js',
      category: 'JavaScript & React',
      level: 95,
      note: 'Hooks, composition patterns, custom hooks, performance tuning',
    },
    {
      name: 'JavaScript (ES6+)',
      category: 'JavaScript & React',
      level: 95,
      note: 'Closures, async/await, DOM APIs, Map/Set, modules',
    },
    {
      name: 'JSX',
      category: 'JavaScript & React',
      level: 96,
      note: 'Declarative UI composition, conditional & list rendering',
    },
    {
      name: 'Component Architecture',
      category: 'UI Engineering',
      level: 93,
      note: 'Reusable primitives, controlled/uncontrolled patterns, isolation',
    },
    {
      name: 'State & Data Flow',
      category: 'UI Engineering',
      level: 92,
      note: 'Predictable UI state, caching, debounced search & filtering',
    },
    {
      name: 'Web Performance & Testing',
      category: 'UI Engineering',
      level: 90,
      note: 'IntersectionObserver, lazy rendering, 85% UI test coverage',
    },
  ],

  projectCategories: ['All', 'Enterprise UI', 'Interactive Apps'],

  projects: [
    {
      id: 'websmartgrid',
      title: 'WebSmartGrid',
      subtitle: 'Smart Grid Operations Dashboard',
      category: 'Enterprise UI',
      summary:
        'Real-time operator dashboard for monitoring distributed energy resources (DERs), EV charging stations, and demand response events.',
      stack: ['React.js', 'HTML5', 'CSS3', 'Responsive Grid', 'State Management'],
      metrics: '20% faster UI rendering · High-density responsive layout',
      architectureNotes:
        'Designed a modular dashboard layout using CSS Grid and reusable React data-visualization cards. Focused on zero-jank live updates, clear visual hierarchy for grid operators, and keyboard-accessible controls.',
      highlights: [
        'Built responsive multi-panel telemetry views for DERs and EV charging',
        'Optimized component re-renders and state updates for smoother operator workflows',
        'Enforced consistent spacing, typography, and accessible status indicators',
      ],
    },
    {
      id: 'webtrans',
      title: 'WebTrans',
      subtitle: 'Transmission Reservation Interface',
      category: 'Enterprise UI',
      summary:
        'High-frequency scheduling and reservation web application engineered for rapid data entry, instant filtering, and clear validation feedback.',
      stack: ['React.js', 'JavaScript ES6+', 'CSS3', 'HTML5 Forms', 'UX Caching'],
      metrics: '30% better search accuracy · 25% faster data sync',
      architectureNotes:
        'Architected high-frequency React views with debounced search, optimistic UI states, and structured form validation so dispatchers can filter and reserve transmission slots without friction.',
      highlights: [
        'Implemented responsive data tables with keyboard navigation and sticky headers',
        'Streamlined complex reservation forms with inline HTML5 + React validation',
        'Improved perceived speed with skeleton states and smart client-side caching',
      ],
    },
    {
      id: 'weboms',
      title: 'WebOMS',
      subtitle: 'Outage Management Workflow UI',
      category: 'Enterprise UI',
      summary:
        'Mission-critical outage tracking interface built with strict UI quality standards and comprehensive component test coverage.',
      stack: ['React.js', 'HTML5', 'CSS3', 'Accessibility', 'Component Testing'],
      metrics: '85% UI test coverage · 40% fewer production bugs',
      architectureNotes:
        'Led frontend quality and component testing across multi-step outage workflows. Structured small, single-responsibility React components that are easy to reason about, style, and test.',
      highlights: [
        'Delivered accessible multi-step modal and drawer workflows for outage triage',
        'Built comprehensive user-centric component tests covering edge states',
        'Maintained clean CSS separation to prevent style regressions across releases',
      ],
    },
    {
      id: 'food-order-app',
      title: 'Food Order App',
      subtitle: 'Interactive Cart & Menu Experience',
      category: 'Interactive Apps',
      summary:
        'Responsive ordering SPA featuring dynamic category filtering, live cart state, quantity controls, and smooth modal checkout.',
      stack: ['React.js', 'CSS3 Flexbox/Grid', 'HTML5', 'Custom Hooks'],
      metrics: 'Instant cart updates · Mobile-first responsive UI',
      architectureNotes:
        'Built a clean React SPA demonstrating derived cart totals, debounced menu search, and reusable modal/card primitives without external UI frameworks.',
      highlights: [
        'Real-time cart drawer with quantity controls and itemized summary',
        'Responsive card grid adapting seamlessly from mobile to desktop',
      ],
    },
    {
      id: 'news-weather-suite',
      title: 'News & Weather Suite',
      subtitle: 'API-Driven Frontend Utilities',
      category: 'Interactive Apps',
      summary:
        'Collection of fast, focused frontend apps (News Reader, Weather Forecast, Word Dictionary) showcasing async fetch states and CSS3 polish.',
      stack: ['JavaScript ES6+', 'React.js', 'HTML5', 'CSS3 Animations'],
      metrics: 'Graceful loading/error states · Clean typography',
      architectureNotes:
        'Focused on resilient async UI patterns: loading skeletons, empty states, error boundaries, and crisp readable typography across devices.',
      highlights: [
        'Weather App with dynamic visual states and responsive forecast cards',
        'Word Dictionary & News App with instant search and clean reading layout',
      ],
    },
  ],

  experience: [
    {
      company: 'Open Access Technology Inc (OATI)',
      role: 'Software Developer (Frontend Focus)',
      period: 'Mar. 2023 – Present',
      location: 'Mohali, Punjab',
      highlights: [
        'Engineered and optimized React.js user interfaces, reducing page load and interaction response times by 20%.',
        'Enhanced search and filtering UX in React, improving search accuracy and result clarity by 30%.',
        'Structured predictable client-side state management, improving UI synchronization efficiency by 25%.',
        'Led frontend unit and integration testing to achieve 85% coverage and reduce production UI bugs by 40%.',
      ],
    },
  ],

  education: {
    institution: 'TIMT (Kurukshetra University)',
    degree: 'Master of Computer Applications (MCA)',
    score: '75%',
    period: 'Oct. 2021 – Sept. 2023',
    location: 'Yamunanagar, Haryana',
  },

  certifications: ['Namaste React', 'Namaste JavaScript'],
};
