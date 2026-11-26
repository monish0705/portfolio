import { NextResponse } from 'next/server';
import { publishedProjects } from '@/data/projects';
import { site } from '@/data/site';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    service: 'monish-portfolio-backend',
    owner: site.name,
    github: site.githubUrl,
    runtime: {
      node: process.version,
      uptimeSeconds: Math.round(process.uptime()),
      timestamp: new Date().toISOString(),
    },
    inventory: {
      publishedProjects: publishedProjects.length,
      verifiedAutomatedTestsAcrossRepos: '356+ (SAMAY: 247, IntentLocked: 82, Clinic: 27)',
      endpoints: [
        'GET /api/health',
        'GET /api/projects',
        'GET /api/projects/[slug]',
        'GET /api/github',
        'POST /api/assistant',
        'POST /api/contact',
      ],
    },
  });
}
