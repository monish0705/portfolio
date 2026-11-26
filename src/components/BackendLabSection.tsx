'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Play, Send, ShieldCheck, Terminal } from 'lucide-react';
import type { GroundedAnswer } from '@/lib/knowledge';

const PRESET_QUESTIONS = [
  'Which projects have automated tests?',
  'How does SonicBridge send data over sound?',
  'Tell me about SAMAY and Decimal math',
  'How does Screenwise prevent RAG hallucinations?',
];

const ENDPOINTS = [
  { label: 'GET /api/health', url: '/api/health' },
  { label: 'GET /api/projects', url: '/api/projects' },
  { label: 'GET /api/github', url: '/api/github' },
] as const;

export function BackendLabSection() {
  const [question, setQuestion] = useState(PRESET_QUESTIONS[0]);
  const [loadingAsk, setLoadingAsk] = useState(false);
  const [askError, setAskError] = useState('');
  const [result, setResult] = useState<GroundedAnswer | null>(null);

  const [activeEndpoint, setActiveEndpoint] = useState<string>(ENDPOINTS[0].url);
  const [apiResponse, setApiResponse] = useState<string>(
    '// Select any endpoint above and click Execute to inspect live JSON from the Next.js backend.',
  );
  const [apiStatus, setApiStatus] = useState<string>('READY');
  const [loadingApi, setLoadingApi] = useState(false);

  async function askAssistant(promptText: string) {
    setLoadingAsk(true);
    setAskError('');
    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: promptText }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAskError(data.error || 'Request failed.');
      } else {
        setResult(data);
      }
    } catch {
      setAskError('Unable to reach /api/assistant.');
    } finally {
      setLoadingAsk(false);
    }
  }

  async function runEndpoint(url: string) {
    setActiveEndpoint(url);
    setLoadingApi(true);
    setApiStatus('FETCHING...');
    try {
      const res = await fetch(url);
      const json = await res.json();
      setApiStatus(`${res.status} ${res.ok ? 'OK' : 'ERROR'} · JSON`);
      setApiResponse(JSON.stringify(json, null, 2));
    } catch {
      setApiStatus('NETWORK ERROR');
      setApiResponse('{"error": "Failed to fetch endpoint."}');
    } finally {
      setLoadingApi(false);
    }
  }

  return (
    <section
      id="backend-lab"
      className="page-section"
      aria-labelledby="backend-lab-title"
    >
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">04 / LIVE BACKEND &amp; RETRIEVAL LAB</span>
            <h2 id="backend-lab-title">
              Interactive API &amp; <em>evidence-grounded Q&amp;A.</em>
            </h2>
          </div>
          <p className="section-lead">
            Live Next.js Route Handlers with Zod schema validation, deterministic passage citations, and GitHub API aggregation.
          </p>
        </div>

        <div className="lab-grid">
          <div className="terminal-panel">
            <div className="terminal-topbar">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <ShieldCheck size={15} style={{ color: 'var(--emerald)' }} />
                <span className="eyebrow" style={{ color: 'var(--white)' }}>
                  POST /api/assistant · SOURCE-GROUNDED RETRIEVAL
                </span>
              </div>
              <span className="eyebrow">ZOD VALIDATED</span>
            </div>

            <div className="terminal-body">
              <p style={{ fontSize: 13, marginBottom: 14 }}>
                Answers are grounded in verified resume &amp; repository passages. Queries without supporting evidence are explicitly marked unverified.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginBottom: 14 }}>
                {PRESET_QUESTIONS.map(preset => (
                  <button
                    key={preset}
                    type="button"
                    className="filter-pill"
                    style={{ fontSize: 11, padding: '5px 10px' }}
                    onClick={() => {
                      setQuestion(preset);
                      void askAssistant(preset);
                    }}
                  >
                    {preset}
                  </button>
                ))}
              </div>

              <form
                className="question-form"
                onSubmit={e => {
                  e.preventDefault();
                  void askAssistant(question);
                }}
              >
                <input
                  type="text"
                  className="text-input"
                  value={question}
                  onChange={e => setQuestion(e.target.value)}
                  aria-label="Ask a grounded question about Monish MR"
                  placeholder="Ask about SonicBridge, SAMAY, ClinicFlow, Tearlake..."
                />
                <button type="submit" className="btn-primary" disabled={loadingAsk} style={{ flexShrink: 0 }}>
                  <Send size={14} />
                  <span>{loadingAsk ? 'Querying...' : 'Ask API'}</span>
                </button>
              </form>

              {askError && (
                <p style={{ color: '#f87171', fontSize: 13, marginTop: 12 }} role="alert">
                  {askError}
                </p>
              )}

              {result && (
                <div style={{ marginTop: 16, display: 'grid', gap: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <span className={`status-badge ${result.grounded ? 'live' : ''}`}>
                      {result.grounded ? `GROUNDED · ${result.confidence.toUpperCase()}` : 'UNVERIFIED'}
                    </span>
                    <span className="eyebrow">
                      {result.citations.length} SOURCE{result.citations.length === 1 ? '' : 'S'}
                    </span>
                  </div>

                  <p style={{ color: 'var(--white)', fontSize: 13.5, lineHeight: 1.65 }}>
                    {result.answer}
                  </p>

                  {result.citations.length > 0 && (
                    <div style={{ display: 'grid', gap: 8 }}>
                      {result.citations.map(citation => (
                        <div key={citation.sourceId} className="citation-card">
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                            <span className="eyebrow" style={{ color: 'var(--emerald)' }}>
                              [{citation.sourceId}] · {citation.section}
                            </span>
                            {citation.href && (
                              <Link href={citation.href} className="text-action" style={{ fontSize: 11, color: 'var(--white)' }}>
                                <span>Open</span>
                                <ArrowUpRight size={12} />
                              </Link>
                            )}
                          </div>
                          <p style={{ fontSize: 12, marginTop: 4 }}>{citation.passage}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="terminal-panel">
            <div className="terminal-topbar">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Terminal size={15} style={{ color: 'var(--indigo)' }} />
                <span className="eyebrow" style={{ color: 'var(--white)' }}>
                  REST API INSPECTOR
                </span>
              </div>
              <span className="eyebrow" style={{ color: 'var(--emerald)' }}>
                {apiStatus}
              </span>
            </div>

            <div className="terminal-body" style={{ display: 'grid', gap: 12 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {ENDPOINTS.map(ep => (
                  <button
                    key={ep.url}
                    type="button"
                    className={`filter-pill ${activeEndpoint === ep.url ? 'is-active' : ''}`}
                    onClick={() => void runEndpoint(ep.url)}
                  >
                    {ep.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="btn-secondary"
                disabled={loadingApi}
                onClick={() => void runEndpoint(activeEndpoint)}
                style={{ justifySelf: 'start' }}
              >
                <Play size={13} />
                <span>{loadingApi ? 'Running...' : `Execute ${activeEndpoint}`}</span>
              </button>

              <pre className="code-preview" aria-live="polite">
                <code>{apiResponse}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
