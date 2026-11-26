import Link from 'next/link';
import {
  ArrowDownRight,
  ArrowUpRight,
  FileText,
  Github,
  Linkedin,
  Mail,
  Terminal,
} from 'lucide-react';
import { site } from '@/data/site';

const ribbonItemsLime = [
  'BACKEND ENGINEERING',
  'FASTAPI & PYTHON',
  'RAG & QDRANT',
  'DETERMINISTIC WORKFLOWS',
  'DECIMAL OPTIMIZATION',
  'POSTGRESQL & SQLITE',
];

const ribbonItemsMagenta = [
  'SOURCE-GROUNDED AI',
  'SIGNED WEBHOOKS',
  'ATOMIC BOOKING LOCKS',
  'NEXT.JS & TYPESCRIPT',
  'AUTOMATED TEST SUITES',
  'OPENROUTER & OPENAI',
];

const ribbonItemsCobalt = [
  'SAMAY · 247 TESTS',
  'INTENTLOCKED · 82 TESTS',
  'CLINIC AUTOMATION · 27 PYTEST',
  'SCREENWISE RAG',
  'CIVICPULSE AI',
  'HAQVANI VOICE',
];

function RibbonTrack({ items }: { items: string[] }) {
  const repeated = [...items, ...items, ...items];
  return (
    <div className="ribbon-track" aria-hidden="true">
      {repeated.map((item, idx) => (
        <span key={`${item}-${idx}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 20 }}>
          <span>{item}</span>
          <span>✦</span>
        </span>
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section id="opening" className="hero-section" aria-labelledby="hero-title">
      <div className="hero-top-meta">
        <span className="hero-badge-pill">
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: 'var(--lime)',
              display: 'inline-block',
            }}
          />
          {site.availability}
        </span>
        <span className="eyebrow">BENGALURU, INDIA · B.E. CSE (2028)</span>
      </div>

      <div className="hero-stage">
        <div className="hero-headline-wrap">
          {/* Electric Cobalt 8-point Asterisk Mark (from photo reference) */}
          <svg
            className="hero-cobalt-asterisk"
            viewBox="0 0 100 100"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M44 4h12v34l24-24 8.5 8.5L64.5 46H96v12H62l24 24-8.5 8.5L56 66.5V96H44V62L20 86l-8.5-8.5L35.5 54H4V42h34L14 18l8.5-8.5L44 33.5V4z" />
          </svg>

          {/* Acid-Lime Sparkle Stars (from photo reference) */}
          <svg
            className="hero-lime-sparkles"
            width="62"
            height="48"
            viewBox="0 0 62 48"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M24 2l3.4 13.6L41 19l-13.6 3.4L24 36l-3.4-13.6L7 19l13.6-3.4L24 2z" />
            <path d="M49 22l2 7.5L58.5 31.5 51 33.5 49 41l-2-7.5L39.5 31.5 47 29.5 49 22z" />
          </svg>

          <h1 id="hero-title" className="hero-title">
            <span className="hero-title-italic">-BACKEND &amp;</span>
            <span className="hero-title-italic">APPLIED AI //</span>
            <span className="hero-title-sub">
              Systems by <span className="lime-star">*</span>
              <em>{site.name}</em>
            </span>
          </h1>
        </div>

        {/* Vertical Social Rail (matching right social column in photo) */}
        <aside className="hero-social-rail" aria-label="Developer profiles">
          <a
            href={site.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Monish MR on GitHub"
            title="GitHub (monish0705)"
          >
            <Github size={16} />
          </a>
          <a
            href={site.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Monish MR on LinkedIn"
            title="LinkedIn"
          >
            <Linkedin size={16} />
          </a>
          <a
            href={`mailto:${site.email}`}
            aria-label="Email Monish MR"
            title={site.email}
          >
            <Mail size={16} />
          </a>
          <Link
            href="/resume"
            aria-label="View structured resume"
            title="View Resume"
          >
            <FileText size={16} />
          </Link>
        </aside>
      </div>

      <div className="hero-subrow">
        {/* Rotating Circular Stamp Badge (from photo reference) */}
        <a
          href="#work"
          className="stamp-badge"
          aria-label="Jump to selected engineering work"
        >
          <svg className="stamp-ring" viewBox="0 0 120 120" aria-hidden="true">
            <defs>
              <path
                id="heroStampCircle"
                d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
              />
            </defs>
            <text
              fill="#a6b0c3"
              fontSize="9.2"
              fontFamily="IBM Plex Mono, monospace"
              letterSpacing="2.3"
            >
              <textPath href="#heroStampCircle">
                BACKEND · APPLIED AI · DETERMINISTIC · SYSTEMS ·
              </textPath>
            </text>
          </svg>
          <span className="stamp-core">
            <ArrowDownRight size={22} strokeWidth={2.4} />
          </span>
        </a>

        <div className="hero-summary">
          <p>{site.description}</p>
          <div className="hero-cta-row">
            <a className="btn-lime" href="#work">
              <span>Explore Case Studies</span>
              <ArrowUpRight size={16} />
            </a>
            <a className="btn-outline" href="#backend-lab">
              <Terminal size={15} />
              <span>Test Live Backend API</span>
            </a>
            <Link className="btn-outline" href="/resume">
              <FileText size={15} />
              <span>Resume</span>
            </Link>
          </div>
        </div>

        <div className="hero-metrics-box" aria-label="Verified engineering highlights">
          <div className="metric-chip">
            <strong>356+</strong>
            <span>Automated Tests</span>
          </div>
          <div className="metric-chip">
            <strong>18</strong>
            <span>GitHub Repos</span>
          </div>
          <div className="metric-chip">
            <strong>8.7/10</strong>
            <span>CSE CGPA</span>
          </div>
          <div className="metric-chip">
            <strong>May ’25</strong>
            <span>Tearlake Dev</span>
          </div>
        </div>
      </div>

      {/* Signature Crossed Diagonal Kinetic Ribbons */}
      <div className="ribbons-stage" aria-hidden="true">
        <div className="ribbon-band ribbon-lime">
          <RibbonTrack items={ribbonItemsLime} />
        </div>
        <div className="ribbon-band ribbon-magenta">
          <RibbonTrack items={ribbonItemsMagenta} />
        </div>
        <div className="ribbon-band ribbon-cobalt">
          <RibbonTrack items={ribbonItemsCobalt} />
        </div>
      </div>
    </section>
  );
}
