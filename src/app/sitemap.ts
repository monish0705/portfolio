import type { MetadataRoute } from 'next';
import { site, safeUrl } from '@/data/site';
import { publishedProjects } from '@/data/projects';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = safeUrl(site.websiteUrl)?.replace(/\/$/, '');
  if (!base?.startsWith('https://')) return [];
  return [
    { url: base, priority: 1 },
    { url: `${base}/resume`, priority: 0.9 },
    ...publishedProjects.map(p => ({ url: `${base}/projects/${p.slug}`, priority: 0.8 })),
  ];
}
