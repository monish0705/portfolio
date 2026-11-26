import {
  aiWorkflow,
  experience,
  professionalDevelopment,
  site,
  toolkitGroups,
} from '@/data/site';
import { publishedProjects } from '@/data/projects';

export interface KnowledgeChunk {
  sourceId: string;
  section: string;
  title: string;
  passage: string;
  keywords: string[];
  href?: string;
}

export interface GroundedAnswer {
  answer: string;
  grounded: boolean;
  confidence: 'high' | 'partial' | 'unverified';
  citations: {
    sourceId: string;
    section: string;
    title: string;
    passage: string;
    href?: string;
  }[];
  suggestedQuestions: string[];
}

const STOPWORDS = new Set([
  'the', 'is', 'at', 'which', 'on', 'a', 'an', 'and', 'or', 'for', 'to', 'of',
  'in', 'with', 'about', 'what', 'how', 'does', 'do', 'has', 'have', 'monish',
  'his', 'he', 'are', 'can', 'you', 'me', 'tell', 'show', 'any', 'use', 'used',
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+.#-]+/g, ' ')
    .split(/\s+/)
    .filter(token => token.length > 1 && !STOPWORDS.has(token));
}

export function buildKnowledgeBase(): KnowledgeChunk[] {
  const chunks: KnowledgeChunk[] = [
    {
      sourceId: 'resume:profile',
      section: 'Profile & Education',
      title: 'Background, Education & Availability',
      passage: `${site.name} is a ${site.education.degree} undergraduate at ${site.education.institution} (${site.education.graduation}, CGPA ${site.education.cgpa}), based in ${site.location}. ${site.description} ${site.availability}.`,
      keywords: ['education', 'college', 'smvit', 'visvesvaraya', 'cgpa', '2028', 'bengaluru', 'internship', 'availability', 'degree', 'undergraduate'],
      href: '/resume',
    },
    {
      sourceId: 'resume:contact',
      section: 'Contact & Profiles',
      title: 'Direct Contact & Public Links',
      passage: `Email: ${site.email}, Phone: ${site.phone}, GitHub: ${site.githubUrl} (18 public repositories), LinkedIn: ${site.linkedinUrl}.`,
      keywords: ['email', 'phone', 'contact', 'github', 'linkedin', 'hire', 'reach'],
      href: '/#contact',
    },
    {
      sourceId: 'resume:experience-tearlake',
      section: 'Experience',
      title: `${experience[0].role} at ${experience[0].organization} (${experience[0].period})`,
      passage: `${experience[0].summary} Product execution: ${experience[0].highlights[0].detail} Integration debugging: ${experience[0].highlights[1].detail}`,
      keywords: ['experience', 'tearlake', 'work', 'job', 'developer', 'webhook', 'cors', 'fastapi', 'debugging', 'api'],
      href: '/#experience',
    },
    {
      sourceId: 'resume:ai-workflow',
      section: 'Engineering Process',
      title: 'How Monish Uses AI to Build',
      passage: `Four-stage disciplined workflow: ${aiWorkflow.map(w => `${w.step} ${w.title} (${w.detail})`).join('; ')}. Principle: AI accelerates implementation; tests and explicit rules decide what ships.`,
      keywords: ['ai', 'workflow', 'process', 'scope', 'generate', 'review', 'verify', 'tests', 'lint'],
      href: '/#experience',
    },
    {
      sourceId: 'resume:certs',
      section: 'Professional Development',
      title: 'Active Coursework & Applied Skills',
      passage: professionalDevelopment.map(c => `${c.title} (${c.status}): ${c.subtitle}`).join('. '),
      keywords: ['certifications', 'cs50', 'harvard', 'microsoft', 'azure', 'postgresql', 'kaggle', 'machine learning', 'course'],
      href: '/#experience',
    },
    ...toolkitGroups.map(group => ({
      sourceId: `resume:toolkit-${group.id}`,
      section: 'Toolkit',
      title: `${group.title} — ${group.subtitle}`,
      passage: `${group.description} Technologies: ${group.skills.join(', ')}.`,
      keywords: [...group.skills.map(s => s.toLowerCase()), group.title.toLowerCase(), 'stack', 'skills', 'tech'],
      href: '/#toolkit',
    })),
    ...publishedProjects.map(project => ({
      sourceId: `project:${project.id}`,
      section: `Project · ${project.category}`,
      title: project.title,
      passage: `${project.shortDescription} ${project.problem ? `Problem: ${project.problem} ` : ''}${project.solution ? `Design: ${project.solution} ` : ''}${project.proofMetric ? `Proof: ${project.proofMetric}. ` : ''}Stack: ${project.technologies.join(', ')}.`,
      keywords: [
        project.id,
        project.title.toLowerCase(),
        project.category.toLowerCase(),
        ...project.technologies.map(t => t.toLowerCase()),
        ...(project.proofMetric ? tokenize(project.proofMetric) : []),
      ],
      href: `/projects/${project.slug}`,
    })),
  ];

  return chunks;
}

const DEFAULT_SUGGESTIONS = [
  'Which projects have automated tests?',
  'Tell me about SAMAY and Decimal math',
  'How does Screenwise prevent RAG hallucinations?',
  'What did Monish build at Tearlake?',
];

export function queryKnowledgeBase(question: string): GroundedAnswer {
  const tokens = tokenize(question);
  const chunks = buildKnowledgeBase();

  if (tokens.length === 0) {
    return {
      answer:
        'Please ask a specific question about Monish’s projects (SAMAY, Screenwise, Clinic Automation, IntentLocked, CivicPulse AI, HaqVani, StreamGuard), Tearlake experience, or tech stack.',
      grounded: false,
      confidence: 'unverified',
      citations: [],
      suggestedQuestions: DEFAULT_SUGGESTIONS,
    };
  }

  const scored = chunks
    .map(chunk => {
      const hay = `${chunk.title} ${chunk.section} ${chunk.passage}`.toLowerCase();
      let score = 0;
      for (const token of tokens) {
        if (chunk.keywords.some(k => k === token || k.includes(token))) score += 3;
        if (hay.includes(token)) score += 2;
      }
      return { chunk, score };
    })
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  if (scored.length === 0 || scored[0].score < 3) {
    return {
      answer:
        'No verified source passage in Monish’s resume or GitHub repositories directly supports an answer to that question. Try asking about FastAPI, RAG/Qdrant, automated tests, Tearlake, SAMAY, Screenwise, Clinic Automation, or IntentLocked.',
      grounded: false,
      confidence: 'unverified',
      citations: [],
      suggestedQuestions: DEFAULT_SUGGESTIONS,
    };
  }

  const top = scored.map(item => item.chunk);
  const answer = top.map(item => `${item.title}: ${item.passage}`).join(' ');

  return {
    answer,
    grounded: true,
    confidence: scored[0].score >= 6 ? 'high' : 'partial',
    citations: top.map(({ sourceId, section, title, passage, href }) => ({
      sourceId,
      section,
      title,
      passage,
      href,
    })),
    suggestedQuestions: DEFAULT_SUGGESTIONS,
  };
}
