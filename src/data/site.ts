export const site = {
  name: 'Monish MR',
  handle: 'monish0705',
  role: 'Software Developer · Backend Engineering, AI/ML & Generative AI',
  headline: 'Building software for the real world — one thoughtful product at a time.',
  description:
    'Computer Science undergraduate (2028) building Python APIs, retrieval-grounded AI features, and full-stack products. Focused on structured inputs, source-grounded outputs, validation, persistence, and third-party integrations.',
  location: 'Bengaluru, India',
  education: {
    degree: 'B.E. Computer Science & Engineering',
    institution: 'Sir M. Visvesvaraya Institute of Technology, Bengaluru',
    graduation: 'Expected 2028',
    cgpa: '8.7 / 10',
  },
  email: 'monishmr2006@gmail.com',
  phone: '+91 91106 75568',
  linkedinUrl: 'https://www.linkedin.com/in/monishraj-tearlake/',
  githubUrl: 'https://github.com/monish0705',
  clinicflowUrl: 'https://clinicflow.sbs',
  resumeUrl: '/resume',
  websiteUrl: '',
  availability: 'Seeking Backend, Software Engineering & Applied-AI Internships',
  projectLinks: {} as Record<string, { githubUrl?: string; liveDemoUrl?: string }>,
} as const;

export const corePillars = [
  {
    title: 'Product Thinking',
    detail: 'Start with a real problem, not a feature list.',
  },
  {
    title: 'Engineering',
    detail: 'Build reliable systems with clear, explainable behavior.',
  },
  {
    title: 'User Experience',
    detail: 'Make powerful tools feel approachable.',
  },
] as const;

export const principles = [
  {
    title: 'Useful AI',
    detail: 'AI should support a real task; important decisions should be understandable and appropriately constrained.',
  },
  {
    title: 'Solid Foundations',
    detail: 'APIs, data models, and integrations should behave reliably in production—not just look good in a demo.',
  },
  {
    title: 'Thoughtful Interfaces',
    detail: 'Good UX is part of the engineering, not a polish layer added at the end.',
  },
  {
    title: 'Honest Project Claims',
    detail: 'Clearly distinguish what runs and passes tests today from what is planned or experimental.',
  },
] as const;

export const buildPipeline = [
  'Real-world problem',
  'Understand the workflow',
  'Design the product',
  'Build the system',
  'Clear, useful & testable',
] as const;

export const experience = [
  {
    id: 'tearlake',
    role: 'Independent Software Developer',
    organization: 'Tearlake',
    location: 'Bengaluru',
    period: 'May 2025 – Present',
    summary:
      'Building workflow-focused web applications and FastAPI services with strict API contracts, reliable persistence, and third-party integrations.',
    highlights: [
      {
        title: 'Product execution',
        detail:
          'Build workflow-focused web apps and FastAPI services; shape API contracts, data models, and third-party integrations.',
      },
      {
        title: 'Integration debugging',
        detail:
          'Trace webhook, authentication, environment, CORS, and deployment issues; strengthen validation, persistence, and failure handling.',
      },
    ],
  },
] as const;

export const aiWorkflow = [
  {
    step: '01',
    title: 'Scope',
    detail: 'brief → tasks, data contracts, acceptance criteria',
  },
  {
    step: '02',
    title: 'Generate',
    detail: 'context-rich prompts for scaffolding and iteration',
  },
  {
    step: '03',
    title: 'Review',
    detail: 'read every diff, probe edge cases',
  },
  {
    step: '04',
    title: 'Verify',
    detail: 'tests, lint, builds, secret scans',
  },
] as const;

export const toolkitGroups = [
  {
    id: 'languages',
    number: '01',
    title: 'Languages',
    subtitle: 'Typed application & systems foundations',
    description:
      'Writing maintainable backend services, frontend interfaces, relational queries, and algorithmic utilities.',
    skills: ['Python', 'TypeScript', 'JavaScript', 'C++', 'SQL'],
    categories: ['Agri-Tech', 'Systems'],
  },
  {
    id: 'backend',
    number: '02',
    title: 'Backend & APIs',
    subtitle: 'Deterministic REST services & webhooks',
    description:
      'Shaping clear API contracts, signed webhook endpoints, background workers, and real-time communication flows.',
    skills: ['FastAPI', 'Node.js', 'Express', 'REST APIs', 'Webhooks', 'WebSockets'],
    categories: ['Live Product', 'Systems', 'Civic Tech'],
  },
  {
    id: 'frontend',
    number: '03',
    title: 'Frontend',
    subtitle: 'Responsive, accessible product surfaces',
    description:
      'Turning complex workflows, citations, maps, and approval gates into clean interactive web interfaces.',
    skills: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'HTML', 'CSS'],
    categories: ['Creative AI', 'Civic Tech', 'Agri-Tech'],
  },
  {
    id: 'data-ai',
    number: '04',
    title: 'Data & Applied AI',
    subtitle: 'Retrieval, structured outputs & persistence',
    description:
      'Pairing vector retrieval and LLM APIs with PostgreSQL/SQLite persistence, schema validation, and deterministic rules.',
    skills: [
      'PostgreSQL',
      'SQLite',
      'Qdrant',
      'OpenAI APIs',
      'OpenRouter',
      'RAG',
      'Structured Outputs',
      'scikit-learn',
      'Google Sheets',
    ],
    categories: ['AI / RAG', 'MLOps'],
  },
  {
    id: 'quality-ops',
    number: '05',
    title: 'Quality & Tooling',
    subtitle: 'Automated testing, containers & spatial/media tools',
    description:
      'Validating behavior with automated test suites, linters, Docker environments, and specialized domain tooling.',
    skills: [
      'pytest',
      'Vitest',
      'Ruff',
      'Browser Workflow Testing',
      'Docker',
      'Git',
      'GitHub',
      'Linux',
      'APScheduler',
      'FFmpeg',
      'PostGIS',
    ],
    categories: ['Creative AI', 'MLOps', 'Civic Tech'],
  },
] as const;

export const professionalDevelopment = [
  {
    title: 'Harvard CS50x',
    subtitle: 'Introduction to Computer Science',
    status: 'IN PROGRESS',
  },
  {
    title: 'Microsoft Applied Skills',
    subtitle: 'Build AI-powered Solutions with Azure Database for PostgreSQL',
    status: 'IN PROGRESS',
  },
  {
    title: 'Kaggle Learn',
    subtitle: 'Intermediate Machine Learning',
    status: 'IN PROGRESS',
  },
] as const;

export function safeUrl(value?: string): string | undefined {
  if (!value) return undefined;
  if (/^\/(?!\/)/.test(value)) return value;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? value : undefined;
  } catch {
    return undefined;
  }
}

export const contactEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(site.email) ? site.email : undefined;
