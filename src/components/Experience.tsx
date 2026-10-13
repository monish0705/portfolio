'use client';
import dynamic from 'next/dynamic';
import { Component, type ReactNode, useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Pause, Play, Aperture } from 'lucide-react';
import { chapters, experience, mix } from '@/lib/experience';
const Scene = dynamic(() => import('./UniverseScene'), { ssr: false });
const subscribe = (cb: () => void) => { const m = matchMedia('(prefers-reduced-motion: reduce)'); m.addEventListener('change', cb); return () => m.removeEventListener('change', cb); };
const getReduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
class SceneBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFailure(); }
  render() { return this.state.failed ? null : this.props.children; }
}
export function Experience() {
  const [paused, setPaused] = useState(false), [graphics, setGraphics] = useState(true), [ready, setReady] = useState(false);
  const reduced = useSyncExternalStore(subscribe, getReduced, () => true);
  const label = useRef<HTMLSpanElement>(null), progress = useRef<HTMLDivElement>(null);
  const onReady = useCallback(() => setReady(true), []), onFailure = useCallback(() => { setReady(false); setGraphics(false); }, []);
  const still = paused || reduced;
  useEffect(() => {
    document.documentElement.dataset.motion = still ? 'reduced' : 'full';
    let frame = 0;
    let positions: number[] = [];
    const update = () => {
      const y = window.scrollY;
      let index = 0;
      for (let i = 1; i < positions.length; i++) if (y >= positions[i]) index = i;
      const a = chapters[index], b = chapters[Math.min(index + 1, chapters.length - 1)];
      const raw = Math.max(0, Math.min(1, (y - positions[index]) / Math.max(1, (positions[index + 1] ?? positions[index] + 1) - positions[index])));
      const t = still ? 0 : raw * raw * (3 - 2 * raw);
      for (const key of ['x', 'y', 'scale', 'spread', 'opacity', 'hue'] as const) experience[key] = mix(a[key], b[key], t);
      experience.chapter = index; experience.progress = y / Math.max(1, document.documentElement.scrollHeight - innerHeight);
      if (label.current) label.current.textContent = `${String(index + 1).padStart(2, '0')} / ${a.name}`;
      if (progress.current) progress.current.style.transform = `scaleX(${experience.progress})`;
      document.documentElement.dataset.chapter = a.id; window.dispatchEvent(new Event('experience:change')); frame = 0;
    };
    const measure = () => { positions = chapters.map(c => Math.max(0, (document.getElementById(c.id)?.getBoundingClientRect().top ?? 0) + window.scrollY - window.innerHeight * .28)); update(); };
    const scroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    const pointer = (e: PointerEvent) => { if (!still && e.pointerType === 'mouse') { experience.pointerX = e.clientX / innerWidth - .5; experience.pointerY = e.clientY / innerHeight - .5; } };
    const hover = (e: PointerEvent) => { experience.energy = e.target instanceof Element && e.target.closest('a, button') ? 1 : 0; };
    const observer = new ResizeObserver(measure); observer.observe(document.body);
    measure(); window.addEventListener('scroll', scroll, { passive: true }); window.addEventListener('resize', measure); window.addEventListener('pointermove', pointer, { passive: true }); window.addEventListener('pointerover', hover, { passive: true });
    const animations: Animation[] = [];
    const reveals = new IntersectionObserver(entries => { for (const entry of entries) if (entry.isIntersecting) {
      if (!still) animations.push(entry.target.animate([{ transform: 'translate3d(0,35px,0)', opacity: .3, filter: 'blur(3px)' }, { transform: 'none', opacity: 1, filter: 'blur(0)' }], { duration: 850, easing: 'cubic-bezier(.16,1,.3,1)' }));
      reveals.unobserve(entry.target);
    } }, { threshold: .13 });
    document.querySelectorAll('.section-heading, .section-title-row, .direction-copy, .about-copy, .venture-columns > div, .experiment-row, .contact-copy').forEach(el => reveals.observe(el));
    const magnetic = Array.from(document.querySelectorAll<HTMLElement>('.button-primary, .hero-actions .text-link'));
    const move = (event: PointerEvent) => { if (still || event.pointerType !== 'mouse') return; const el = event.currentTarget as HTMLElement; const box = el.getBoundingClientRect(); el.style.translate = `${(event.clientX - box.left - box.width / 2) * .09}px ${(event.clientY - box.top - box.height / 2) * .13}px`; };
    const reset = (event: Event) => { (event.currentTarget as HTMLElement).style.translate = '0 0'; };
    magnetic.forEach(el => { el.addEventListener('pointermove', move); el.addEventListener('pointerleave', reset); el.addEventListener('focus', reset); });
    return () => { cancelAnimationFrame(frame); observer.disconnect(); reveals.disconnect(); animations.forEach(a => a.cancel()); window.removeEventListener('scroll', scroll); window.removeEventListener('resize', measure); window.removeEventListener('pointermove', pointer); window.removeEventListener('pointerover', hover); magnetic.forEach(el => { el.style.translate = ''; el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', reset); el.removeEventListener('focus', reset); }); delete document.documentElement.dataset.motion; delete document.documentElement.dataset.chapter; };
  }, [still]);
  return <>
    <div className={`universe ${ready && graphics ? 'universe-ready' : ''}`} aria-hidden="true"><div className="universe-fallback"><div/><div/><div/><i/></div>{graphics && <SceneBoundary onFailure={onFailure}><Scene paused={still} onReady={onReady} onFailure={onFailure}/></SceneBoundary>}<div className="universe-vignette"/></div>
    <div className="reading-progress" ref={progress} aria-hidden="true"/>
    <aside className="experience-controls" aria-label="Visual experience controls"><span className="chapter-label" ref={label}>01 / Emergence</span><span className="control-divider"/><button aria-label={still ? 'Resume motion' : 'Pause motion'} aria-pressed={still} disabled={reduced} onClick={() => setPaused(!paused)} title={reduced ? 'Reduced motion follows your system preference' : 'Toggle motion'}>{still ? <Play size={12}/> : <Pause size={12}/>}<span>{still ? 'Motion off' : 'Motion on'}</span></button><button aria-label={graphics ? 'Use static graphics' : 'Enable 3D graphics'} aria-pressed={!graphics} onClick={() => { setGraphics(!graphics); setReady(false); }} title="Switch between 3D and static graphics"><Aperture size={15}/></button></aside>
  </>;
}
