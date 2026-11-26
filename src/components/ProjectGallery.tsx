'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  GitBranch,
  Github,
  Search,
  Star,
} from 'lucide-react';
import type { Project } from '@/data/schema';
import type { GitHubProfileSnapshot } from '@/data/github-fallback';

const FILTERS = [
  'All',
  'Live Products',
  'Agri-Tech',
  'Civic Tech',
  'Systems',
  'AI / RAG',
  'Creative AI',
  'MLOps',
] as const;

export function ProjectGallery({
  initialProjects,
  initialGithub,
}: {
  initialProjects: Project[];
  initialGithub: GitHubProfileSnapshot;
}) {
  const [filter, setFilter] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [github, setGithub] = useState<GitHubProfileSnapshot>(initialGithub);

  useEffect(() => {
    let active = true;
    fetch('/api/github')
      .then(res => (res.ok ? res.json() : null))
      .then((data: GitHubProfileSnapshot | null) => {
        if (active && data) setGithub(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return initialProjects.filter(project => {
      const filterMatch =
        filter === 'All'
          ? true
          : filter === 'Live Products'
            ? Boolean(project.liveDemoUrl)
            : project.category === filter;
      if (!filterMatch) return false;
      if (!q) return true;
      const hay = `${project.title} ${project.tagline} ${project.shortDescription} ${project.technologies.join(' ')}`.toLowerCase();
      return hay.includes(q);
    });
  }, [initialProjects, filter, query]);

  const topRepos = github.repos.slice(0, 8);

  return (
    <section id="work" className="page-section" aria-labelledby="work-title">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">01 / SELECTED WORK</span>
            <h2 id="work-title">
              Shipped products &amp; <em>systems engineering.</em>
            </h2>
          </div>
          <p className="section-lead">
            Spanning live production deployments, agricultural optimization, acoustic networking, civic tech, and source-grounded AI.
          </p>
        </div>

        <div className="filter-bar">
          <div className="filter-pills" role="tablist" aria-label="Filter projects">
            {FILTERS.map(item => (
              <button
                key={item}
                role="tab"
                aria-selected={filter === item}
                className={`filter-pill ${filter === item ? 'is-active' : ''}`}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="search-input-wrap">
            <Search
              size={14}
              style={{
                position: 'absolute',
                left: 11,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--dim)',
                pointerEvents: 'none',
              }}
            />
            <input
              type="search"
              className="search-input"
              placeholder="Search FastAPI, Qdrant, DSP..."
              aria-label="Search projects"
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="surface-card" style={{ textAlign: 'center', padding: 40 }}>
            <p style={{ marginBottom: 14 }}>
              No projects match “{query}” under {filter}.
            </p>
            <button
              className="btn-primary"
              onClick={() => {
                setFilter('All');
                setQuery('');
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="projects-grid">
            {filtered.map((project, index) => (
              <article key={project.id} className="project-card">
                <div>
                  <div className="project-card-top">
                    <span className="eyebrow">
                      {String(index + 1).padStart(2, '0')} · {project.category}
                    </span>
                    <span className={`status-badge ${project.status === 'live' ? 'live' : ''}`}>
                      {project.status === 'live' ? 'Live Product' : project.status}
                    </span>
                  </div>

                  <h3 style={{ marginTop: 12 }}>{project.title}</h3>
                  <p className="project-tagline">{project.tagline}</p>
                  <p style={{ marginTop: 8, fontSize: 13.5 }}>{project.shortDescription}</p>

                  {project.proofMetric && (
                    <div className="proof-line" style={{ marginTop: 12 }}>
                      <CheckCircle2 size={14} />
                      <span>{project.proofMetric}</span>
                    </div>
                  )}

                  {(project.problem || project.solution) && (
                    <div className="pdp-block" style={{ marginTop: 14 }}>
                      {project.problem && (
                        <div>
                          <strong>Problem</strong>
                          <span style={{ color: 'var(--muted)' }}>{project.problem}</span>
                        </div>
                      )}
                      {project.solution && (
                        <div>
                          <strong>Design</strong>
                          <span style={{ color: 'var(--muted)' }}>{project.solution}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div>
                  <div className="tech-chips" style={{ marginBottom: 14 }}>
                    {project.technologies.slice(0, 6).map(tech => (
                      <span key={tech} className="tech-chip">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-card-footer">
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-live"
                        >
                          <span>Try Live Product</span>
                          <ExternalLink size={12} />
                        </a>
                      )}
                      <Link
                        href={`/projects/${project.slug}`}
                        className="text-action"
                        style={{ color: 'var(--white)' }}
                      >
                        <span>Architecture</span>
                        <ArrowUpRight size={14} />
                      </Link>
                    </div>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-action"
                      >
                        <Github size={14} />
                        <span>View Code</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* GitHub Repositories Strip */}
        <div className="github-strip">
          <div className="github-strip-head">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <GitBranch size={16} style={{ color: 'var(--indigo)' }} />
              <strong style={{ fontSize: 14 }}>
                GitHub Repositories — @{github.login} ({github.publicRepos} Public Repos)
              </strong>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span className="eyebrow">
                {github.source === 'live-github-api' ? 'LIVE GITHUB API' : 'VERIFIED SNAPSHOT'}
              </span>
              <a
                href={github.profileUrl}
                target="_blank"
                rel="noreferrer"
                className="text-action"
                style={{ color: 'var(--white)' }}
              >
                <span>github.com/{github.login}</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <div className="repo-mini-grid">
            {topRepos.map(repo => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="repo-mini-card"
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                  <strong>{repo.name}</strong>
                  {repo.stars > 0 && (
                    <span className="eyebrow" style={{ display: 'inline-flex', alignItems: 'center', gap: 3, color: 'var(--emerald)' }}>
                      <Star size={10} /> {repo.stars}
                    </span>
                  )}
                </div>
                <p>{repo.description || 'Repository on github.com/monish0705'}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10 }}>
                  <span className="eyebrow">{repo.language ?? 'Multi-stack'}</span>
                  <span className="eyebrow" style={{ color: repo.homepage ? 'var(--emerald)' : 'var(--indigo)' }}>
                    {repo.homepage ? 'Live + Code' : 'View Repo'}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
