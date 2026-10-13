# Verification — 13 October 2026

## Executed checks

- Next.js production build: passed. Static HTML, assets, 404 view, robots, and sitemap generated.
- TypeScript strict checking: passed.
- ESLint: passed with zero errors/warnings after excluding ignored QA build output.
- Five automated data/configuration tests: passed (private drafts, publishing/order, validation, optional fields, verified contact values).
- Isolated publishing acceptance build: passed. A temporary data-only addition generated its gallery link and `/projects/publishing-acceptance-fixture/` page. Original project data stayed unchanged. Clinic, donation, and RAG draft routes remained absent.
- Production output content search: no private project slugs or DayCraft content present. Private data is not shipped in browser assets.
- HTTP checks: home, robots, sitemap, favicon, OG image, and all three fonts returned 200. Clinic, donation, and unknown project URLs returned 404.

## Real browser inspection

Inspected the actual local page at desktop (1440 × 960), mobile (390 × 844), and narrow mobile (320 × 800) viewport sizes in the Codex in-app browser.

- Genuine canvas rendered the procedural core; the static fallback transitioned out.
- 3D pause control changed to Resume with the pressed state set.
- Work/Contact anchors and mobile navigation changed to the correct fragment destinations.
- Mobile menu focused its first item on open; Escape closed it and returned focus to its trigger.
- Capability tabs responded to taps/clicks and ArrowDown moved to the next panel.
- Copy-email action displayed “Email copied”. Mailto destinations and exact external profiles were inspected without sending email or messages.
- External profile links open with `target="_blank"` and `rel="noreferrer"`.
- No resume link appears.
- No missing local anchor targets; no horizontal page overflow at 390px or 320px.
- Captured desktop/mobile/full-page screenshots under the ignored `qa/screenshots/` directory.
- Browser warning/error logs were empty during inspected sessions.

## Scope and remaining verification

Reduced-motion CSS and the media-query-driven 3D demand-rendering path are implemented. The browser-control surface did not expose OS media emulation, so the system preference was not independently toggled in this session. The manual 3D pause path was exercised. WebGL failure handling and the CSS fallback are implemented, but a forced GPU context-loss test was not run. No Lighthouse/Core Web Vitals score or physical-device performance is claimed. External project services were not run or tested.

One early acceptance run correctly failed its unchanged-data assertion because the main project file was still being edited during the isolated build. It was rerun after those edits finished and passed. An early lint run included temporary generated QA output; the final lint configuration excludes that output and passes.

## Delivery state

Local-only at the owner's explicit request. No source upload or deployment completed. A private, unpublished Sites registration was created before the local-only decision; it contains no portfolio source. The website itself, source, production export, documentation, and tests are in `D:\myself\monish-portfolio`.

Resume, availability, and a production domain remain intentionally unconfigured. All six case-study entries remain private; clinic and donation were explicitly withheld by the owner. Rebuild and redeploy after changing publication flags in the future.
