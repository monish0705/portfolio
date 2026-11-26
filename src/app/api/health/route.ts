import { NextResponse } from 'next/server';
import { publishedProjects } from '@/data/projects';
import { site } from '@/data/site';

export const dynamic = 'force-dynamic';

export async function GET() {
  const liveDeployments = publishedProjects
    .filter(p => Boolean(p.liveDemoUrl))
    .map(p => ({ title: p.title, url: p.liveDemoUrl }));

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
      liveDeployments,
      verifiedTestsAcrossRepos: 'SAMAY (202+45), IntentLocked (74+8), ClinicFlow (27)',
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
