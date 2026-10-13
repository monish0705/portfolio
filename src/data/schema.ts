import { z } from 'zod';

const asset = z.object({ src: z.string().regex(/^\/(?!\/)/), alt: z.string().min(1), caption: z.string().optional() });
const webUrl = z.url().refine(url => url.startsWith('https://'), 'Use a real HTTPS destination');
export const projectSchema = z.object({
  id: z.string().min(1), slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(1), shortDescription: z.string().min(1), fullDescription: z.string().min(1),
  category: z.enum(['Automation', 'AI applications', 'Full-stack', 'Data systems', 'Experiments', 'Marketing Automation', 'MLOps']),
  technologies: z.array(z.string().min(1)),
  status: z.enum(['concept', 'in development', 'completed', 'deployed']),
  featured: z.boolean(), published: z.boolean(), displayOrder: z.number().int().nonnegative(),
  coverImage: asset.optional(), gallery: z.array(asset).default([]),
  problem: z.string().optional(), solution: z.string().optional(),
  keyFeatures: z.array(z.string()).default([]),
  architecture: z.object({ label: z.string(), kind: z.enum(['workflow', 'retrieval', 'agents', 'campaign', 'streaming']), nodes: z.array(z.object({ title: z.string(), description: z.string(), detail: z.string().optional() })).min(1) }).optional(),
  technicalChallenges: z.array(z.string()).default([]), decisionsAndTradeoffs: z.array(z.string()).default([]),
  results: z.array(z.string()).default([]), liveDemoUrl: webUrl.optional(), githubUrl: webUrl.optional(),
  caseStudySections: z.array(z.object({ heading: z.string(), body: z.string() })).default([]),
  implemented: z.array(z.string()).default([]), futureImprovements: z.array(z.string()).default([]),
});
export type Project = z.infer<typeof projectSchema>;
export type ProjectInput = z.input<typeof projectSchema>;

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
