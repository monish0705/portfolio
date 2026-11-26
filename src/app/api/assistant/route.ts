import { NextRequest, NextResponse } from 'next/server';
import { assistantQuerySchema } from '@/data/schema';
import { queryKnowledgeBase } from '@/lib/knowledge';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const parsed = assistantQuerySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message ?? 'Invalid question payload.',
      },
      { status: 400 },
    );
  }

  const result = queryKnowledgeBase(parsed.data.question);
  return NextResponse.json({
    question: parsed.data.question,
    ...result,
  });
}
