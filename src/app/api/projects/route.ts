import { NextRequest, NextResponse } from 'next/server';
import { publishedProjects } from '@/data/projects';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const category = searchParams.get('category')?.trim();
  const tag = searchParams.get('tag')?.trim().toLowerCase();
  const query = searchParams.get('q')?.trim().toLowerCase();

  let items = publishedProjects;

  if (category && category !== 'All') {
    items = items.filter(project => project.category === category);
  }
  if (tag) {
    items = items.filter(project =>
      project.technologies.some(t => t.toLowerCase().includes(tag)),
    );
  }
  if (query) {
    items = items.filter(project => {
      const hay = `${project.title} ${project.tagline} ${project.shortDescription} ${project.technologies.join(' ')}`.toLowerCase();
      return hay.includes(query);
    });
  }

  return NextResponse.json({
    count: items.length,
    filters: { category: category ?? 'All', tag: tag ?? null, q: query ?? null },
    projects: items,
  });
}
