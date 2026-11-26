import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, CheckCircle2, ExternalLink, Github } from 'lucide-react';
import { getProject, publishedProjects } from '@/data/projects';
import { safeUrl, site } from '@/data/site';
import { ArchitectureDiagram } from '@/components/ArchitectureDiagram';

export function generateStaticParams() {
  return publishedProjects.map(p => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: 'Project not found', robots: { index: false, follow: false } };
  return {
    title: project.title,
    description: project.shortDescription,
    ...(safeUrl(site.websiteUrl) ? { alternates: { canonical: `/projects/${project.slug}` } } : {}),
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const currentIndex = publishedProjects.findIndex(p => p.slug === project.slug);
  const nextProject = publishedProjects[(currentIndex + 1) % publishedProjects.length];

  const listSections = [
    ['Key Features & Workflows', project.keyFeatures],
    ['Implemented Functionality', project.implemented],
    ['Technical Challenges', project.technicalChallenges],
    ['Engineering Decisions & Trade-offs', project.decisionsAndTradeoffs],
    ['Verified Proof & Results', project.results],
    ['Roadmap & Future Work', project.futureImprovements],
  ] as const;

  return (
    <main id="main-content" className="case-shell">
      <Link className="btn-outline" href="/#work" style={{ padding: '8px 14px', fontSize: 12 }}>
        <ArrowLeft size={14} />
        <span>All Selected Work</span>
      </Link>

      <header className="case-hero-card">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 }}>
          <span className="eyebrow" style={{ color: 'var(--lime)' }}>
            {project.category}
          </span>
          <span className={`status-badge ${project.status}`}>{project.status}</span>
        </div>

        <h1>{project.title}</h1>
        <p style={{ fontSize: 17, maxWidth: 820 }}>{project.fullDescription}</p>

        {project.proofMetric && (
          <div className="proof-pill" style={{ marginTop: 18 }}>
            <CheckCircle2 size={15} />
            <span>{project.proofMetric}</span>
          </div>
        )}

        <div className="tech-chips" style={{ marginTop: 20 }}>
          {project.technologies.map(tech => (
            <span key={tech} className="tech-chip">
              {tech}
            </span>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 24 }}>
          {project.githubUrl && (
            <a className="btn-lime" href={project.githubUrl} target="_blank" rel="noreferrer">
              <Github size={15} />
              <span>View GitHub Source</span>
              <ArrowUpRight size={15} />
            </a>
          )}
          {project.liveDemoUrl && (
            <a className="btn-outline" href={project.liveDemoUrl} target="_blank" rel="noreferrer">
              <ExternalLink size={15} />
              <span>Live Deployment</span>
              <ArrowUpRight size={15} />
            </a>
          )}
          <a
            className="btn-outline"
            href={`/api/projects/${project.slug}`}
            target="_blank"
            rel="noreferrer"
          >
            <span>JSON API Contract</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </header>

      <div className="case-section-grid">
        {project.problem && (
          <section className="case-card">
            <span className="eyebrow" style={{ color: 'var(--lime)' }}>
              PROBLEM
            </span>
            <h2 style={{ marginTop: 8 }}>Operational Bottleneck</h2>
            <p>{project.problem}</p>
          </section>
        )}

        {project.solution && (
          <section className="case-card">
            <span className="eyebrow" style={{ color: 'var(--lime)' }}>
              DESIGN
            </span>
            <h2 style={{ marginTop: 8 }}>Deterministic Solution</h2>
            <p>{project.solution}</p>
          </section>
        )}
      </div>

      {project.architecture && (
        <section style={{ marginTop: 24 }}>
          <ArchitectureDiagram architecture={project.architecture} />
        </section>
      )}

      <div className="case-section-grid">
        {listSections
          .filter(([, items]) => items.length > 0)
          .map(([heading, items]) => (
            <section key={heading} className="case-card">
              <h2>{heading}</h2>
              <ul>
                {items.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
      </div>

      {project.caseStudySections.length > 0 && (
        <div className="case-section-grid">
          {project.caseStudySections.map(sec => (
            <section key={sec.heading} className="case-card">
              <h2>{sec.heading}</h2>
              <p>{sec.body}</p>
            </section>
          ))}
        </div>
      )}

      <nav
        aria-label="Case study pagination"
        style={{
          marginTop: 42,
          paddingTop: 28,
          borderTop: '1px solid var(--line)',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        <Link className="btn-outline" href="/#work">
          <ArrowLeft size={15} />
          <span>Back to Portfolio</span>
        </Link>
        {nextProject && nextProject.slug !== project.slug && (
          <Link className="btn-lime" href={`/projects/${nextProject.slug}`}>
            <span>Next: {nextProject.title.split('—')[0].trim()}</span>
            <ArrowUpRight size={15} />
          </Link>
        )}
      </nav>
    </main>
  );
}
