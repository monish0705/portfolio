import Link from 'next/link';
import { ArrowDownRight, ArrowUpRight, ExternalLink, FileText, Github, Linkedin } from 'lucide-react';
import { corePillars, site } from '@/data/site';
import { publishedProjects } from '@/data/projects';

export function Hero() {
  const liveProducts = publishedProjects.filter(p => Boolean(p.liveDemoUrl));

  return (
    <section id="opening" className="hero-section" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="availability-pill">
              <span className="status-dot" />
              <span>{site.availability}</span>
            </div>

            <h1 id="hero-title" className="hero-title">
              Building software for the real world —{' '}
              <em>one thoughtful product at a time.</em>
            </h1>

            <p className="hero-subtitle">
              I’m <strong>{site.name}</strong>, a Computer Science undergraduate (2028) and Independent Software Developer at Tearlake in Bengaluru. I build Python/FastAPI APIs, retrieval-grounded AI features, and full-stack applications with reliable, explainable behavior.
            </p>

            <div className="hero-actions">
              <a className="btn-primary" href="#work">
                <span>Explore Selected Work</span>
                <ArrowDownRight size={15} />
              </a>
              <Link className="btn-secondary" href="/resume">
                <FileText size={15} />
                <span>Resume</span>
              </Link>
              <a
                className="btn-secondary"
                href={site.githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={15} />
                <span>GitHub</span>
              </a>
              <a
                className="btn-secondary"
                href={site.linkedinUrl}
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={15} />
                <span>LinkedIn</span>
              </a>
            </div>

            <div className="hero-meta-row">
              <div className="hero-meta-item">
                <strong>Python · FastAPI · TypeScript · React</strong>
                <span>Primary Stack</span>
              </div>
              <div className="hero-meta-item">
                <strong>356+ Automated Tests</strong>
                <span>Across SAMAY, IntentLocked &amp; ClinicFlow</span>
              </div>
              <div className="hero-meta-item">
                <strong>B.E. CSE · 8.7 / 10 CGPA</strong>
                <span>Sir MVIT, Bengaluru (2028)</span>
              </div>
            </div>
          </div>

          {/* Live Deployed Products Panel */}
          <aside className="live-panel" aria-label="Live deployed products">
            <div className="live-panel-head">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="status-dot" />
                <span className="eyebrow" style={{ color: 'var(--white)' }}>
                  LIVE DEPLOYED PRODUCTS ({liveProducts.length})
                </span>
              </div>
              <span className="eyebrow">VERIFIED LINKS</span>
            </div>

            <div className="live-panel-list">
              {liveProducts.map(product => (
                <div key={product.id} className="live-panel-row">
                  <div style={{ minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <strong>{product.title}</strong>
                      <span className="eyebrow" style={{ fontSize: 10 }}>
                        {product.category}
                      </span>
                    </div>
                    <span>{product.tagline}</span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                    <a
                      href={product.liveDemoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-live"
                      aria-label={`Open live demo for ${product.title}`}
                    >
                      <span>Live</span>
                      <ExternalLink size={12} />
                    </a>
                    <Link
                      href={`/projects/${product.slug}`}
                      className="btn-secondary"
                      style={{ padding: '8px 10px' }}
                      aria-label={`Read case study for ${product.title}`}
                    >
                      <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>

        {/* Core Engineering Pillars */}
        <div className="pillars-grid" aria-label="Engineering pillars">
          {corePillars.map(pillar => (
            <div key={pillar.title} className="pillar-card">
              <strong>{pillar.title}</strong>
              <p>{pillar.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
