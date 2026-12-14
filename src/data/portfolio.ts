export interface NavLinkItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface MetricItem {
  value: string;
  label: string;
  detail: string;
}

export interface ExpertiseItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  visualType: 'microservices' | 'fullstack' | 'cloud' | 'caching' | 'architecture';
  highlights: string[];
  tools: string[];
  architectureNote: string;
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  subtitle: string;
  category: 'Distributed Systems' | 'GenAI & LLM' | 'Full-Stack' | 'Hackathons';
  year: string;
  summary: string;
  problem: string;
  architecture: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  previewVariant: 'gateway' | 'ledger' | 'kube' | 'cache' | 'studio' | 'pipeline';
  githubUrl: string;
  liveUrl?: string;
}

export interface TechPlatformItem {
  id: string;
  name: string;
  category: 'GenAI & Backend' | 'Frontend' | 'Data & Caching' | 'Cloud & Quality';
}

export interface FooterColumn {
  heading: string;
  links: { label: string; href: string; external?: boolean; action?: 'contact' | 'featured' }[];
}

export const SITE_CONFIG = {
  name: 'Anukalp Jain',
  monogram: 'AJ',
  role: 'Full Stack AI Engineer',
  email: 'aanujain1@gmail.com',
  phone: '+91-8602691471',
  phoneHref: 'tel:+918602691471',
  location: 'Bengaluru, India',
  availability: 'Full Stack AI Engineer @ MBRDI • AWS Cloud Practitioner',
  copyrightYear: 2026,
  social: {
    github: 'https://github.com/anukalp1723',
    linkedin: 'https://www.linkedin.com/in/anukalp-jain',
    email: 'mailto:aanujain1@gmail.com',
  },
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#hero', sectionId: 'hero' },
  { label: 'About', href: '#about', sectionId: 'about' },
  { label: 'Expertise', href: '#expertise', sectionId: 'expertise' },
  { label: 'Projects', href: '#projects', sectionId: 'projects' },
  { label: 'Stack', href: '#stack', sectionId: 'stack' },
  { label: 'Contact', href: '#contact', sectionId: 'contact' },
];

export const HERO_CONFIG = {
  badge: 'Full Stack AI Engineer • MBRDI',
  headline: 'Building scalable AI & cloud systems that drive impact',
  subtext:
    'Full Stack AI Engineer (2+ yrs, B.E. 9.1 CGPA) crafting Java 17+ & Spring Boot microservices, Python/LangChain RAG workflows, and React/Angular TypeScript applications on AWS & Kubernetes.',
  primaryCta: "Let's talk",
  secondaryCta: 'View my work',
  featuredStatusLabel: 'Featured work',
  featuredProjectId: 'rzs-repair-time-service',
  frames: {
    totalFrames: 120,
    fps: 30,
    folder: 'hero-frames',
    prefix: 'frame_',
    extension: 'webp',
    fallbackVideo: 'hero-portrait.mp4',
  },
} as const;

export const METRICS: MetricItem[] = [
  {
    value: '2+',
    label: 'Years of Experience',
    detail: 'Mercedes-Benz R&D India (MBRDI) & Intellipaat • B.E. 9.1 CGPA',
  },
  {
    value: '500K+',
    label: 'Daily API Requests',
    detail: 'Java & Spring Boot microservices across 24+ global markets',
  },
  {
    value: '80%+',
    label: 'Automated Test Coverage',
    detail: 'Scaled from 20% via AI-assisted workflows & SonarQube gates',
  },
  {
    value: '-30%',
    label: 'Peak Latency Reduction',
    detail: 'SQL query profiling, parallel pipelines & Redis/Valkey caching',
  },
];

export const EXPERTISE_HEADER = {
  eyebrow: 'WHAT I DO',
  headline: 'Engineering precision from GenAI & backend core to web UI',
  overview:
    'Full SDLC ownership spanning Python/LangChain RAG workflows, cloud-native Java microservices, React/Angular frontends, and automated CI/CD quality gates.',
  ctaLabel: 'Explore all skills',
} as const;

