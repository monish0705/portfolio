'use client';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, FileText } from 'lucide-react';
import { contactEmail, safeUrl, site } from '@/data/site';

const paths = ['Hire / Internship opportunities', 'Discuss a project', 'Connect professionally'];
export function ContactSection() {
  const [feedback, setFeedback] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  async function copyEmail() {
    if (!contactEmail) return;
    try { await navigator.clipboard.writeText(contactEmail); setFeedback('Email copied'); }
    catch { setFeedback(`Copy unavailable. You can select the email address: ${contactEmail}`); }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setFeedback(''), 6000);
  }
  const linkedin = safeUrl(site.linkedinUrl);
  const github = safeUrl(site.githubUrl);
  const resume = safeUrl(site.resumeUrl);
  return <section id="contact" className="section contact-section" aria-labelledby="contact-title"><div className="section-heading"><span className="eyebrow">06 / WHAT COMES NEXT</span><span className="eyebrow">LET’S MAKE IT USEFUL</span></div><div className="contact-motif" aria-hidden="true"><i/><i/><i/></div><h2 id="contact-title">Have a problem<br/><em>worth building for?</em></h2><p className="contact-copy">I’m interested in AI engineering opportunities, ambitious software projects, and collaborations that turn useful ideas into working products.</p>
    <div className="contact-paths">{paths.map((path, i) => {
      const href = i === 2 && linkedin ? linkedin : contactEmail ? `mailto:${contactEmail}?subject=${encodeURIComponent(path)}` : undefined;
      return href ? <a key={path} href={href} {...(href.startsWith('https:') ? { target: '_blank', rel: 'noreferrer' } : {})} className="contact-path"><span className="eyebrow">0{i + 1}</span><span>{path}</span><ArrowUpRight size={18}/></a> : <div key={path} className="contact-path contact-interest"><span className="eyebrow">0{i + 1}</span><span>{path}</span></div>;
    })}</div>
    {contactEmail && <div className="email-row"><a className="email-link" href={`mailto:${contactEmail}`}>{contactEmail}</a><button className="icon-button" onClick={copyEmail} aria-label="Copy email address">{feedback === 'Email copied' ? <Check size={18}/> : <Copy size={18}/>}</button></div>}
    <p className="copy-feedback" role="status" aria-live="polite">{feedback}</p>
    {(linkedin || github || resume) && <div className="social-links">{linkedin && <a href={linkedin} target="_blank" rel="noreferrer" aria-label={`${site.name} on LinkedIn`}><Linkedin size={15}/>LinkedIn<ArrowUpRight size={15}/></a>}{github && <a href={github} target="_blank" rel="noreferrer" aria-label={`${site.name} on GitHub`}><Github size={15}/>GitHub<ArrowUpRight size={15}/></a>}{resume && <a href={resume} target="_blank" rel="noreferrer"><FileText size={15}/>Résumé<ArrowUpRight size={15}/></a>}</div>}
  </section>;
}
