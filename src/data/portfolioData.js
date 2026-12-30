export const PROFILE = {
  name: 'Abdul Rahman M',
  headline: 'Abdul Rahman M.',
  tagline: 'Building ideas into digital experiences.',
  role: 'Computer Science Engineering Student | Full-Stack Developer',
  supportingText:
    "I'm a Computer Science Engineering student passionate about technology, software development and creating useful digital solutions.",
  education: {
    degree: 'B.E. Computer Science and Engineering',
    institution: 'M.I.E.T. Engineering College',
    location: 'Trichy',
  },
  startup: {
    name: 'Zetabyt',
    url: 'https://zetabyt.in',
    role: 'Founder',
  },
  contact: {
    email: 'hello@abdulrahman.dev',
    github: 'https://github.com/',
    linkedin: 'https://linkedin.com/in/',
    instagram: 'https://instagram.com/',
  },
};

export const CORE_SKILLS = [
  {
    id: 'html',
    name: 'HTML',
    category: 'Frontend Foundation',
    description: 'Semantic document architecture, accessible landmarks, and standards-compliant markup.',
    connections: ['css', 'javascript'],
    codeTag: '<markup />',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Visual Systems',
    description: 'Modern layouts, custom properties, responsive grids, and fluid motion design.',
    connections: ['html', 'javascript'],
    codeTag: 'layout { }',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Interactive Logic',
    description: 'Dynamic client-side engineering, DOM orchestration, and asynchronous web applications.',
    connections: ['html', 'css', 'python'],
    codeTag: 'async () =>',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Backend & Scripting',
    description: 'Clean application logic, automation workflows, and structured server-side development.',
    connections: ['javascript', 'sql'],
    codeTag: 'def build():',
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'Data Layer',
    description: 'Relational schema design, structured querying, and reliable data management.',
    connections: ['python'],
    codeTag: 'SELECT *',
  },
];

export const ENGINEERING_DOMAINS = [
  {
    id: 'web-dev',
    title: 'Web Development',
    summary: 'End-to-end web engineering from semantic structure to interactive client experiences.',
    relatedSkills: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'responsive-design',
    title: 'Responsive Design',
    summary: 'Fluid, device-agnostic interfaces tailored for desktop, tablet, and mobile viewports.',
    relatedSkills: ['HTML', 'CSS'],
  },
  {
    id: 'backend-dev',
    title: 'Backend Development',
    summary: 'Structured server-side logic, APIs, and dependable application workflows.',
    relatedSkills: ['Python', 'JavaScript'],
  },
  {
    id: 'database-mgmt',
    title: 'Database Management',
    summary: 'Normalized relational data modeling, integrity constraints, and efficient queries.',
    relatedSkills: ['SQL', 'Python'],
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    summary: 'Intentional visual hierarchy, accessible contrast, and purposeful micro-interactions.',
    relatedSkills: ['CSS', 'JavaScript'],
  },
];

export const PROJECTS = [
  {
    id: 'project-01',
    index: '01',
    title: 'Featured Project Placeholder — Web Platform',
    subtitle: 'Full-Stack Architecture & Interactive UI',
    category: 'Featured Build',
    description:
      'An editable showcase slot designed for a flagship full-stack web application. Replace this description with your project problem statement, architecture, and key outcomes.',
    highlights: [
      'Modular frontend architecture with responsive layout',
      'Structured backend logic and relational database integration',
      'Accessible dual-theme interface with smooth transitions',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Python', 'SQL'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/',
    accentType: 'geometric',
  },
  {
    id: 'project-02',
    index: '02',
    title: 'Project Placeholder — Developer Utility',
    subtitle: 'Automation & Workflow Interface',
    category: 'Software Tooling',
    description:
      'An editable case study slot for a software utility or automation tool. Update with your real repository, screenshots, and technical decisions when ready.',
    highlights: [
      'Clean Python processing pipeline',
      'Intuitive web-based control dashboard',
      'Performance-focused client interactions',
    ],
    tech: ['Python', 'JavaScript', 'HTML', 'CSS'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/',
    accentType: 'network',
  },
  {
    id: 'project-03',
    index: '03',
    title: 'Project Placeholder — Data & Dashboard System',
    subtitle: 'Relational Data Modeling & Visualization',
    category: 'Database & UI',
    description:
      'An editable showcase slot for a database-driven web application. Designed to highlight SQL schema planning, clean UI/UX, and responsive data presentation.',
    highlights: [
      'Normalized SQL schema and query optimization',
      'Responsive grid and mobile-first ergonomics',
      'Clear visual hierarchy and interactive filtering',
    ],
    tech: ['SQL', 'Python', 'CSS', 'JavaScript'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/',
    accentType: 'layers',
  },
];

export const TIMELINE_ITEMS = [
  {
    id: 'edu-1',
    type: 'Education',
    title: 'B.E. Computer Science and Engineering',
    organization: 'M.I.E.T. Engineering College, Trichy',
    period: 'Undergraduate Studies',
    description:
      'Pursuing core computer science fundamentals, software engineering principles, database systems, and full-stack web development.',
    badge: 'Academic',
  },
  {
    id: 'exp-1',
    type: 'Internships',
    title: 'Software & Web Development Internships',
    organization: 'Industry & Technical Programs (Editable)',
    period: 'Internship Experience',
    description:
      'Hands-on internship experiences applying web technologies, collaborative software workflows, and practical problem-solving. Replace or expand with specific organization names.',
    badge: 'Experience',
  },
  {
    id: 'cert-1',
    type: 'Certifications',
    title: 'Technical & Development Certifications',
    organization: 'Verified Learning Tracks (Editable)',
    period: 'Continuous Learning',
    description:
      'Completed certifications strengthening foundations across web development, programming, and database management. Add specific credential titles and issuers here.',
    badge: 'Credentials',
  },
  {
    id: 'ach-chess',
    type: 'Achievements',
    title: 'College House Chess Team Championship Winner',
    organization: 'M.I.E.T. Engineering College',
    period: 'Athletics & Strategy',
    description:
      'Led and competed with the college house chess team to win the championship — sharpening strategic foresight, pattern recognition, and composure under pressure.',
    badge: 'Champion',
  },
  {
    id: 'ach-karate',
    type: 'Extracurriculars',
    title: 'Karate Green Belt',
    organization: 'Martial Arts Discipline',
    period: 'Personal Discipline',
    description:
      'Earned the Karate Green Belt through consistent training, cultivating focus, resilience, and disciplined execution.',
    badge: 'Green Belt',
  },
];

export const ZETABYT_DATA = {
  name: 'Zetabyt',
  tagline: 'Technology Startup — Digital Solutions & Engineering',
  website: 'https://zetabyt.in',
  intro:
    'Founded by Abdul Rahman M, Zetabyt is a technology startup focused on crafting modern digital products, reliable web platforms, and thoughtful software experiences.',
  pillars: [
    {
      title: 'Web & Product Engineering',
      description: 'Designing and building fast, scalable, and responsive web applications tailored for modern businesses.',
    },
    {
      title: 'UI/UX & Digital Craft',
      description: 'Combining clean visual systems with intuitive user journeys that elevate brand credibility.',
    },
    {
      title: 'Custom Software Solutions',
      description: 'Translating practical ideas into dependable, maintainable digital tools and systems.',
    },
  ],
};
