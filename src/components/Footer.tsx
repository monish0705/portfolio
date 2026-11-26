import Link from 'next/link';
import { ArrowUp, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { contactEmail, site } from '@/data/site';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Link className="brand-mark" href="/">
            <span className="brand-glyph" aria-hidden="true">
              MR
            </span>
            <span>{site.name}</span>
          </Link>
          <span className="eyebrow">
            BENGALURU · PYTHON · FASTAPI · APPLIED AI
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Link href="/resume" className="text-action" style={{ fontSize: 12 }}>
            <FileText size={13} />
            <span>Resume</span>
          </Link>
          <a href="/api/health" className="text-action" style={{ fontSize: 12 }}>
            <span>/api/health</span>
          </a>
          {contactEmail && (
            <a href={`mailto:${contactEmail}`} aria-label={`Email ${site.name}`} className="text-action">
              <Mail size={15} />
            </a>
          )}
          <a
            href={site.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Monish MR on GitHub"
            className="text-action"
          >
            <Github size={15} />
          </a>
          <a
            href={site.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Monish MR on LinkedIn"
            className="text-action"
          >
            <Linkedin size={15} />
          </a>
          <a className="btn-secondary" href="#top" style={{ padding: '6px 11px', fontSize: 12 }}>
            <span>Top</span>
            <ArrowUp size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
