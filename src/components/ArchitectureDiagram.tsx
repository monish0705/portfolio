'use client';
import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import type { Project } from '@/data/schema';

export function ArchitectureDiagram({ architecture }: { architecture: NonNullable<Project['architecture']> }) {
  const [active, setActive] = useState(0);
  const figure = useRef<HTMLElement>(null);
  useEffect(() => { const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { entry.target.classList.add('diagram-visible'); observer.disconnect(); } }, { threshold: .2 }); if (figure.current) observer.observe(figure.current); return () => observer.disconnect(); }, []);
  return <figure ref={figure} className={`architecture architecture-${architecture.kind}`}><figcaption className="eyebrow">{architecture.label}</figcaption>
    <ol>{architecture.nodes.map((node, i) => <li key={node.title} className={i <= active ? 'node-connected' : ''} style={{ '--node-delay': `${i * 140}ms` } as React.CSSProperties}><button aria-pressed={active === i} onClick={() => setActive(i)} className="diagram-node"><span className="node-index">0{i + 1}<span className="node-dot"/></span><strong>{node.title}</strong><span className="node-description">{node.description}</span></button>{i < architecture.nodes.length - 1 && <ArrowRight className="node-arrow" size={16} aria-hidden="true"/>}</li>)}</ol>
    {architecture.nodes[active] && <div className="diagram-detail" role="status"><span className="eyebrow">SELECTED STAGE / {String(active + 1).padStart(2, '0')}</span><p><strong>{architecture.nodes[active].title}</strong><span> — {architecture.nodes[active].detail ?? architecture.nodes[active].description}</span></p><span className="eyebrow">SELECT A NODE TO EXPLORE</span></div>}
  </figure>;
}
export function RetrievalVisual() {
  return <div className="retrieval-visual" aria-hidden="true"><div className="document-stack"><div/><div/><div><span/><span/><span/><span/></div></div><div className="retrieval-connector"/><div className="vector-field">{Array.from({ length: 25 }, (_, i) => <i key={i} style={{ opacity: .2 + ((i * 7) % 8) / 10 }}/>)}</div><ArrowDownRight className="retrieval-arrow"/><span className="retrieval-answer">context → clarity</span><span className="visual-caption eyebrow">DOCUMENTS / CONTEXT / RESPONSE</span></div>;
}

/** IntentLocked — campaign creation visual with lock gate and flowing content lanes */
export function CampaignVisual() {
  return <div className="campaign-visual" aria-hidden="true">
    <div className="campaign-brief">
      <span className="campaign-brief-line" /><span className="campaign-brief-line short" /><span className="campaign-brief-line" />
    </div>
    <div className="campaign-connector" />
    <div className="campaign-lock">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="28" height="28">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
      <span className="campaign-lock-pulse" />
    </div>
    <div className="campaign-connector" />
    <div className="campaign-outputs">
      <div className="campaign-poster" /><div className="campaign-poster offset" /><div className="campaign-poster offset-2" />
    </div>
    <span className="visual-caption eyebrow">BRIEF / FACT LOCK / GENERATE</span>
  </div>;
}

/** StreamGuard — streaming pipeline visual with flowing data packets and anomaly highlight */
export function StreamingVisual() {
  return <div className="streaming-visual" aria-hidden="true">
    <div className="stream-source">
      {Array.from({ length: 6 }, (_, i) => <i key={i} className={`stream-packet${i === 4 ? ' anomaly' : ''}`} style={{ animationDelay: `${i * 0.45}s` }} />)}
    </div>
    <div className="stream-pipeline">
      <span className="stream-rail" />
      <span className="stream-rail" />
      <span className="stream-rail" />
    </div>
    <div className="stream-model">
      <span className="stream-model-core" />
      <span className="stream-model-ring" />
      <span className="stream-model-ring outer" />
    </div>
    <div className="stream-scores">
      <span className="score-bar low" /><span className="score-bar medium" /><span className="score-bar high" /><span className="score-bar critical" />
    </div>
    <span className="visual-caption eyebrow">EVENTS / MODEL / RISK SCORES</span>
  </div>;
}

