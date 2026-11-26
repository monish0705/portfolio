'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Code2, Cpu, Database, Layers3, Network } from 'lucide-react';
import { toolkitGroups } from '@/data/site';

const ICONS = [Code2, Network, Layers3, Cpu, Database];

export function CapabilitiesSection({
  related,
}: {
  related: { title: string; slug: string; category: string }[];
}) {
  const [active, setActive] = useState(0);
  const current = toolkitGroups[active];
  const ActiveIcon = ICONS[active] ?? Code2;

  return (
    <section id="toolkit" className="page-section" aria-labelledby="toolkit-title">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">03 / TECHNICAL TOOLKIT</span>
            <h2 id="toolkit-title">
              Languages, backend systems &amp; <em>applied AI.</em>
            </h2>
          </div>
          <p className="section-lead">
            Tools and engineering stacks actively used across shipped repositories and production deployments.
          </p>
        </div>

        <div className="toolkit-layout">
          <div
            className="toolkit-tabs"
            role="tablist"
            aria-label="Engineering toolkit categories"
            aria-orientation="vertical"
          >
            {toolkitGroups.map((group, index) => (
              <button
                key={group.id}
                id={`toolkit-tab-${index}`}
                role="tab"
                aria-selected={active === index}
                aria-controls="toolkit-panel"
                tabIndex={active === index ? 0 : -1}
                className={`toolkit-tab ${active === index ? 'is-active' : ''}`}
                onClick={() => setActive(index)}
                onKeyDown={event => {
                  const len = toolkitGroups.length;
                  const next =
                    event.key === 'ArrowDown'
                      ? (index + 1) % len
                      : event.key === 'ArrowUp'
                        ? (index + len - 1) % len
                        : event.key === 'Home'
                          ? 0
                          : event.key === 'End'
                            ? len - 1
                            : undefined;
                  if (next !== undefined) {
                    event.preventDefault();
                    setActive(next);
                    document.getElementById(`toolkit-tab-${next}`)?.focus();
                  }
                }}
              >
                <div>
                  <span className="eyebrow" style={{ color: active === index ? 'var(--indigo)' : 'var(--dim)' }}>
                    {group.number} · {group.title}
                  </span>
                  <strong style={{ display: 'block', fontSize: 15.5, marginTop: 2 }}>
                    {group.subtitle}
                  </strong>
                </div>
                <ArrowUpRight size={16} style={{ color: active === index ? 'var(--white)' : 'var(--dim)' }} />
              </button>
            ))}
          </div>

          <div
            id="toolkit-panel"
            role="tabpanel"
            tabIndex={0}
            aria-labelledby={`toolkit-tab-${active}`}
            className="toolkit-panel"
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <ActiveIcon size={22} style={{ color: 'var(--indigo)' }} />
                <span className="eyebrow" style={{ color: 'var(--indigo)' }}>
                  {current.number} · {current.title}
                </span>
              </div>
              <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>
                {current.subtitle}
              </h3>
              <p style={{ fontSize: 14 }}>{current.description}</p>

              <div className="tech-chips" style={{ marginTop: 20 }}>
                {current.skills.map(skill => (
                  <span key={skill} className="tech-chip" style={{ padding: '6px 11px' }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ paddingTop: 16, borderTop: '1px solid var(--line)' }}>
              <span className="eyebrow" style={{ display: 'block', marginBottom: 10 }}>
                PROJECTS USING THIS STACK
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {related
                  .filter(p => (current.categories as readonly string[]).includes(p.category))
                  .map(project => (
                    <Link
                      key={project.slug}
                      href={`/projects/${project.slug}`}
                      className="btn-secondary"
                      style={{ padding: '7px 12px', fontSize: 12 }}
                    >
                      <span>{project.title}</span>
                      <ArrowUpRight size={13} />
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
