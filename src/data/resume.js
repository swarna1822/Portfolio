export const profile = {
  name: 'Swarna Kumar Koppala',
  role: 'Frontend Engineer',
  phone: '+91 7995347442',
  email: 'swarnakumark48@gmail.com',
  linkedin: 'https://www.linkedin.com/in/koppala-swarna-kumar-131919195',
  github: 'https://github.com/swarna1822',
  location: 'Bengaluru, India',
  summary:
    'Frontend Engineer with nearly 4 years of experience building scalable web apps with React.js, Angular, TypeScript, and JavaScript (ES6+). I design reusable UI systems, integrate REST APIs, and ship maintainable, accessible interfaces — translating business requirements into fast, reliable product experiences.',
}

export const navKeys = [
  { id: 'home', legend: 'Esc', sub: 'Home' },
  { id: 'about', legend: 'F1', sub: 'About' },
  { id: 'experience', legend: 'F2', sub: 'Work' },
  { id: 'products', legend: 'F3', sub: 'Apps' },
  { id: 'projects', legend: 'F4', sub: 'Projects' },
  { id: 'skills', legend: 'F5', sub: 'Keys' },
  { id: 'contact', legend: 'F6', sub: 'Hire' },
]

export const experience = [
  {
    company: 'WizCommerce',
    role: 'Software Development Engineer I',
    location: 'Bengaluru',
    dates: 'Oct 2025 – Oct 2026',
    accent: 'amber',
    points: [
      'Developed frontend features for Ella, an AI-powered order-entry platform, and WizOrder, a B2B order-management app, using React.js, TypeScript, Redux, and Material UI.',
      'Improved Review Order page performance by 20% through frontend optimization and bottleneck analysis with Sentry, Google Lighthouse, and Chrome DevTools Performance.',
      'Designed debounced autosave with field-source tracking for extracted, default, and AI-suggested values, cutting redundant API calls by 40%.',
      'Implemented short polling on the submission page to track Ella’s workflow, with live status updates and handling for failures, timeouts, and retries.',
      'Built user management features with three-tier role-based access across order listing, review, and submission workflows.',
      'Built real-time notifications with Pusher, including active-tab alerts, toasts, sound, and five-minute review reminders.',
      'Developed product-swap suggestions and document previews with PDF and image bounding-box overlays. Optimized API sequencing and investigated production issues with Sentry and OpenReplay.',
    ],
  },
  {
    company: 'Agama IT Biz Solutions Pvt. Ltd.',
    role: 'Frontend Developer',
    location: 'Hyderabad',
    dates: 'Jan 2023 — Sep 2025',
    accent: 'mint',
    points: [
      'Migrated legacy Indian Railways FOIS systems to Angular 15 with REST APIs across Terminal, Rake, and Operations Control modules.',
      'Built a React Land Management System with role-based dashboards, geofencing, and a Node.js / Express / MySQL backend.',
      'Implemented role-based login and access control for operational applications.',
      'Collaborated with internal development teams and CRIS QA teams during user acceptance testing.',
    ],
  },
]

export const products = [
  {
    name: 'Ella',
    tag: 'AI order entry',
    stack: 'React · TypeScript · Redux · Material UI · AG Grid',
    points: [
      'Order review and submission for AI-extracted POs: buyers, products, pricing, and quantities.',
      'User management with role-based access and permissions.',
      'Prefill, autosave, business validations, eligibility checks, and error-handling flows.',
      'Real-time updates, notifications, and embedded iframe workflows.',
    ],
  },
  {
    name: 'WizOrder',
    tag: 'B2B orders',
    stack: 'React · TypeScript · Redux · Material UI · AG Grid',
    points: [
      'Tenant-specific configuration and feature-based customizations.',
      'Hierarchical sorting for Collection, Category, and Product via AG Grid Tree Data.',
      'Complex order cases: multiple POs, pricing, discounts, line-item changes, and validation.',
    ],
  },
]

