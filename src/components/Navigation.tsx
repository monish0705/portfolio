'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { site } from '@/data/site';

const navLinks = [
  { label: 'Work', href: '/#work' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Toolkit', href: '/#toolkit' },
  { label: 'Backend Lab', href: '/#backend-lab' },
  { label: 'Resume', href: '/resume' },
  { label: 'Contact', href: '/#contact' },
];

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [apiOnline, setApiOnline] = useState<boolean | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/health')
      .then(res => res.ok)
      .then(ok => {
        if (active) setApiOnline(ok);
      })
      .catch(() => {
        if (active) setApiOnline(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    drawerRef.current?.querySelector<HTMLAnchorElement>('a')?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <header className="site-nav">
      <Link className="brand-mark" href="/" aria-label={`${site.name} home`}>
        <span className="brand-glyph" aria-hidden="true">
          M
        </span>
        <span>
          MONISH<span className="brand-dot">.</span>MR
        </span>
      </Link>

      <nav className="desktop-nav" aria-label="Main navigation">
        {navLinks.map(link => (
          <Link key={link.label} href={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="nav-actions">
        <Link
          href="/#backend-lab"
          className="api-status-pill"
          title="Backend API live health check"
        >
          <span
            className="status-dot"
            style={{
              background: apiOnline === false ? '#ff4d6d' : 'var(--lime)',
              boxShadow:
                apiOnline === false
                  ? '0 0 10px #ff4d6d'
                  : '0 0 10px var(--lime)',
            }}
          />
          <span>
            {apiOnline === null
              ? 'API CHECK'
              : apiOnline
                ? 'API LIVE'
                : 'API OFFLINE'}
          </span>
        </Link>

        <Link className="btn-lime" href="/#contact">
          <span>Let’s Talk</span>
          <ArrowUpRight size={15} />
        </Link>

        <button
          ref={buttonRef}
          className="menu-toggle"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="mobile-drawer"
          onClick={() => setOpen(prev => !prev)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div ref={drawerRef} id="mobile-drawer" className="mobile-drawer">
          <nav aria-label="Mobile navigation">
            {navLinks.map(link => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
              >
                <span>{link.label}</span>
                <ArrowUpRight size={20} />
              </Link>
            ))}
          </nav>
          <div>
            <p className="eyebrow">
              {site.name} · {site.location}
            </p>
            <p className="eyebrow" style={{ marginTop: 6, color: 'var(--lime)' }}>
              {site.email}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
