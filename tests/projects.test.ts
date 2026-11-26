import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  assistantQuerySchema,
  contactInquirySchema,
  validateProjects,
  visibleProjects,
  type ProjectInput,
} from '../src/data/schema';
import { projects, publishedProjects, getProject } from '../src/data/projects';
import { site, safeUrl, contactEmail } from '../src/data/site';
import { queryKnowledgeBase } from '../src/lib/knowledge';
import { checkInquiryRateLimit } from '../src/lib/inquiries';

const sampleEntry: ProjectInput = {
  id: 'test-entry',
  slug: 'test-entry',
  title: 'Test Entry',
  tagline: 'Tagline',
  shortDescription: 'A test entry.',
  fullDescription: 'A local-only test entry.',
  category: 'Experiments',
  technologies: ['TypeScript'],
  status: 'concept',
  published: false,
  featured: false,
  displayOrder: 99,
};

test('all 8 verified resume & GitHub projects are published and resolvable', () => {
  assert.equal(publishedProjects.length, 8);
  for (const slug of [
    'samay-farmer-decision-support',
    'screenwise-resume-interview-rag',
    'clinic-whatsapp-automation',
    'intentlocked-campaign-creator',
    'civicpulse-ai-infrastructure',
    'haqvani-voice-benefit-assistant',
    'streamguard-anomaly-detection',
    'tearlake-lead-intelligence',
  ]) {
    assert.ok(getProject(slug), `Expected project ${slug} to resolve`);
  }
});

test('draft filtering and displayOrder sorting work cleanly', () => {
  const list = validateProjects([
    { ...sampleEntry, id: 'later', slug: 'later', displayOrder: 8, published: true },
    { ...sampleEntry, id: 'first', slug: 'first', displayOrder: 1, published: true },
    sampleEntry,
  ]);
  assert.deepEqual(
    visibleProjects(list).map(p => p.slug),
    ['first', 'later'],
  );
  assert.equal(projects.length, 8);
});

test('duplicates, invalid slugs, and unsafe URLs fail validation', () => {
  assert.throws(() => validateProjects([sampleEntry, sampleEntry]), /Duplicate/);
  assert.throws(() => validateProjects([{ ...sampleEntry, slug: '../private' }]));
  assert.throws(() => validateProjects([{ ...sampleEntry, githubUrl: 'javascript:alert(1)' }]));
});

test('resume contact and profile destinations match verified details', () => {
  assert.equal(site.name, 'Monish MR');
  assert.equal(contactEmail, 'monishmr2006@gmail.com');
  assert.equal(site.githubUrl, 'https://github.com/monish0705');
  assert.equal(site.linkedinUrl, 'https://www.linkedin.com/in/monishraj-tearlake/');
  assert.equal(safeUrl(site.resumeUrl), '/resume');
  assert.equal(safeUrl('javascript:alert(1)'), undefined);
  assert.equal(safeUrl('//evil.example'), undefined);
});

test('contact inquiry & assistant query schemas validate inputs strictly', () => {
  const validInquiry = contactInquirySchema.safeParse({
    name: 'Aarav',
    email: 'aarav@example.com',
    inquiryType: 'Internship / Hiring',
    message: 'Interested in discussing a backend & applied-AI internship role.',
  });
  assert.equal(validInquiry.success, true);

  const botInquiry = contactInquirySchema.safeParse({
    name: 'Bot',
    email: 'bot@example.com',
    inquiryType: 'Internship / Hiring',
    message: 'Spam message that fills the hidden honeypot field.',
    website: 'https://spam.example',
  });
  assert.equal(botInquiry.success, false);

  assert.equal(assistantQuerySchema.safeParse({ question: 'hi' }).success, false);
  assert.equal(assistantQuerySchema.safeParse({ question: 'Tell me about SAMAY' }).success, true);
});

test('grounded knowledge engine cites SAMAY and rejects unverified queries', () => {
  const grounded = queryKnowledgeBase('How does SAMAY use Decimal arithmetic and tests?');
  assert.equal(grounded.grounded, true);
  assert.ok(grounded.citations.some(c => c.sourceId === 'project:samay'));

  const unverified = queryKnowledgeBase('quantum astrophysics spaceship warp drive');
  assert.equal(unverified.grounded, false);
  assert.equal(unverified.citations.length, 0);
});

test('rate limiter allows 5 requests per window and blocks the 6th', () => {
  const key = `test-client-${Date.now()}`;
  for (let i = 0; i < 5; i++) {
    assert.equal(checkInquiryRateLimit(key, 1000 + i).allowed, true);
  }
  const blocked = checkInquiryRateLimit(key, 1010);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfterSeconds > 0);
});