export const EXPERTISE_ITEMS: ExpertiseItem[] = [
  {
    id: 'genai-llm-systems',
    number: '01',
    title: 'Generative AI & LLM Workflows',
    summary:
      'Production Python & LangChain RAG pipelines with agentic task orchestration, structured prompt versioning, and human-in-the-loop verification.',
    visualType: 'architecture',
    highlights: [
      'LangChain & RAG pipelines for automated log triage and technical docs',
      'Prompt engineering, versioning, groundedness checks & latency tuning',
      'AI coding agents integrated into CI/CD with strict human verification',
    ],
    tools: ['Python', 'LangChain', 'RAG', 'Prompt Versioning', 'AI Agents'],
    architectureNote:
      'Every GenAI workflow pairs deterministic groundedness validation and human-in-the-loop review gates so LLM automation stays auditable in enterprise pipelines.',
  },
  {
    id: 'java-microservices',
    number: '02',
    title: 'Java & Spring Boot Microservices',
    summary:
      'High-performance, secure Java 17+ & Spring Boot RESTful APIs built with SOLID principles, OpenAPI contracts, OAuth2/JWT, and rate limiting.',
    visualType: 'microservices',
    highlights: [
      'Serving 500K+ daily requests across 24+ global markets at 70 req/sec',
      'Strict OpenAPI/Swagger validation, idempotency & concurrency safety',
      'Resolved 40+ complex distributed-system issues via root-cause analysis',
    ],
    tools: ['Java 17+', 'Spring Boot', 'OpenAPI', 'OAuth2/JWT', 'REST APIs'],
    architectureNote:
      'Designed around clean domain boundaries, design patterns, and explicit contract validation to maintain predictable availability across global markets.',
  },
  {
    id: 'fullstack-web',
    number: '03',
    title: 'Full-Stack Web Technologies',
    summary:
      'Reusable React.js, Angular, and TypeScript interfaces integrated with OAuth2/JWT-secured APIs and modern Tailwind CSS styling.',
    visualType: 'fullstack',
    highlights: [
      'React Hooks, Angular & strict TypeScript component architectures',
      'Responsive UI design, state management & REST API integration',
      'Cross-functional delivery across product, QA & global Agile teams',
    ],
    tools: ['React.js', 'Angular', 'TypeScript', 'JavaScript ES6+', 'Tailwind CSS'],
    architectureNote:
      'Modular frontend architecture built with reusable typed components, clean hook abstractions, and consistent responsive ergonomics.',
  },
  {
    id: 'databases-caching',
    number: '04',
    title: 'Databases & Distributed Caching',
    summary:
      'Relational SQL query optimization, indexing, and parallel data-matching pipelines backed by Redis / Valkey caching to slash tail latency.',
    visualType: 'caching',
    highlights: [
      'SQL execution plan profiling, indexing & schema design (MySQL)',
      'Redis / Valkey distributed caching cutting peak API latency by 30%',
      'NoSQL experience across MongoDB and Firebase real-time stores',
    ],
    tools: ['Redis / Valkey', 'SQL', 'MySQL', 'MongoDB', 'Firebase'],
    architectureNote:
      'Combining SQL query plan tuning with parallel matching and Redis/Valkey caching eliminates hot-path database bottlenecks under peak load.',
  },
  {
    id: 'cloud-devops-quality',
    number: '05',
    title: 'Cloud, DevOps & Quality Gates',
    summary:
      'Containerized AWS & Kubernetes workloads backed by GitHub Actions CI/CD, SonarQube, Black Duck security scans, and JUnit/Jest suites.',
    visualType: 'cloud',
    highlights: [
      'AWS (S3, IAM), Docker & Kubernetes cluster diagnostics via Lens',
      'GitHub Actions CI/CD pipelines with SonarQube & Black Duck gates',
      'Unit & integration testing (JUnit, Jest) scaled from 20% to 80%+',
    ],
    tools: ['AWS', 'Docker', 'Kubernetes', 'GitHub Actions', 'SonarQube'],
    architectureNote:
      'Automated quality gates enforce test coverage, static analysis, and open-source compliance on every pull request before Kubernetes rollout.',
  },
];

export const ENGINEERING_QUOTE = {
  quote:
    'Recognized with the MBRDI Rockstar Award for end-to-end engineering ownership — uniting resilient microservices, GenAI automation, and high-craft UI.',
  attribution: 'Anukalp Jain',
  role: 'Full Stack AI Engineer • Bengaluru',
} as const;

