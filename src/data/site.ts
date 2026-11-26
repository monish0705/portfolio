export const site = {
  name: 'Monish MR',
  handle: 'monish0705',
  role: 'Software Developer | Backend Engineering, AI/ML & Generative AI',
  headline: 'Engineering dependable backend & applied AI systems.',
  description:
    'Computer Science undergraduate (2028) building Python APIs, retrieval-based AI features, and full-stack products. Focused on structured inputs, source-grounded outputs, validation, persistence, and third-party integrations.',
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
  resumeUrl: '/resume',
  websiteUrl: '',
  availability: 'Seeking Backend, Software Engineering & Applied-AI Internships',
  projectLinks: {} as Record<string, { githubUrl?: string; liveDemoUrl?: string }>,
} as const;

export const experience = [
  {
    id: 'tearlake',
    role: 'Independent Software Developer',
    organization: 'Tearlake',
    location: 'Bengaluru',
    period: 'May 2025 – Present',
    summary:
      'Building workflow-focused web applications and FastAPI services with strict API contracts, reliable persistence, and third-party messaging/CRM integrations.',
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
    id: 'build',
    number: '01',
    title: 'Build',
    subtitle: 'APIs, contracts & systems logic',
    description:
      'Designing deterministic FastAPI services, webhook endpoints, relational schemas, and typed backend boundaries.',
    skills: ['Python', 'JavaScript', 'TypeScript', 'SQL', 'C++', 'FastAPI', 'REST', 'Webhooks'],
    categories: ['Backend & Optimization', 'Automation'],
  },
  {
    id: 'interfaces',
    number: '02',
    title: 'Interfaces',
    subtitle: 'Full-stack product surfaces',
    description:
      'Building responsive React and Next.js applications that expose backend state, citations, and approval gates clearly.',
    skills: ['React', 'Next.js', 'Vite', 'HTML', 'CSS', 'Tailwind'],
    categories: ['Full-stack', 'Marketing Automation'],
  },
  {
    id: 'applied-ai',
    number: '03',
    title: 'Applied AI',
    subtitle: 'Source-grounded generation & retrieval',
    description:
      'Grounding LLM outputs with vector retrieval, strict JSON schemas, and deterministic guardrails that reject unverified claims.',
    skills: ['OpenAI APIs', 'OpenRouter APIs', 'Prompt Design', 'Structured Outputs', 'Embeddings', 'RAG', 'Qdrant'],
    categories: ['AI applications'],
  },
  {
    id: 'data-quality',
    number: '04',
    title: 'Data & Quality',
    subtitle: 'Persistence & automated verification',
    description:
      'Enforcing reliability through PostgreSQL/SQLite persistence, automated pytest/Vitest suites, and browser workflow checks.',
    skills: ['SQLite', 'PostgreSQL', 'Google Sheets', 'pytest', 'Ruff', 'Vitest', 'Browser Workflow Testing'],
    categories: ['Data systems', 'MLOps'],
  },
  {
    id: 'dev-tools',
    number: '05',
    title: 'Dev Tools',
    subtitle: 'Runtime, scheduling & media tooling',
    description:
      'Operating Linux/Docker environments, APScheduler reminder workers, FFmpeg media rendering, and PostGIS spatial queries.',
    skills: ['Git', 'GitHub', 'Docker basics', 'Linux', 'APScheduler', 'FFmpeg', 'PostGIS'],
    categories: ['MLOps', 'Automation'],
  },
] as const;

export const professionalDevelopment = [
  {
    title: 'Harvard CS50x',
    subtitle: 'Introduction to Computer Science',
    status: 'IN PROGRESS',
    provider: 'HarvardX',
  },
  {
    title: 'Microsoft Applied Skills',
    subtitle: 'Build AI-powered Solutions with Azure Database for PostgreSQL',
    status: 'IN PROGRESS',
    provider: 'Microsoft',
  },
  {
    title: 'Kaggle Learn',
    subtitle: 'Intermediate Machine Learning',
    status: 'IN PROGRESS',
    provider: 'Kaggle',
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
