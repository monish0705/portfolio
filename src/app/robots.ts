import type { MetadataRoute } from 'next';
import { site, safeUrl } from '@/data/site';
export const dynamic = 'force-static';
export default function robots(): MetadataRoute.Robots { const base = safeUrl(site.websiteUrl)?.replace(/\/$/, ''); return { rules: { userAgent: '*', allow: '/' }, ...(base?.startsWith('https://') ? { sitemap: `${base}/sitemap.xml` } : {}) }; }
