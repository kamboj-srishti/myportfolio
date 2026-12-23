export const portfolioData = {
  owner: {
    name: 'Srishti',
    brandLeft: 'Srishti',
    brandRight: 'Kamboj',
    role: 'Frontend Software Engineer',
    company: 'Open Access Technology Inc (OATI)',
    location: 'Mohali, Punjab',
    phone: '+91-9518290349',
    email: 'srishtikamboj1602@gmail.com',
    linkedin: 'https://www.linkedin.com/in/srishtikamboj',
    github: 'https://github.com/kamboj-srishti',
    photoUrl: '/images/profile.jpeg',
    photoAlt: 'Srishti — Frontend Software Engineer',
    typingRoles: [
      'Frontend Developer',
      'React.js Engineer',
      'UI Architect',
    ],
    availability: 'Frontend Engineer @ OATI · Mar. 2023 – Present',
    summary:
      'I am a Frontend Software Engineer with 3+ years of experience building production enterprise web applications at Open Access Technology Inc (OATI). I specialize in React.js, semantic HTML5, modern CSS3 architecture, predictable client-side state, and measurable runtime performance.',
  },

  skillGroups: [
    {
      title: 'Frontend Core',
      items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'JSX', 'Responsive Design', 'CSS Modules'],
    },
    {
      title: 'React & State',
      items: ['React.js', 'Custom Hooks', 'Context API', 'Component Composition', 'State Sync', 'Client Caching'],
    },
    {
      title: 'UI Engineering',
      items: ['CSS Grid & Flexbox', 'WCAG Accessibility', 'ARIA Patterns', 'HTML5 Validation', 'CSS Custom Properties', 'Fluid Typography'],
    },
    {
      title: 'Performance & Quality',
      items: ['Code Splitting', 'Memoization', 'IntersectionObserver', 'Unit & Integration Testing', 'Debounced Search', 'Git & Vite'],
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
      summary:
        'Engineering high-performance, accessible React.js interfaces for mission-critical energy and grid management platforms.',
      highlights: [
        'Engineered and optimized React.js user interfaces, reducing page load and interaction response times by 20%.',
        'Enhanced search and filtering UX in React, improving search accuracy and result clarity by 30%.',
        'Structured predictable client-side state management, improving UI synchronization efficiency by 25%.',
        'Led frontend unit and integration testing to achieve 85% coverage and reduce production UI bugs by 40%.',
      ],
      skills: ['React.js', 'JavaScript ES6+', 'HTML5', 'CSS3', 'State Management', 'UI Testing'],
    },
  ],

  education: [
    {
      institution: 'TIMT (Kurukshetra University)',
      degree: 'Master of Computer Applications (MCA)',
      score: '75%',
      period: 'Oct. 2021 – Sept. 2023',
      location: 'Yamunanagar, Haryana',
      description:
        'Focused on software engineering, web technologies, data structures, and database management systems.',
    },
  ],

  certifications: [
    {
      title: 'Namaste React',
      issuer: 'NamasteDev',
      description: 'Deep dive into React internals, Fiber, reconciliation, hooks, and scalable frontend architecture.',
    },
    {
      title: 'Namaste JavaScript',
      issuer: 'NamasteDev',
      description: 'Core JavaScript execution context, closures, event loop, promises, and asynchronous patterns.',
    },
  ],
};
