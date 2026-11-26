import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import path from 'node:path';
import type { ContactInquiryInput } from '@/data/schema';

export interface StoredInquiry {
  id: string;
  name: string;
  email: string;
  inquiryType: ContactInquiryInput['inquiryType'];
  organization: string;
  message: string;
  receivedAt: string;
}

const DATA_DIR = path.resolve(process.cwd(), '.data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');

const rateMap = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

export function checkInquiryRateLimit(clientKey: string, now = Date.now()): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  const recent = (rateMap.get(clientKey) ?? []).filter(ts => now - ts < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    const oldest = recent[0];
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((WINDOW_MS - (now - oldest)) / 1000)),
    };
  }
  recent.push(now);
  rateMap.set(clientKey, recent);
  return { allowed: true, retryAfterSeconds: 0 };
}

export async function readInquiries(): Promise<StoredInquiry[]> {
  try {
    const raw = await readFile(INQUIRIES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveInquiry(input: ContactInquiryInput): Promise<StoredInquiry> {
  await mkdir(DATA_DIR, { recursive: true });
  const existing = await readInquiries();
  const record: StoredInquiry = {
    id: `inq_${randomUUID().slice(0, 8)}`,
    name: input.name,
    email: input.email,
    inquiryType: input.inquiryType,
    organization: input.organization ?? '',
    message: input.message,
    receivedAt: new Date().toISOString(),
  };
  const updated = [record, ...existing].slice(0, 200);
  await writeFile(INQUIRIES_FILE, JSON.stringify(updated, null, 2), 'utf8');
  return record;
}
