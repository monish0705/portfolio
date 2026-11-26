import { NextRequest, NextResponse } from 'next/server';
import { contactInquirySchema } from '@/data/schema';
import { checkInquiryRateLimit, saveInquiry } from '@/lib/inquiries';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  const clientIp =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'local-client';

  const rate = checkInquiryRateLimit(clientIp);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: `Too many requests. Please wait ${rate.retryAfterSeconds}s before submitting again.`,
      },
      {
        status: 429,
        headers: { 'Retry-After': String(rate.retryAfterSeconds) },
      },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const parsed = contactInquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: 'Validation failed.',
        issues: parsed.error.issues.map(issue => ({
          field: issue.path.join('.') || 'body',
          message: issue.message,
        })),
      },
      { status: 400 },
    );
  }

  const saved = await saveInquiry(parsed.data);
  return NextResponse.json(
    {
      status: 'persisted',
      receipt: {
        id: saved.id,
        receivedAt: saved.receivedAt,
        inquiryType: saved.inquiryType,
      },
      message:
        'Inquiry validated and saved to the local backend store. You can also email monishmr2006@gmail.com directly for fastest response.',
    },
    { status: 201 },
  );
}
