'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Cpu, Database, Layers3, Network, Wrench } from 'lucide-react';
import { toolkitGroups } from '@/data/site';

const ICONS = [Network, Layers3, Cpu, Database, Wrench];

export function CapabilitiesSection({
  related,
}: {
  related: { title: string; slug: string; category: string }[];
}) {
  const [active, setActive] = useState(0);
  const current = toolkitGroups[active];
  const ActiveIcon = ICONS[active] ?? Network;

  return (
    <section id="toolkit" className="page-section" aria-labelledby="toolkit-title">
      <div className="section-header">
        <span className="ghost-watermark" aria-hidden="true">
          TOOLKIT
        </span>
        <div className="section-heading-row">
          <div>
            <div className="accent-rule-title">
              <span className="accent-bar" />
              <span className="eyebrow">03 / TECHNICAL STACK</span>
            </div>
            <h2 id="toolkit-title">
              Full-Stack &amp; Applied AI <em>Toolkit.</em>
            </h2>
          </div>
          <p className="section-lead">
            Exact languages, frameworks, data stores, and verification tools used across shipped repositories.
          </p>
        </div>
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
                <span className="eyebrow" style={{ color: active === index ? 'var(--lime)' : 'var(--dim)' }}>
                  {group.number} / {group.title}
                </span>
                <strong style={{ display: 'block', fontSize: 17, marginTop: 2 }}>
                  {group.subtitle}
                </strong>
              </div>
              <ArrowUpRight size={18} style={{ color: active === index ? 'var(--lime)' : 'var(--muted)' }} />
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
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <ActiveIcon size={28} style={{ color: 'var(--lime)' }} />
              <span className="eyebrow" style={{ color: 'var(--lime)' }}>
                {current.number} · {current.title}
              </span>
            </div>
            <h3 style={{ fontSize: 24, fontWeight: 800, marginBottom: 10 }}>
              {current.subtitle}
            </h3>
            <p>{current.description}</p>

            <div className="tech-chips" style={{ marginTop: 22 }}>
              {current.skills.map(skill => (
                <span key={skill} className="tech-chip" style={{ padding: '7px 12px' }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div style={{ paddingTop: 18, borderTop: '1px solid var(--line)' }}>
            <span className="eyebrow" style={{ display: 'block', marginBottom: 10 }}>
              RELATED CASE STUDIES
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              {related
                .filter(p => (current.categories as readonly string[]).includes(p.category))
                .map(project => (
                  <Link
                    key={project.slug}
                    href={`/projects/${project.slug}`}
                    className="btn-outline"
                    style={{ padding: '8px 14px', fontSize: 12 }}
                  >
                    <span>{project.title.split('—')[0].trim()}</span>
                    <ArrowUpRight size={14} />
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
