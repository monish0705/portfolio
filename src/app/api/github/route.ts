import { NextResponse } from 'next/server';
import { getGitHubSnapshot } from '@/lib/github';

export const dynamic = 'force-dynamic';

export async function GET() {
  const snapshot = await getGitHubSnapshot();
  return NextResponse.json(snapshot, {
    headers: {
      'Cache-Control': 'public, max-age=120, stale-while-revalidate=300',
    },
  });
}
