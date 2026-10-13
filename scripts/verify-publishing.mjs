// Acceptance test in an isolated temporary copy: never publish a fixture.
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync, symlinkSync, rmSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import assert from 'node:assert/strict';
const root = process.cwd();
const qaRoot = path.resolve(root, 'qa');
const testRoot = path.resolve(qaRoot, `publish-fixture-${Date.now()}`);
assert.ok(testRoot.startsWith(qaRoot + path.sep));
if (existsSync(testRoot)) throw new Error('qa/publish-fixture already exists. Inspect it before retrying.');
mkdirSync(testRoot, { recursive: true });
const files = ['src', 'public', 'package.json', 'package-lock.json', 'next.config.ts', 'postcss.config.mjs', 'tsconfig.json'];
try {
  for (const file of files) cpSync(path.join(root, file), path.join(testRoot, file), { recursive: true });
  symlinkSync(path.join(root, 'node_modules'), path.join(testRoot, 'node_modules'), process.platform === 'win32' ? 'junction' : 'dir');
  const dataFile = path.join(testRoot, 'src/data/projects.ts');
  const original = readFileSync(dataFile, 'utf8');
  const fixture = { id: 'acceptance-fixture', slug: 'publishing-acceptance-fixture', title: 'Publishing acceptance fixture', shortDescription: 'Local test fixture only.', fullDescription: 'This entry exists only in the isolated acceptance build.', category: 'Full-stack', technologies: ['TypeScript'], status: 'completed', featured: true, published: true, displayOrder: 0, architecture: { kind: 'workflow', label: 'TEST WORKFLOW', nodes: [{ title: 'Input', description: 'Test input', detail: 'Detailed fixture explanation.' }, { title: 'Output', description: 'Test output' }] } };
  writeFileSync(dataFile, original.replace('const entries: ProjectInput[] = [', `const entries: ProjectInput[] = [\n${JSON.stringify(fixture)},`));
  // Webpack supports the deliberately shared dependency junction in this test copy.
  const build = spawnSync(process.execPath, [path.join(root, 'node_modules/next/dist/bin/next'), 'build', '--webpack'], { cwd: testRoot, stdio: 'inherit', env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1' } });
  assert.equal(build.status, 0, 'Isolated build must pass');
  const home = readFileSync(path.join(testRoot, 'out/index.html'), 'utf8');
  const detail = readFileSync(path.join(testRoot, 'out/projects/publishing-acceptance-fixture/index.html'), 'utf8');
  assert.ok(home.includes('/projects/publishing-acceptance-fixture/'));
  assert.ok(detail.includes('Publishing acceptance fixture'));
  assert.ok(detail.includes('Detailed fixture explanation.'), 'Interactive diagram details must render in case studies');
  for (const slug of ['clinic-whatsapp-automation', 'ai-document-chat', 'donation-management']) {
    assert.ok(!existsSync(path.join(testRoot, 'out/projects', slug)), `Draft route leaked: ${slug}`);
    assert.ok(!home.includes(`/projects/${slug}`), `Draft link leaked: ${slug}`);
  }
  assert.equal(readFileSync(path.join(root, 'src/data/projects.ts'), 'utf8'), original, 'Real project data must be unchanged');
  console.log('PASS: one data-only entry produced a gallery link and detail page. Drafts stayed private. Core layout unchanged.');
} finally {
  // Remove the dependency junction first; never recurse through the shared install.
  const dependencyLink = path.join(testRoot, 'node_modules');
  if (existsSync(dependencyLink)) rmSync(dependencyLink, { recursive: true, force: true });
  // Keep the isolated output for inspection; it is ignored and never packaged.
}
