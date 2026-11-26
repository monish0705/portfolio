import Link from 'next/link';
import { ArrowUp, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { contactEmail, site } from '@/data/site';

export function Footer() {
  return (
    <footer className="site-footer">
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <Link className="brand-mark" href="/">
          <span className="brand-glyph" aria-hidden="true">
            M
          </span>
          <span>
            {site.name.toUpperCase()}
            <span className="brand-dot">.</span>
          </span>
        </Link>
        <span className="eyebrow">
          BACKEND ENGINEERING · APPLIED AI · BENGALURU
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        <Link href="/resume" className="text-action" style={{ fontSize: 12 }}>
          <FileText size={14} />
          <span>Resume</span>
        </Link>
        <a href="/api/health" className="text-action" style={{ fontSize: 12 }}>
          <span>/api/health</span>
        </a>
        {contactEmail && (
          <a href={`mailto:${contactEmail}`} aria-label={`Email ${site.name}`}>
            <Mail size={16} />
          </a>
        )}
        <a
          href={site.githubUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Monish MR on GitHub"
        >
          <Github size={16} />
        </a>
        <a
          href={site.linkedinUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Monish MR on LinkedIn"
        >
          <Linkedin size={16} />
        </a>
        <a className="btn-outline" href="#top" style={{ padding: '7px 12px', fontSize: 12 }}>
          <span>Top</span>
          <ArrowUp size={13} />
        </a>
      </div>
    </footer>
  );
}
