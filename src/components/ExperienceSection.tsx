import { Award, Briefcase, Cpu, GraduationCap } from 'lucide-react';
import {
  aiWorkflow,
  buildPipeline,
  experience,
  principles,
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
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">02 / EXPERIENCE &amp; PRINCIPLES</span>
            <h2 id="experience-title">
              How I build &amp; <em>what I care about.</em>
            </h2>
          </div>
          <p className="section-lead">
            Combining independent product engineering at Tearlake with a test-governed development workflow and honest engineering boundaries.
          </p>
        </div>

        <div className="experience-grid">
          {/* Left column: Tearlake + Education + Coursework */}
          <div style={{ display: 'grid', gap: 18 }}>
            <article className="surface-card">
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10, marginBottom: 12 }}>
                <span className="status-badge live">
                  <Briefcase size={12} />
                  {role.period}
                </span>
                <span className="eyebrow">{role.location}</span>
              </div>

              <h3 style={{ fontSize: 22, fontWeight: 700 }}>
                {role.role} · {role.organization}
              </h3>
              <p style={{ marginTop: 8, fontSize: 14 }}>{role.summary}</p>

              <div style={{ display: 'grid', gap: 10, marginTop: 18 }}>
                {role.highlights.map(item => (
                  <div
                    key={item.title}
                    style={{
                      padding: '13px 15px',
                      borderRadius: 10,
                      border: '1px solid var(--line)',
                      background: 'rgba(9, 9, 11, 0.55)',
                    }}
                  >
                    <strong style={{ display: 'block', color: 'var(--white)', fontSize: 13, marginBottom: 4 }}>
                      {item.title}
                    </strong>
                    <p style={{ fontSize: 13 }}>{item.detail}</p>
                  </div>
                ))}
              </div>
            </article>

            <article className="surface-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <GraduationCap size={16} style={{ color: 'var(--indigo)' }} />
                <span className="eyebrow">EDUCATION</span>
              </div>
              <h3 style={{ fontSize: 19, fontWeight: 700 }}>{site.education.degree}</h3>
              <p style={{ marginTop: 4, fontSize: 14 }}>{site.education.institution}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
                <span className="status-badge live">{site.education.graduation}</span>
                <span className="status-badge">CGPA {site.education.cgpa}</span>
              </div>

              <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--line)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                  <Award size={15} style={{ color: 'var(--indigo)' }} />
                  <span className="eyebrow">PROFESSIONAL DEVELOPMENT</span>
                </div>
                <div style={{ display: 'grid', gap: 10 }}>
                  {professionalDevelopment.map(course => (
                    <div
                      key={course.title}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 10,
                      }}
                    >
                      <div>
                        <strong style={{ fontSize: 13.5, display: 'block' }}>{course.title}</strong>
                        <span style={{ fontSize: 12.5, color: 'var(--muted)' }}>
                          {course.subtitle}
                        </span>
                      </div>
                      <span className="status-badge" style={{ flexShrink: 0 }}>
                        {course.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </div>

          {/* Right column: How I like to build + AI workflow + What I care about */}
          <div style={{ display: 'grid', gap: 18 }}>
            <article className="surface-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Cpu size={16} style={{ color: 'var(--indigo)' }} />
                <span className="eyebrow">HOW I USE AI TO BUILD</span>
              </div>
              <h3 style={{ fontSize: 20, fontWeight: 700, marginTop: 10 }}>
                AI accelerates implementation. Tests and explicit rules decide what ships.
              </h3>

              <div className="pipeline-row" aria-label="Product engineering flow">
                {buildPipeline.map((stage, idx) => (
                  <span key={stage} className="pipeline-node">
                    {idx > 0 ? '→ ' : ''}
                    {stage}
                  </span>
                ))}
              </div>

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
              <span className="eyebrow">ENGINEERING PRINCIPLES</span>
              <div style={{ display: 'grid', gap: 12, marginTop: 14 }}>
                {principles.map(item => (
                  <div
                    key={item.title}
                    style={{
                      paddingBottom: 12,
                      borderBottom: '1px solid var(--line)',
                    }}
                  >
                    <strong style={{ display: 'block', fontSize: 14, color: 'var(--white)', marginBottom: 3 }}>
                      {item.title}
                    </strong>
                    <p style={{ fontSize: 13 }}>{item.detail}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