export const projects = [
  {
    name: 'FlowBoard',
    tag: 'Work status tracker',
    stack: 'React · TypeScript · Redux · Material UI',
    live_demo: 'https://flow-board-tau-snowy.vercel.app',
    github: 'https://github.com/swarna1822/FlowBoard',
    points: [
      "Built a multi-project work-status tracker using React 19, TypeScript, Redux, Material UI, and React Router, deployed on Vercel",
      "Developed drag-and-drop Kanban boards with search, assignee, epic, and due-date filters, a backlog view, issue detail modal with comments and status updates, and issue creation",
      "Implemented per-project role-based access (Admin, Manager, Developer, Viewer) using Redux selectors, with project settings for columns, members, and roles",
      "Built login, signup with a password-strength meter, and forgot-password flows using React Hook Form validation, protected routes, and lazy-loaded pages",
      "Added daily team check-ins, notifications, and a reports page with a weekly completion chart and overdue issues"
    ]
  },
  {
    name: 'Pebble',
    tag: 'AI chat app',
    stack: 'React · TypeScript · Redux · Material UI',
    live_demo: 'https://pebble-ai-chat-app.vercel.app',
    github: 'https://github.com/swarna1822/pebble-ai-chat-app',
    points: [
      "Built a browser-based AI chat app using React 18, TypeScript, and Material UI, supporting streamed responses from Google Gemini, Groq, and OpenRouter through OpenAI-compatible APIs",
      "Implemented response streaming using the Fetch API and ReadableStream, with Stop (AbortController), Regenerate, and error handling for invalid API keys, rate limits, and outdated model names",
      "Rendered Markdown content with tables, links, and syntax-highlighted code blocks with a copy button using react-markdown, remark-gfm, and highlight.js",
      "Added chat history persistence using localStorage, demo mode with simulated replies, light/dark/auto themes, keyboard shortcuts, and a responsive layout with a mobile drawer"
    ],
  },
]

export const skillRows = [
  [
    { label: 'JS', name: 'JavaScript (ES6+)' },
    { label: 'TS', name: 'TypeScript' },
    { label: 'HTML', name: 'HTML5' },
    { label: 'CSS', name: 'CSS3' },
    { label: 'PY', name: 'Python' },
  ],
  [
    { label: 'React', name: 'React.js & Hooks' },
    { label: 'Redux', name: 'Redux' },
    { label: 'NG', name: 'Angular' },
    { label: 'MUI', name: 'Material UI' },
    { label: 'RHF', name: 'React Hook Form' },
  ],
  [
    { label: 'REST', name: 'REST APIs' },
    { label: 'Axios', name: 'Axios' },
    { label: 'Grid', name: 'AG Grid' },
    { label: 'Jest', name: 'Jest' },
    { label: 'RTL', name: 'React Testing Library' },
  ],
  [
    { label: 'Git', name: 'Git & GitHub' },
    { label: 'Sentry', name: 'Sentry' },
    { label: 'OR', name: 'OpenReplay' },
    { label: 'Pendo', name: 'Pendo' },
    { label: 'WS', name: 'WebSockets' },
  ],
]

export const education = [
  {
    title: 'MBA (Finance)',
    school: 'Surana College, Bengaluru',
    year: '2022',
  },
  {
    title: 'B.Com (Computer Applications)',
    school: 'Sri Venkateshwara University, Tirupati',
    year: '2019',
  },
]

export const skillGroups = [
  ['Languages', ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3']],
  ['Frameworks & UI', ['React.js', 'Angular', 'Next.js', 'Redux', 'Material UI', 'Tailwind CSS', 'React Hooks', 'React Hook Form', 'React Router', 'React Query']],
  ['APIs & data', ['REST APIs', 'GraphQL', 'gRPC', 'Axios', 'JSON', 'Short polling', 'WebSockets', 'Server-sent events', 'AG Grid', 'AG Grid Tree Data']],
  ['Testing & tools', ['Jest', 'React Testing Library', 'Git', 'GitHub', 'Postman', 'Jira', 'Lighthouse', 'Sentry', 'OpenReplay', 'Pendo', 'Pusher']],
  ['Architecture & performance', ['State management', 'Lazy loading', 'Code splitting', 'Responsive design', 'Form validation']],
  ['Backend exposure', ['Node.js', 'Express.js', 'MySQL']],
]

export const systemDesignGroups = [
  ['Architecture', ['Frontend system design (FSD)', 'High-level design (HLD)', 'Low-level design (LLD)', 'Application architecture', 'Component architecture', 'Modular architecture']],
  ['Design systems', ['Atomic design', 'Component composition', 'Reusable components', 'Design systems']],
  ['Rendering', ['CSR', 'SSR', 'SSG', 'ISR', 'Hydration']],
  ['State management', ['Context API', 'Redux', 'Zustand', 'Server state']],
  ['API integration', ['REST', 'GraphQL', 'gRPC', 'WebSockets', 'SSE', 'Polling']],
  ['Performance', ['Code splitting', 'Lazy loading', 'Virtualization', 'Core Web Vitals']],
  ['Data & caching', ['Databases', 'Browser caching', 'Query caching', 'Data fetching']],
  ['Accessibility & responsive design', ['Semantic HTML', 'WCAG', 'Keyboard navigation', 'ARIA', 'Mobile-first design', 'Cross-browser support']],
  ['Testing & observability', ['Unit testing', 'Integration testing', 'End-to-end testing', 'Monitoring', 'Logging', 'Performance tracking']],
  ['Build & scalability', ['Vite', 'Webpack', 'CI/CD', 'Deployment', 'Micro-frontends', 'Monorepos', 'Shared libraries', 'Scalable applications']],
  ['Other considerations', ['Security', 'Privacy']],
]
