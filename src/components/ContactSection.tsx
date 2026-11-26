'use client';

import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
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
      <div className="section-header">
        <span className="ghost-watermark" aria-hidden="true">
          CONTACT
        </span>
        <div className="section-heading-row">
          <div>
            <div className="accent-rule-title">
              <span className="accent-bar" />
              <span className="eyebrow">05 / GET IN TOUCH</span>
            </div>
            <h2 id="contact-title">
              Ready for <em>Backend &amp; Applied AI</em> Impact.
            </h2>
          </div>
          <p className="section-lead">
            Open to Backend Engineering, Software Engineering, and Applied-AI internships and ambitious engineering collaborations.
          </p>
        </div>
      </div>

      <div className="contact-grid">
        {/* Cobalt Direct Card */}
        <div className="contact-direct-card">
          <div>
            <span className="status-badge deployed" style={{ background: 'rgba(7,8,12,0.5)' }}>
              {site.availability}
            </span>
            <h3 style={{ fontSize: 30, fontWeight: 800, marginTop: 18, lineHeight: 1.15 }}>
              Let’s build dependable systems together.
            </h3>
            <p style={{ marginTop: 12 }}>
              Reach out directly via email or phone, or submit a validated inquiry through the live backend form.
            </p>
          </div>

          <div style={{ display: 'grid', gap: 14 }}>
            {contactEmail && (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, padding: '12px 14px', borderRadius: 10, background: 'rgba(7, 8, 12, 0.42)' }}>
                <a href={`mailto:${contactEmail}`} style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 600 }}>
                  <Mail size={16} style={{ color: 'var(--lime)' }} />
                  <span>{contactEmail}</span>
                </a>
                <button
                  type="button"
                  onClick={() => void copyValue('email', site.email)}
                  aria-label="Copy email address"
                  style={{ color: 'var(--lime)' }}
                >
                  {copied === 'email' ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
            )}

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, padding: '12px 14px', borderRadius: 10, background: 'rgba(7, 8, 12, 0.42)' }}>
              <a href={`tel:${site.phone.replace(/\s+/g, '')}`} style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 600 }}>
                <Phone size={16} style={{ color: 'var(--lime)' }} />
                <span>{site.phone}</span>
              </a>
              <button
                type="button"
                onClick={() => void copyValue('phone', site.phone)}
                aria-label="Copy phone number"
                style={{ color: 'var(--lime)' }}
              >
                {copied === 'phone' ? <Check size={16} /> : <Copy size={16} />}
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: '#dbe2ff' }}>
              <MapPin size={15} style={{ color: 'var(--lime)' }} />
              <span>{site.location} · Sir MVIT (B.E. CSE 2028)</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <a
              href={site.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-lime"
            >
              <Github size={16} />
              <span>GitHub</span>
              <ArrowUpRight size={15} />
            </a>
            <a
              href={site.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
              style={{ borderColor: 'rgba(255,255,255,0.35)' }}
            >
              <Linkedin size={16} />
              <span>LinkedIn</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        {/* Validated Backend Inquiry Form */}
        <form
          className="surface-card"
          onSubmit={handleSubmit}
          style={{ display: 'grid', gap: 16 }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
            <strong style={{ fontSize: 18 }}>Send a Structured Inquiry</strong>
            <span className="eyebrow" style={{ color: 'var(--lime)' }}>
              POST /api/contact
            </span>
          </div>

          {/* Honeypot field for bot filtering */}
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
              <label htmlFor="contact-name" className="eyebrow" style={{ display: 'block', marginBottom: 6 }}>
                Your Name *
              </label>
              <input
                id="contact-name"
                className="text-input"
                required
                minLength={2}
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Recruiter / Founder / Engineer"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="eyebrow" style={{ display: 'block', marginBottom: 6 }}>
                Email Address *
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
              <label htmlFor="contact-type" className="eyebrow" style={{ display: 'block', marginBottom: 6 }}>
                Inquiry Type *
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
              <label htmlFor="contact-org" className="eyebrow" style={{ display: 'block', marginBottom: 6 }}>
                Company / Team (Optional)
              </label>
              <input
                id="contact-org"
                className="text-input"
                value={organization}
                onChange={e => setOrganization(e.target.value)}
                placeholder="Organization name"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className="eyebrow" style={{ display: 'block', marginBottom: 6 }}>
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
            <p role="alert" style={{ color: '#ff6b81', fontSize: 13 }}>
              {errorMsg}
            </p>
          )}

          {receipt && (
            <div className="citation-card" role="status">
              <strong style={{ color: 'var(--lime)', fontSize: 13 }}>
                Inquiry persisted · Receipt {receipt.id}
              </strong>
              <p style={{ fontSize: 12, marginTop: 4 }}>
                Validated &amp; stored at {new Date(receipt.receivedAt).toLocaleString()} ({receipt.inquiryType}).
              </p>
            </div>
          )}

          <button type="submit" className="btn-lime" disabled={submitting} style={{ justifySelf: 'start' }}>
            <Send size={15} />
            <span>{submitting ? 'Validating & Saving...' : 'Submit Inquiry'}</span>
          </button>
        </form>
      </div>
    </section>
  );
}
