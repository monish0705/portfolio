import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateProjects, visibleProjects, type ProjectInput } from '../src/data/schema';
import { projects, publishedProjects, getProject } from '../src/data/projects';
import { site, safeUrl, contactEmail } from '../src/data/site';
const entry: ProjectInput = { id: 'test', slug: 'test-project', title: 'Test project', shortDescription: 'A test entry.', fullDescription: 'A local-only test entry.', category: 'Experiments', technologies: [], status: 'concept', published: false, featured: false, displayOrder: 1 };

test('drafts cannot be resolved, listed, or passed into the public gallery', () => {
  assert.equal(publishedProjects.length, 0);
  for (const project of projects) { assert.equal(project.published, false); assert.equal(getProject(project.slug), undefined); }
});
test('publishing and ordering need only project data', () => {
  const list = validateProjects([{ ...entry, id: 'later', slug: 'later', displayOrder: 8, published: true }, { ...entry, id: 'first', slug: 'first', published: true }, entry]);
  assert.deepEqual(visibleProjects(list).map(p => p.slug), ['first', 'later']);
});
test('duplicates, invalid slugs, and unsafe URLs fail validation', () => {
  assert.throws(() => validateProjects([entry, entry]), /Duplicate/);
  assert.throws(() => validateProjects([{ ...entry, slug: '../private' }]));
  assert.throws(() => validateProjects([{ ...entry, githubUrl: 'javascript:alert(1)' }]));
});
test('optional case-study sections default to empty arrays', () => {
  const [project] = validateProjects([entry]);
  assert.deepEqual(project.gallery, []); assert.deepEqual(project.results, []); assert.deepEqual(project.caseStudySections, []);
});
test('contact destinations use the supplied details; resume remains hidden', () => {
  assert.equal(site.name, 'Monish Raj'); assert.equal(contactEmail, 'monishmr2006@gmail.com');
  assert.equal(site.githubUrl, 'https://github.com/monish0705');
  assert.equal(site.linkedinUrl, 'https://www.linkedin.com/in/monishraj-tearlake/');
  assert.equal(safeUrl(site.resumeUrl), undefined);
  assert.equal(safeUrl('javascript:alert(1)'), undefined); assert.equal(safeUrl('//evil.example'), undefined);
});
