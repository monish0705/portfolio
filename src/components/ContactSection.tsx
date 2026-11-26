'use client';

import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { contactEmail, site } from '@/data/site';

interface InquiryReceipt {
  id: string;
  receivedAt: string;
  inquiryType: string;
}

export function ContactSection() {
  const [copied, setCopied] = useState<'email' | 'phone' | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [inquiryType, setInquiryType] = useState<
    'Internship / Hiring' | 'Backend & AI Project' | 'Technical Collaboration'
  >('Internship / Hiring');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [receipt, setReceipt] = useState<InquiryReceipt | null>(null);

  async function copyValue(kind: 'email' | 'phone', value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(kind);
      setTimeout(() => setCopied(null), 3000);
    } catch {
      setCopied(null);
    }
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setErrorMsg('');
    setReceipt(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          organization,
          inquiryType,
          message,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        const detail =
          data.issues?.[0]?.message || data.error || 'Could not submit inquiry.';
        setErrorMsg(detail);
      } else {
        setReceipt(data.receipt);
        setName('');
        setEmail('');
        setOrganization('');
        setMessage('');
      }
    } catch {
      setErrorMsg('Network error reaching /api/contact.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className="page-section"
      aria-labelledby="contact-title"
    >
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">05 / CONTACT</span>
            <h2 id="contact-title">
              Let’s build something <em>dependable.</em>
            </h2>
          </div>
          <p className="section-lead">
            Open to backend engineering, software engineering, and applied-AI internships and collaborations.
          </p>
        </div>

        <div className="contact-grid">
          <div className="surface-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 22 }}>
            <div>
              <span className="status-badge live">{site.availability}</span>
              <h3 style={{ fontSize: 22, fontWeight: 700, marginTop: 14 }}>
                Direct Channels
              </h3>
              <p style={{ marginTop: 8, fontSize: 14 }}>
                Reach out by email or phone, inspect repositories on GitHub, or try the live ClinicFlow product.
              </p>
            </div>

            <div style={{ display: 'grid', gap: 10 }}>
              {contactEmail && (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, padding: '11px 14px', borderRadius: 10, border: '1px solid var(--line)', background: '#09090b' }}>
                  <a href={`mailto:${contactEmail}`} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, fontWeight: 500 }}>
                    <Mail size={15} style={{ color: 'var(--indigo)' }} />
                    <span>{contactEmail}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => void copyValue('email', site.email)}
                    aria-label="Copy email address"
                    style={{ color: 'var(--muted)' }}
                  >
                    {copied === 'email' ? <Check size={15} style={{ color: 'var(--emerald)' }} /> : <Copy size={15} />}
                  </button>
                </div>
              )}

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, padding: '11px 14px', borderRadius: 10, border: '1px solid var(--line)', background: '#09090b' }}>
                <a href={`tel:${site.phone.replace(/\s+/g, '')}`} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, fontWeight: 500 }}>
                  <Phone size={15} style={{ color: 'var(--indigo)' }} />
                  <span>{site.phone}</span>
                </a>
                <button
                  type="button"
                  onClick={() => void copyValue('phone', site.phone)}
                  aria-label="Copy phone number"
                  style={{ color: 'var(--muted)' }}
                >
                  {copied === 'phone' ? <Check size={15} style={{ color: 'var(--emerald)' }} /> : <Copy size={15} />}
                </button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: 'var(--muted)', paddingTop: 4 }}>
                <MapPin size={14} style={{ color: 'var(--dim)' }} />
                <span>{site.location} · Sir MVIT (B.E. CSE 2028)</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <a href={site.githubUrl} target="_blank" rel="noreferrer" className="btn-secondary">
                <Github size={15} />
                <span>GitHub</span>
                <ArrowUpRight size={13} />
              </a>
              <a href={site.linkedinUrl} target="_blank" rel="noreferrer" className="btn-secondary">
                <Linkedin size={15} />
                <span>LinkedIn</span>
                <ArrowUpRight size={13} />
              </a>
              <a href={site.clinicflowUrl} target="_blank" rel="noreferrer" className="btn-live">
                <span>ClinicFlow</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>

          <form
            className="surface-card"
            onSubmit={handleSubmit}
            style={{ display: 'grid', gap: 14 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
              <strong style={{ fontSize: 17 }}>Send an Inquiry</strong>
              <span className="eyebrow">POST /api/contact</span>
            </div>

            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={e => setWebsite(e.target.value)}
              style={{ position: 'absolute', left: '-9999px', width: 1, height: 1 }}
              aria-hidden="true"
            />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div>
                <label htmlFor="contact-name" className="eyebrow" style={{ display: 'block', marginBottom: 5 }}>
                  Name *
                </label>
                <input
                  id="contact-name"
                  className="text-input"
                  required
                  minLength={2}
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="eyebrow" style={{ display: 'block', marginBottom: 5 }}>
                  Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  className="text-input"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@company.com"
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div>
                <label htmlFor="contact-type" className="eyebrow" style={{ display: 'block', marginBottom: 5 }}>
                  Topic *
                </label>
                <select
                  id="contact-type"
                  className="select-input"
                  value={inquiryType}
                  onChange={e =>
                    setInquiryType(
                      e.target.value as
                        | 'Internship / Hiring'
                        | 'Backend & AI Project'
                        | 'Technical Collaboration',
                    )
                  }
                >
                  <option value="Internship / Hiring">Internship / Hiring</option>
                  <option value="Backend & AI Project">Backend &amp; AI Project</option>
                  <option value="Technical Collaboration">Technical Collaboration</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-org" className="eyebrow" style={{ display: 'block', marginBottom: 5 }}>
                  Organization (Optional)
                </label>
                <input
                  id="contact-org"
                  className="text-input"
                  value={organization}
                  onChange={e => setOrganization(e.target.value)}
                  placeholder="Company or team"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="eyebrow" style={{ display: 'block', marginBottom: 5 }}>
                Message *
              </label>
              <textarea
                id="contact-message"
                className="textarea-input"
                rows={4}
                required
                minLength={15}
                value={message}
                onChange={e => setMessage(e.target.value)}
                placeholder="Share role details, project scope, or timeline..."
              />
            </div>

            {errorMsg && (
              <p role="alert" style={{ color: '#f87171', fontSize: 13 }}>
                {errorMsg}
              </p>
            )}

            {receipt && (
              <div className="citation-card" role="status">
                <strong style={{ color: 'var(--emerald)', fontSize: 13 }}>
                  Inquiry persisted · Receipt {receipt.id}
                </strong>
                <p style={{ fontSize: 12, marginTop: 3 }}>
                  Validated &amp; stored at {new Date(receipt.receivedAt).toLocaleString()} ({receipt.inquiryType}).
                </p>
              </div>
            )}

            <button type="submit" className="btn-primary" disabled={submitting} style={{ justifySelf: 'start' }}>
              <Send size={14} />
              <span>{submitting ? 'Submitting...' : 'Submit Inquiry'}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
