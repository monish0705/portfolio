// Unknown destinations are deliberately absent. Add your real values here.
export const site = {
  name: 'Monish mr',
  headline: 'Building Intelligent Systems & Digital Experiences',
  description: 'Monish mr is an AI engineer and creative developer building intelligent systems, AI-powered applications, and full-stack products. Based in Bengaluru, India.',
  location: 'Bengaluru, India',
  education: 'Computer Science Engineering',
  institution: 'Sir M. Visvesvaraya Institute of Technology',
  email: 'monishmr2006@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/monishraj-tearlake/',
  githubUrl: 'https://github.com/monish0705',
  resumeUrl: '',
  websiteUrl: '',
  availability: '',
  projectLinks: {} as Record<string, { githubUrl?: string; liveDemoUrl?: string }>,
};

export function safeUrl(value?: string): string | undefined {
  if (!value) return undefined;
  if (/^\/(?!\/)/.test(value)) return value;
  try { const url = new URL(value); return url.protocol === 'https:' ? value : undefined; } catch { return undefined; }
}
export const contactEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(site.email) ? site.email : undefined;