export const PROJECTS_HEADER = {
  eyebrow: 'EXPERIENCE & PROJECTS',
  headline: 'Work that speaks for itself',
  ctaLabel: 'Browse all projects',
} as const;

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'rzs-repair-time-service',
    title: 'RZS — Repair Time Service',
    subtitle: 'Mercedes-Benz R&D • Java, Spring Boot & K8s',
    category: 'Distributed Systems',
    year: '2024–Present',
    summary:
      'Cloud-native Java 17+ & Spring Boot microservices on AWS and Kubernetes serving 500K+ daily requests across 24+ global markets.',
    problem:
      'Global market workloads demanded strict OpenAPI contract compliance, 70 req/sec rate-limiting protection, and faster peak SQL data matching.',
    architecture:
      'Engineered SOLID Spring Boot microservices on AWS & Kubernetes with OpenAPI validation, optimized SQL execution plans, and parallel pipelines backed by Redis/Valkey caching.',
    metrics: [
      { label: 'Daily Traffic', value: '500K+ reqs' },
      { label: 'Global Reach', value: '24+ markets' },
      { label: 'Peak Latency', value: '-30% faster' },
    ],
    stack: ['Java 17+', 'Spring Boot', 'Redis / Valkey', 'SQL', 'OpenAPI', 'AWS', 'Kubernetes'],
    previewVariant: 'gateway',
    githubUrl: 'https://github.com/anukalp1723',
  },
  {
    id: 'xot-genai-workflows',
    title: 'XOT — GenAI & CI/CD Platform',
    subtitle: 'Mercedes-Benz R&D • Python, LangChain & React',
    category: 'GenAI & LLM',
    year: '2024–Present',
    summary:
      'Internal Python/LangChain RAG & agentic task-orchestration workflows paired with React/Angular UI and automated SonarQube quality gates.',
    problem:
      'Manual log triage, fragmented technical docs, and low 20% test coverage slowed down enterprise release velocity across teams.',
    architecture:
      'Built LangChain RAG pipelines with prompt versioning, groundedness checks, and human-in-the-loop verification; integrated AI coding agents into GitHub Actions + SonarQube alongside React/Angular OAuth2/JWT UIs.',
    metrics: [
      { label: 'Test Coverage', value: '20% → 80%+' },
      { label: 'Workflow', value: 'Agentic RAG' },
      { label: 'Security', value: 'OAuth2 / JWT' },
    ],
    stack: ['Python', 'LangChain', 'RAG', 'React', 'Angular', 'TypeScript', 'GitHub Actions', 'SonarQube'],
    previewVariant: 'studio',
    githubUrl: 'https://github.com/anukalp1723',
  },
  {
    id: 'doorstep-service-system',
    title: 'Door Step Service System',
    subtitle: 'SIH National Finalist • Full-Stack Booking',
    category: 'Full-Stack',
    year: 'SIH Finalist',
    summary:
      'Full-stack on-demand service booking platform connecting users with local service providers with real-time request tracking.',
    problem:
      'Local service discovery lacked transparent real-time booking status updates and mobile-friendly scheduling workflows.',
    architecture:
      'Developed a responsive frontend paired with RESTful backend APIs, structured provider matching, and live booking lifecycle state tracking.',
    metrics: [
      { label: 'Recognition', value: 'SIH Finalist' },
      { label: 'Tracking', value: 'Real-Time' },
      { label: 'Architecture', value: 'RESTful API' },
    ],
    stack: ['React', 'JavaScript', 'REST APIs', 'HTML5', 'CSS3', 'SQL'],
    previewVariant: 'ledger',
    githubUrl: 'https://github.com/anukalp1723',
  },
  {
    id: 'alma-link-platform',
    title: 'Alma-Link Platform',
    subtitle: 'Odisha Govt. Finalist • React & MongoDB',
    category: 'Full-Stack',
    year: 'Govt. Finalist',
    summary:
      'Responsive full-stack web platform built with React, Tailwind CSS, MongoDB, Firebase, and Razorpay payment API integration.',
    problem:
      'Institutions and alumni networks needed a unified web platform supporting real-time feeds, secure authentication, and integrated online payments.',
    architecture:
      'Engineered modular React + Tailwind CSS interfaces backed by RESTful APIs, MongoDB persistence, Firebase services, and Razorpay checkout flows.',
    metrics: [
      { label: 'Recognition', value: 'Odisha Finalist' },
      { label: 'Payments', value: 'Razorpay API' },
      { label: 'Data Layer', value: 'MongoDB + FB' },
    ],
    stack: ['React', 'Tailwind CSS', 'JavaScript', 'MongoDB', 'Firebase', 'Razorpay API'],
    previewVariant: 'cache',
    githubUrl: 'https://github.com/anukalp1723',
  },
  {
    id: 'ev-charging-finder',
    title: 'EV Charging Station Finder',
    subtitle: '2nd Prize — MBRDI Hack-Star • Maps & Web',
    category: 'Hackathons',
    year: 'MBRDI Hack-Star',
    summary:
      'Real-time EV charging station discovery web application powered by Google Maps APIs, JavaScript, and PHP.',
    problem:
      'EV drivers needed fast spatial visibility into nearby charging stations and route availability in real time.',
    architecture:
      'Integrated interactive Google Maps APIs with a responsive JavaScript client and PHP backend endpoints for live station lookup.',
    metrics: [
      { label: 'Award', value: '2nd Prize' },
      { label: 'Event', value: 'MBRDI Hack-Star' },
      { label: 'Mapping', value: 'Google Maps' },
    ],
    stack: ['JavaScript', 'PHP', 'Google Maps API', 'HTML5', 'CSS3'],
    previewVariant: 'kube',
    githubUrl: 'https://github.com/anukalp1723',
  },
  {
    id: 'intellipaat-web-platform',
    title: 'Intellipaat UI & REST Modules',
    subtitle: 'Software Developer Intern • React & MongoDB',
    category: 'Full-Stack',
    year: '2024',
    summary:
      'Reusable React/TypeScript UI component library and RESTful backend APIs backed by relational SQL and MongoDB databases.',
    problem:
      'Multiple internal web views duplicated UI widgets and needed consistent REST API integration and unit test coverage.',
    architecture:
      'Built reusable React/TypeScript & JS components, RESTful backend endpoints across SQL/MongoDB, and automated unit tests in Agile sprints.',
    metrics: [
      { label: 'Duration', value: 'Feb–Jul 2024' },
      { label: 'Storage', value: 'SQL + Mongo' },
      { label: 'Delivery', value: 'Agile Sprints' },
    ],
    stack: ['React', 'TypeScript', 'JavaScript', 'SQL', 'MongoDB', 'HTML5', 'CSS3'],
    previewVariant: 'pipeline',
    githubUrl: 'https://github.com/anukalp1723',
  },
];

