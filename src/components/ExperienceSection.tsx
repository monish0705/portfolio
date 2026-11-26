import { Award, Briefcase, Cpu, GraduationCap } from 'lucide-react';
import {
  aiWorkflow,
  experience,
  professionalDevelopment,
  site,
} from '@/data/site';

export function ExperienceSection() {
  const role = experience[0];

  return (
    <section
      id="experience"
      className="page-section"
      aria-labelledby="experience-title"
    >
      <div className="section-header">
        <span className="ghost-watermark" aria-hidden="true">
          EXPERIENCE
        </span>
        <div className="section-heading-row">
          <div>
            <div className="accent-rule-title">
              <span className="accent-bar" />
              <span className="eyebrow">02 / EXECUTION &amp; DISCIPLINE</span>
            </div>
            <h2 id="experience-title">
              Product Execution &amp; <em>Engineering Rigor.</em>
            </h2>
          </div>
          <p className="section-lead">
            Shipping FastAPI services, integration debugging, and AI-assisted development governed by tests and explicit rules.
          </p>
        </div>
      </div>

      <div className="experience-grid">
        {/* Tearlake Experience + Education */}
        <div style={{ display: 'grid', gap: 20 }}>
          <article className="surface-card">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, marginBottom: 14 }}>
              <span className="hero-badge-pill">
                <Briefcase size={13} />
                {role.period}
              </span>
              <span className="eyebrow">{role.location}</span>
            </div>

            <h3 style={{ fontSize: 25, fontWeight: 800 }}>
              {role.role} — <span style={{ color: 'var(--lime)' }}>{role.organization}</span>
            </h3>
            <p style={{ marginTop: 10 }}>{role.summary}</p>

            <div style={{ display: 'grid', gap: 12, marginTop: 20 }}>
              {role.highlights.map(item => (
                <div
                  key={item.title}
                  style={{
                    padding: '14px 16px',
                    borderRadius: 10,
                    border: '1px solid var(--line)',
                    background: 'rgba(7, 8, 12, 0.7)',
                  }}
                >
                  <strong style={{ display: 'block', color: 'var(--lime)', fontSize: 13, marginBottom: 4 }}>
                    {item.title}
                  </strong>
                  <p style={{ fontSize: 13 }}>{item.detail}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="surface-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <GraduationCap size={18} style={{ color: 'var(--lime)' }} />
              <span className="eyebrow">EDUCATION</span>
            </div>
            <h3 style={{ fontSize: 21, fontWeight: 700 }}>{site.education.degree}</h3>
            <p style={{ marginTop: 6 }}>{site.education.institution}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 14 }}>
              <span className="status-badge deployed">{site.education.graduation}</span>
              <span className="status-badge">CGPA {site.education.cgpa}</span>
            </div>
          </article>
        </div>

        {/* How I use AI to build + Professional Development */}
        <div style={{ display: 'grid', gap: 20 }}>
          <article
            className="surface-card"
            style={{
              background:
                'linear-gradient(155deg, rgba(40, 57, 255, 0.2), rgba(13, 15, 23, 0.94))',
              borderColor: 'rgba(69, 88, 255, 0.45)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Cpu size={18} style={{ color: 'var(--lime)' }} />
              <span className="eyebrow" style={{ color: '#dbe2ff' }}>
                HOW I USE AI TO BUILD
              </span>
            </div>
            <h3 style={{ fontSize: 22, fontWeight: 800, marginTop: 10 }}>
              AI accelerates implementation. Tests and explicit rules decide what ships.
            </h3>

            <div className="ai-steps-grid">
              {aiWorkflow.map(stage => (
                <div key={stage.step} className="ai-step-card">
                  <span>STEP {stage.step}</span>
                  <h4>{stage.title}</h4>
                  <p>{stage.detail}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="surface-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <Award size={18} style={{ color: 'var(--lime)' }} />
              <span className="eyebrow">PROFESSIONAL DEVELOPMENT</span>
            </div>
            <div style={{ display: 'grid', gap: 12 }}>
              {professionalDevelopment.map(course => (
                <div
                  key={course.title}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                    paddingBottom: 12,
                    borderBottom: '1px solid var(--line)',
                  }}
                >
                  <div>
                    <strong style={{ display: 'block', fontSize: 14 }}>{course.title}</strong>
                    <span style={{ fontSize: 13, color: 'var(--muted)' }}>
                      {course.subtitle}
                    </span>
                  </div>
                  <span className="status-badge" style={{ color: 'var(--lime)', flexShrink: 0 }}>
                    {course.status}
                  </span>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
