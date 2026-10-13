# Monish Raj — Portfolio

A complete Next.js App Router portfolio with a procedural React Three Fiber sculpture, self-hosted typography, responsive editorial sections, accessible controls, and data-driven case-study pages.

## Run locally

Requires Node.js 20.9 or later. The lockfile records the exact installed versions.

```sh
npm ci
npm run dev
```

Open the URL printed by Next.js. Production output is a static site:

```sh
npm run build
```

Deploy the entire `out/` directory on a static host. `npm start` serves this export locally at `http://127.0.0.1:3001`; `next start` is not applicable to a static export. Vercel can detect the Next.js project; on Netlify set the build command to `npm run build` and publish directory to `out`. Configure the host to serve `404.html` with status 404 and preserve directory index URLs. No database, paid service, or email server is required by this portfolio.

Windows: if an npm shim fails to find `npm-cli.js`, invoke your installed npm CLI through Node. In a restricted Windows sandbox, the Next compiler may need normal filesystem access to canonicalize the project directory.

## Personal details

Edit **`src/data/site.ts`**. This is the single configuration for name, headline, description, email, GitHub, LinkedIn, education, location, availability, resume, canonical website URL, and optional project link overrides.

- Your verified email, GitHub, and LinkedIn are configured.
- `resumeUrl: ''` hides resume links everywhere. Add an HTTPS URL or a real path such as `/resume.pdf`, then place that file in `public/`.
- `availability: ''` hides availability claims. Add only an accurate statement.
- `websiteUrl: ''` keeps the local-only build free of invented canonical domains. Set your real HTTPS production URL when deploying; canonical metadata, social-image URLs, sitemap, and robots follow that value. The Open Graph image is already generated at `public/og-image.png`.
- Contact uses real `mailto:` actions and LinkedIn. Copy-email shows success or an actionable failure message. No form pretends to send a message.
- If you later add a form, configure a real delivery endpoint, spam controls, and validation before displaying it.

## Add, edit, remove, reorder, and publish projects

All project content lives in **`src/data/projects.ts`**; its schema lives in **`src/data/schema.ts`**. No gallery JSX or route duplication is needed.

1. Add an entry to the `entries` array. Supply `id`, `slug`, `title`, `shortDescription`, `fullDescription`, `category`, `technologies`, `status`, `featured`, `published`, and `displayOrder`.
2. Use `published: false` until the content is accurate and ready to share. All six supplied projects are currently private. The owner explicitly asked to keep clinic and donation case studies private.
3. Put genuine screenshots in `public/projects/<slug>/`. A cover uses `{ src: '/projects/<slug>/cover.webp', alt: 'Meaningful description' }`. Galleries use the same shape with an optional `caption`. No image is required; original geometric illustrations fill the visual space without pretending to be product screenshots.
4. Add verified stacks and real `githubUrl` / `liveDemoUrl` values. Missing destinations produce no link. Site-wide overrides can be set in `site.projectLinks`, keyed by project ID.
5. Add optional `problem`, `solution`, `keyFeatures`, `architecture`, `technicalChallenges`, `decisionsAndTradeoffs`, `implemented`, `results`, `futureImprovements`, or `caseStudySections`. Missing sections are omitted cleanly.
6. Set `published: true` when ready. Set `featured: true` for priority placement in Work. Lower `displayOrder` values appear first within featured/nonfeatured groups. `category: 'Experiments'` places the entry in Experiments.
7. Run checks and rebuild. The gallery, capability links, `/projects/<slug>/`, next-project links, metadata, and sitemap update from the data.
8. To hide a project, set `published: false` and rebuild/redeploy. To remove it, delete its entry. To edit it, change its data. To reorder it, change `displayOrder`.

Allowed statuses: `concept`, `in development`, `completed`, `deployed`. Allowed categories: `Automation`, `AI applications`, `Full-stack`, `Data systems`, `Experiments`. Runtime Zod validation catches missing required content, duplicate IDs/slugs, malformed slugs, and unsafe external URLs.

```ts
// Shape only: keep unverified examples unpublished.
{
  id: 'your-project',
  slug: 'your-project',
  title: 'Your verified project title',
  shortDescription: 'The specific problem it addresses.',
  fullDescription: 'An accurate account of the implementation.',
  category: 'Full-stack',
  technologies: [], // Only the actual stack.
  status: 'concept',
  featured: false,
  published: false,
  displayOrder: 10,
}
```

The empty-project export includes an internal not-found sentinel because static export needs a generated parameter. It renders the 404 view with noindex; no draft content or draft URL is emitted. Invalid or unpublished project paths have no exported page and resolve through the host's 404 handling.

## Architecture and motion

- `src/components/UniverseScene.tsx`: persistent WebGL neural loom, custom GLSL vertex deformation and flowing surface bands, Fresnel rim lighting, seeded particles, instanced satellite nodes, pointer interpolation, and adaptive pixel ratio.
- `src/components/Experience.tsx`: dynamically loaded canvas, error boundary, static fallback, motion/graphics controls, scroll measurements, section reveals, and restrained magnetic buttons.
- `src/lib/experience.ts`: eight section poses, interpolated across ordinary scrolling without React renders on each frame. Edit position, scale, spread, opacity, and hue here to change choreography.
- `src/components/ArchitectureDiagram.tsx`: progressively revealed connections and keyboard-operable stage buttons with live detail announcements. Nodes accept optional `detail` text; short `description` is the fallback.
- `src/components/ProjectGallery.tsx`: public gallery; an editorial fallback appears while all projects are private.
- `src/app/projects/[slug]/page.tsx`: optional sections, gallery, external links, per-project SEO, and next-project navigation.
- `src/app/globals.css` and `src/app/immersive.css`: base layout and the immersive editorial design, layered illustrations, typography entrances, interaction feedback, and responsive/reduced-motion rules.

The persistent scene caps pixel ratio at 1.4 on desktop and 1 on mobile. Sustained slow frames after warm-up lower desktop DPR to 1. Mobile also uses fewer knot segments and satellites. There are 210 lightweight particles and no postprocessing, fetched textures, or physics. Rendering switches to demand mode when the tab is hidden, when paused, or when reduced motion is requested. The motion control also disables CSS animations and scroll interpolation. The graphics control lets visitors choose the static artwork. Text and navigation are server-rendered outside the canvas; errors leave the fallback artwork in place. No content waits for a scroll trigger.

Three.js owns continuous 3D motion; native Web Animations handle section reveals; CSS handles interface transitions. GSAP and Framer Motion were not added because the existing stack covers these responsibilities without redundant runtimes. The private project data and publication rules are unchanged by the redesign.

## Checks

```sh
npm run typecheck
npm run lint
npm test
npm run test:publish
npm run build
```

`test:publish` creates a separate, ignored directory under `qa/`, adds one published fixture **only to that copy's project data**, builds it, and asserts that its gallery link and detail page exist while draft routes do not. It checks that the real data file remains unchanged. It never publishes the fixture. It keeps isolated build output for inspection and removes the temporary dependency junction. Run it only after finishing edits to `projects.ts`.

`scripts/generate-og.mjs` regenerates the local Open Graph image using Sharp (available with Next). Update the wording there when changing the visual brand. Font licenses are included beside the self-hosted WOFF2 assets.

See `docs/REQUIREMENTS.md` and `docs/VERIFICATION.md` for the implementation audit and actual verification results.
