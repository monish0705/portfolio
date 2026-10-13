import type { MetadataRoute } from 'next';
import { site, safeUrl } from '@/data/site';
import { publishedProjects } from '@/data/projects';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap { const base = safeUrl(site.websiteUrl)?.replace(/\/$/, ''); return base?.startsWith('https://') ? [{ url: base, priority: 1 }, ...publishedProjects.map(p => ({ url: `${base}/projects/${p.slug}/`, priority: .8 }))] : []; }
