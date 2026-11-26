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

const CATEGORIES = [
  'All',
  'Backend & Optimization',
  'AI applications',
  'Automation',
  'Marketing Automation',
  'Full-stack',
  'MLOps',
] as const;

export function ProjectGallery({
  initialProjects,
  initialGithub,
}: {
  initialProjects: Project[];
  initialGithub: GitHubProfileSnapshot;
}) {
  const [category, setCategory] = useState<string>('All');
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
      const catMatch = category === 'All' || project.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      const hay = `${project.title} ${project.tagline} ${project.shortDescription} ${project.technologies.join(' ')}`.toLowerCase();
      return hay.includes(q);
    });
  }, [initialProjects, category, query]);

  const topRepos = github.repos.slice(0, 8);

  return (
    <section id="work" className="page-section" aria-labelledby="work-title">
      <div className="section-header">
        <span className="ghost-watermark" aria-hidden="true">
          SELECTED WORK
        </span>
        <div className="section-heading-row">
          <div>
            <div className="accent-rule-title">
              <span className="accent-bar" />
              <span className="eyebrow">01 / PROBLEM · DESIGN · PROOF</span>
            </div>
            <h2 id="work-title">
              Engineered Systems &amp; <em>Shipped Repos.</em>
            </h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <p className="section-lead">
              Built around explicit data contracts, deterministic validation rules, and measurable test suites—never vague demos.
            </p>
            <div className="proof-seal" aria-label="356 plus verified automated tests">
              <div className="proof-seal-inner">
                <strong>356+</strong>
                <span>Tests Pass</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category & Search Filters */}
      <div className="filter-bar">
        <div className="filter-pills" role="tablist" aria-label="Filter projects by category">
          {CATEGORIES.map(item => (
            <button
              key={item}
              role="tab"
              aria-selected={category === item}
              className={`filter-pill ${category === item ? 'is-active' : ''}`}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="search-input-wrap">
          <Search
            size={15}
            style={{
              position: 'absolute',
              left: 12,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--dim)',
              pointerEvents: 'none',
            }}
          />
          <input
            type="search"
            className="search-input"
            placeholder="Filter by FastAPI, Qdrant, Kafka..."
            aria-label="Search projects by keyword or technology"
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Project Cards */}
      {filtered.length === 0 ? (
        <div className="surface-card" style={{ textAlign: 'center', padding: 48 }}>
          <p style={{ marginBottom: 14 }}>
            No projects match “{query}” in {category}.
          </p>
          <button
            className="btn-lime"
            onClick={() => {
              setCategory('All');
              setQuery('');
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="projects-grid">
          {filtered.map((project, index) => {
            const spotlight = index === 0 && category === 'All' && !query;
            return (
              <article
                key={project.id}
                className={`project-card ${spotlight ? 'is-spotlight' : ''}`}
              >
                <div>
                  <div className="project-card-top">
                    <span className="eyebrow" style={{ color: spotlight ? '#d7e0ff' : 'var(--dim)' }}>
                      {String(index + 1).padStart(2, '0')} / {project.category}
                    </span>
                    <span className={`status-badge ${project.status}`}>
                      {project.status}
                    </span>
                  </div>

                  <h3 style={{ marginTop: 12 }}>{project.title}</h3>
                  <p style={{ marginTop: 8, fontSize: 14 }}>{project.shortDescription}</p>

                  {project.proofMetric && (
                    <div className="proof-pill" style={{ marginTop: 14 }}>
                      <CheckCircle2 size={14} />
                      <span>{project.proofMetric}</span>
                    </div>
                  )}

                  {(project.problem || project.solution) && (
                    <div className="project-pdp-list" style={{ marginTop: 16 }}>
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
                  <div className="tech-chips" style={{ marginBottom: 16 }}>
                    {project.technologies.slice(0, 7).map(tech => (
                      <span key={tech} className="tech-chip">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-card-footer">
                    <Link
                      href={`/projects/${project.slug}`}
                      className={spotlight ? 'btn-lime' : 'text-action'}
                    >
                      <span>Architecture &amp; Case Study</span>
                      <ArrowUpRight size={15} />
                    </Link>

                    <div className="card-link-group">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-action"
                          aria-label={`GitHub repository for ${project.title}`}
                        >
                          <Github size={15} />
                          <span>Repo</span>
                        </a>
                      )}
                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-action"
                          style={{ color: 'var(--lime)' }}
                          aria-label={`Live deployment for ${project.title}`}
                        >
                          <ExternalLink size={15} />
                          <span>Live</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Live GitHub Feed Strip */}
      <div className="github-strip">
        <div className="github-strip-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <GitBranch size={17} style={{ color: 'var(--lime)' }} />
            <strong style={{ fontSize: 15 }}>
              GitHub Activity — @{github.login} ({github.publicRepos} Public Repositories)
            </strong>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span className="eyebrow">
              SOURCE: {github.source === 'live-github-api' ? 'LIVE GITHUB API' : 'VERIFIED SNAPSHOT'}
            </span>
            <a
              href={github.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="text-action"
              style={{ color: 'var(--lime)' }}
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
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <strong>{repo.name}</strong>
                {repo.stars > 0 && (
                  <span className="eyebrow" style={{ display: 'inline-flex', alignItems: 'center', gap: 3, color: 'var(--lime)' }}>
                    <Star size={11} /> {repo.stars}
                  </span>
                )}
              </div>
              <p>{repo.description || 'Repository on github.com/monish0705'}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10 }}>
                <span className="eyebrow">{repo.language ?? 'Multi-stack'}</span>
                <span className="eyebrow" style={{ color: 'var(--lime)' }}>
                  {repo.featuredCaseStudySlug ? 'Case Study →' : 'Source →'}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
