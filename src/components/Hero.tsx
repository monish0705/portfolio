import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { site, safeUrl } from '@/data/site';

export function Hero() {
  return <section id="opening" className="hero" aria-labelledby="hero-title">
    <div className="hero-topline eyebrow"><span><span className="tiny-square"/> {site.name.toUpperCase()} / INDEPENDENT BUILDER</span><span>AI + SOFTWARE + HUMAN INTENT</span></div>
    <div className="hero-composition">
      <div className="hero-content"><p className="eyebrow hero-role">AI ENGINEER / CREATIVE DEVELOPER</p>
        <h1 id="hero-title"><span>I build intelligent</span><span>systems for the</span><em>real world.</em></h1>
        <p className="hero-description">From AI-powered applications to intelligent automation.<br className="desktop-break"/> Turning complex problems into useful software.</p>
        <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <ArrowDown size={16}/></a><a className="text-link" href="#contact">Let’s build something <ArrowUpRight size={16}/></a></div>
        {site.availability && <p className="availability">{site.availability}</p>}
        {safeUrl(site.resumeUrl) && <a className="small-link hero-resume" href={site.resumeUrl}>View résumé <ArrowUpRight size={14}/></a>}
      </div>
      <div className="hero-art-annotation" aria-hidden="true"><span className="annotation-cross">+</span><span>THE NEURAL LOOM</span><i/><span>PROCEDURAL STUDY — 001</span></div>
    </div>
    <div className="hero-name" aria-label={site.name}>{site.name.toUpperCase()}<span>↗</span></div>
    <div className="hero-bottom"><a className="scroll-cue eyebrow" href="#introduction"><span className="scroll-line"/>SCROLL TO EXPLORE</a><span className="eyebrow">BASED IN BENGALURU · BUILDING WITH INTENT</span><span className="hero-index eyebrow">01 — 08</span></div>
  </section>;
}