export const TECH_STACK: TechPlatformItem[] = [
  // GenAI & Backend
  { id: 'java', name: 'Java 17+', category: 'GenAI & Backend' },
  { id: 'springboot', name: 'Spring Boot', category: 'GenAI & Backend' },
  { id: 'python', name: 'Python', category: 'GenAI & Backend' },
  { id: 'langchain', name: 'LangChain / RAG', category: 'GenAI & Backend' },
  { id: 'openapi', name: 'OpenAPI / REST', category: 'GenAI & Backend' },
  { id: 'oauth', name: 'OAuth2 / JWT', category: 'GenAI & Backend' },
  // Frontend
  { id: 'react', name: 'React.js', category: 'Frontend' },
  { id: 'angular', name: 'Angular', category: 'Frontend' },
  { id: 'typescript', name: 'TypeScript', category: 'Frontend' },
  { id: 'javascript', name: 'JavaScript ES6+', category: 'Frontend' },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'Frontend' },
  // Data & Caching
  { id: 'redis', name: 'Redis / Valkey', category: 'Data & Caching' },
  { id: 'mysql', name: 'MySQL / SQL', category: 'Data & Caching' },
  { id: 'mongodb', name: 'MongoDB', category: 'Data & Caching' },
  { id: 'firebase', name: 'Firebase', category: 'Data & Caching' },
  // Cloud & Quality
  { id: 'aws', name: 'AWS (S3, IAM)', category: 'Cloud & Quality' },
  { id: 'docker', name: 'Docker', category: 'Cloud & Quality' },
  { id: 'kubernetes', name: 'Kubernetes', category: 'Cloud & Quality' },
  { id: 'githubactions', name: 'GitHub Actions', category: 'Cloud & Quality' },
  { id: 'sonarqube', name: 'SonarQube', category: 'Cloud & Quality' },
  { id: 'testing', name: 'JUnit & Jest', category: 'Cloud & Quality' },
];

export const FOOTER_CTA = {
  headline: 'Ready to build something extraordinary?',
  subtext:
    "Whether you're scaling Java/Spring Boot microservices, building GenAI & RAG workflows, or shipping React & Angular products — let's connect.",
  ctaLabel: "Let's talk",
} as const;

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: 'Navigation',
    links: [
      { label: 'Home', href: '#hero' },
      { label: 'About', href: '#about' },
      { label: 'Expertise', href: '#expertise' },
      { label: 'Projects', href: '#projects' },
      { label: 'Tech Stack', href: '#stack' },
    ],
  },
  {
    heading: 'Expertise',
    links: [
      { label: 'Generative AI & LLMs', href: '#expertise' },
      { label: 'Java & Spring Boot', href: '#expertise' },
      { label: 'React & Angular UI', href: '#expertise' },
      { label: 'SQL & Redis Caching', href: '#expertise' },
      { label: 'AWS & Kubernetes', href: '#expertise' },
    ],
  },
  {
    heading: 'Highlights',
    links: [
      { label: 'MBRDI — RZS Case Study', href: '#projects', action: 'featured' },
      { label: 'All Experience & Projects', href: '#projects' },
      { label: 'Full Tech Stack', href: '#stack' },
      { label: 'Send a Message', href: '#contact', action: 'contact' },
    ],
  },
  {
    heading: 'Connect',
    links: [
      { label: 'GitHub (@anukalp1723)', href: SITE_CONFIG.social.github, external: true },
      { label: 'LinkedIn', href: SITE_CONFIG.social.linkedin, external: true },
      { label: SITE_CONFIG.email, href: SITE_CONFIG.social.email, action: 'contact' },
      { label: SITE_CONFIG.phone, href: SITE_CONFIG.phoneHref },
    ],
  },
];
