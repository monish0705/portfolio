'use client';

import { useState } from 'react';
import type { Project } from '@/data/schema';

export function ArchitectureDiagram({
  architecture,
}: {
  architecture: NonNullable<Project['architecture']>;
}) {
  const [active, setActive] = useState(0);

  return (
    <figure className="architecture">
      <figcaption className="eyebrow" style={{ color: 'var(--lime)' }}>
        {architecture.label}
      </figcaption>
      <ol>
        {architecture.nodes.map((node, index) => (
          <li key={node.title}>
            <button
              type="button"
              aria-pressed={active === index}
              onClick={() => setActive(index)}
              className="diagram-node"
            >
              <span className="node-index">
                <span>0{index + 1}</span>
                <span className="node-dot" />
              </span>
              <strong>{node.title}</strong>
              <span className="node-description">{node.description}</span>
            </button>
          </li>
        ))}
      </ol>
      {architecture.nodes[active] && (
        <div className="diagram-detail" role="status">
          <span className="eyebrow" style={{ color: 'var(--lime)' }}>
            STAGE 0{active + 1} · {architecture.nodes[active].title}
          </span>
          <p style={{ color: 'var(--white)', fontSize: 14 }}>
            {architecture.nodes[active].detail ?? architecture.nodes[active].description}
          </p>
        </div>
      )}
    </figure>
  );
}
