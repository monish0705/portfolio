import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, ExternalLink, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import {
  aiWorkflow,
  experience,
  professionalDevelopment,
  site,
  toolkitGroups,
} from '@/data/site';
import { publishedProjects } from '@/data/projects';

export const metadata: Metadata = {
  title: 'Resume',
  description: `Structured engineering resume for ${site.name} — ${site.role}.`,
};

export default function ResumePage() {
  const resumeProjects = publishedProjects.slice(0, 6);

  return (
    <main id="main-content" className="case-shell">
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 }}>
        <Link className="btn-secondary" href="/" style={{ padding: '7px 13px', fontSize: 12 }}>
          <ArrowLeft size={14} />
          <span>Back to Portfolio</span>
        </Link>

        <div style={{ display: 'flex', gap: 8 }}>
          <a href={`mailto:${site.email}`} className="btn-primary" style={{ padding: '7px 13px', fontSize: 12 }}>
            <Mail size={13} />
            <span>Email Monish</span>
          </a>
          <a href={site.githubUrl} target="_blank" rel="noreferrer" className="btn-secondary" style={{ padding: '7px 13px', fontSize: 12 }}>
            <Github size={13} />
            <span>GitHub</span>
          </a>
        </div>
      </div>

      <section className="case-hero-card">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 16 }}>
          <div>
            <span className="eyebrow" style={{ color: 'var(--emerald)' }}>
              {site.availability}
            </span>
            <h1 style={{ marginBottom: 6 }}>{site.name}</h1>
            <p style={{ fontSize: 16, color: 'var(--white)', fontWeight: 500 }}>
              {site.role}
            </p>
          </div>

          <div style={{ display: 'grid', gap: 6, fontSize: 13 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <MapPin size={13} style={{ color: 'var(--indigo)' }} /> {site.location}
            </span>
            <a href={`mailto:${site.email}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <Mail size={13} style={{ color: 'var(--indigo)' }} /> {site.email}
            </a>
            <a href={`tel:${site.phone.replace(/\s+/g, '')}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <Phone size={13} style={{ color: 'var(--indigo)' }} /> {site.phone}
            </a>
            <a href={site.linkedinUrl} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <Linkedin size={13} style={{ color: 'var(--indigo)' }} /> linkedin.com/in/monishraj-tearlake
            </a>
          </div>
        </div>

        <p style={{ marginTop: 16, maxWidth: 880 }}>{site.description}</p>
      </section>

      <div className="case-section-grid">
        <section className="case-card">
          <span className="eyebrow" style={{ color: 'var(--indigo)' }}>
            EXPERIENCE
          </span>
          <h2 style={{ marginTop: 8 }}>
            {experience[0].role} — {experience[0].organization}
          </h2>
          <p className="eyebrow" style={{ marginBottom: 12 }}>
            {experience[0].location} · {experience[0].period}
          </p>
          <ul>
            {experience[0].highlights.map(item => (
              <li key={item.title}>
                <strong style={{ color: 'var(--white)' }}>{item.title}:</strong> {item.detail}
              </li>
            ))}
          </ul>
        </section>

        <section className="case-card">
          <span className="eyebrow" style={{ color: 'var(--indigo)' }}>
            EDUCATION &amp; COURSEWORK
          </span>
          <h2 style={{ marginTop: 8 }}>{site.education.degree}</h2>
          <p>{site.education.institution}</p>
          <p className="eyebrow" style={{ color: 'var(--emerald)', marginTop: 6, marginBottom: 14 }}>
            {site.education.graduation} · CGPA {site.education.cgpa}
          </p>
          <ul>
            {professionalDevelopment.map(item => (
              <li key={item.title}>
                <strong style={{ color: 'var(--white)' }}>{item.title}</strong> ({item.status}) — {item.subtitle}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="case-card" style={{ marginTop: 20 }}>
        <span className="eyebrow" style={{ color: 'var(--indigo)' }}>
          SELECTED WORK: PROBLEM, DESIGN, PROOF &amp; LIVE DEMOS
        </span>
        <div style={{ display: 'grid', gap: 16, marginTop: 16 }}>
          {resumeProjects.map(project => (
            <div
              key={project.id}
              style={{
                paddingBottom: 14,
                borderBottom: '1px solid var(--line)',
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Link href={`/projects/${project.slug}`} className="text-action" style={{ fontSize: 16, fontWeight: 600, color: 'var(--white)' }}>
                    <span>{project.title}</span>
                    <ArrowUpRight size={14} />
                  </Link>
                  {project.liveDemoUrl && (
                    <a href={project.liveDemoUrl} target="_blank" rel="noreferrer" className="btn-live" style={{ padding: '4px 9px', fontSize: 11 }}>
                      <span>Live</span>
                      <ExternalLink size={11} />
                    </a>
                  )}
                </div>
                {project.proofMetric && (
                  <span className="eyebrow" style={{ color: 'var(--emerald)' }}>
                    {project.proofMetric}
                  </span>
                )}
              </div>
              <p style={{ fontSize: 13, marginTop: 6 }}>
                <strong style={{ color: 'var(--white)' }}>Problem:</strong> {project.problem}
              </p>
              <p style={{ fontSize: 13, marginTop: 4 }}>
                <strong style={{ color: 'var(--white)' }}>Design:</strong> {project.solution}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="case-section-grid">
        <section className="case-card">
          <span className="eyebrow" style={{ color: 'var(--indigo)' }}>
            HOW I USE AI TO BUILD
          </span>
          <h2 style={{ marginTop: 8 }}>AI Workflow Discipline</h2>
          <ul>
            {aiWorkflow.map(w => (
              <li key={w.step}>
                <strong style={{ color: 'var(--white)' }}>{w.title}:</strong> {w.detail}
              </li>
            ))}
          </ul>
        </section>

        <section className="case-card">
          <span className="eyebrow" style={{ color: 'var(--indigo)' }}>
            TOOLKIT
          </span>
          <h2 style={{ marginTop: 8 }}>Technical Capabilities</h2>
          <ul>
            {toolkitGroups.map(group => (
              <li key={group.id}>
                <strong style={{ color: 'var(--white)' }}>{group.title}:</strong> {group.skills.join(', ')}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
