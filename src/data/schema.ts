import { z } from 'zod';

const asset = z.object({
  src: z.string().regex(/^\/(?!\/)/),
  alt: z.string().min(1),
  caption: z.string().optional(),
});

const webUrl = z.url().refine(url => url.startsWith('https://'), 'Use a real HTTPS destination');

export const projectCategoryEnum = z.enum([
  'Backend & Optimization',
  'AI applications',
  'Automation',
  'Marketing Automation',
  'Full-stack',
  'MLOps',
  'Data systems',
  'Experiments',
]);

export const projectSchema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(1),
  tagline: z.string().min(1),
  shortDescription: z.string().min(1),
  fullDescription: z.string().min(1),
  category: projectCategoryEnum,
  technologies: z.array(z.string().min(1)),
  status: z.enum(['concept', 'in development', 'completed', 'deployed']),
  featured: z.boolean(),
  published: z.boolean(),
  displayOrder: z.number().int().nonnegative(),
  proofMetric: z.string().optional(),
  repoName: z.string().optional(),
  coverImage: asset.optional(),
  gallery: z.array(asset).default([]),
  problem: z.string().optional(),
  solution: z.string().optional(),
  keyFeatures: z.array(z.string()).default([]),
  architecture: z
    .object({
      label: z.string(),
      kind: z.enum(['workflow', 'retrieval', 'agents', 'campaign', 'streaming', 'optimization']),
      nodes: z
        .array(
          z.object({
            title: z.string(),
            description: z.string(),
            detail: z.string().optional(),
          }),
        )
        .min(1),
    })
    .optional(),
  technicalChallenges: z.array(z.string()).default([]),
  decisionsAndTradeoffs: z.array(z.string()).default([]),
  results: z.array(z.string()).default([]),
  liveDemoUrl: webUrl.optional(),
  githubUrl: webUrl.optional(),
  caseStudySections: z.array(z.object({ heading: z.string(), body: z.string() })).default([]),
  implemented: z.array(z.string()).default([]),
  futureImprovements: z.array(z.string()).default([]),
});

export type Project = z.infer<typeof projectSchema>;
export type ProjectInput = z.input<typeof projectSchema>;

export const contactInquirySchema = z.object({
  name: z.string().trim().min(2, 'Please enter at least 2 characters for your name.').max(100),
  email: z.email('Please provide a valid email address.').max(160),
  inquiryType: z.enum(['Internship / Hiring', 'Backend & AI Project', 'Technical Collaboration']),
  organization: z.string().trim().max(120).optional().default(''),
  message: z
    .string()
    .trim()
    .min(15, 'Please include a short message (at least 15 characters).')
    .max(2000, 'Message must be under 2000 characters.'),
  website: z.string().max(0).optional().default(''),
});

export type ContactInquiryInput = z.infer<typeof contactInquirySchema>;

export const assistantQuerySchema = z.object({
  question: z
    .string()
    .trim()
    .min(3, 'Ask a question of at least 3 characters.')
    .max(300, 'Question must be under 300 characters.'),
});

export function validateProjects(input: unknown): Project[] {
  const projects = z.array(projectSchema).parse(input);
  for (const key of ['id', 'slug'] as const) {
    const values = projects.map(p => p[key]);
    if (new Set(values).size !== values.length) throw new Error(`Duplicate project ${key}`);
  }
  return projects;
}

export function visibleProjects(projects: Project[]) {
  return projects.filter(project => project.published).sort((a, b) => a.displayOrder - b.displayOrder);
}
