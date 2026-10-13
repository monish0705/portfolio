'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { contactEmail, safeUrl, site } from '@/data/site';

const links = [['Work', '/#work'], ['About', '/#about'], ['Experiments', '/#experiments'], ['Contact', '/#contact']];
export function Navigation() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    menu.current?.querySelector<HTMLAnchorElement>('a')?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') { setOpen(false); button.current?.focus(); }
      if (event.key === 'Tab') {
        const items = [button.current, ...Array.from(menu.current?.querySelectorAll<HTMLAnchorElement>('a') ?? [])].filter(Boolean) as HTMLElement[];
        const first = items[0], last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    }
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    const query = window.matchMedia('(min-width: 761px)');
    const closeOnDesktop = () => { if (query.matches) setOpen(false); };
    query.addEventListener('change', closeOnDesktop);
    return () => { document.body.style.overflow = previous; window.removeEventListener('keydown', onKey); query.removeEventListener('change', closeOnDesktop); };
  }, [open]);
  const resume = safeUrl(site.resumeUrl);
  return <header className="navigation">
    <Link className="wordmark" href="/" aria-label={`${site.name} home`}>M<span className="wordmark-slash">/</span>R<span className="wordmark-dot">.</span></Link>
    <nav className="desktop-nav" aria-label="Main navigation">{links.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}</nav>
    <div className="nav-end">{resume ? <a className="small-link" href={resume} target="_blank" rel="noreferrer">Résumé <ArrowUpRight size={14}/></a> : contactEmail ? <a className="small-link nav-contact" href={`mailto:${contactEmail}`} aria-label={`Email ${site.name}`}>Let’s talk <ArrowUpRight size={14}/></a> : <span className="nav-location">BENGALURU, IN</span>}
      <button ref={button} className="menu-toggle icon-button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </div>
    {open && <div ref={menu} id="mobile-navigation" className="mobile-navigation"><nav aria-label="Mobile navigation">{links.map(([label, href], i) => <Link key={label} href={href} onClick={() => setOpen(false)}><span className="eyebrow">0{i + 1}</span>{label}<ArrowUpRight/></Link>)}</nav><p className="eyebrow">{site.name} · {site.location}</p></div>}
  </header>;
}
