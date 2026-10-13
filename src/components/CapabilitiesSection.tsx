'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Cpu, Layers3, Network, Workflow } from 'lucide-react';

const capabilities = [
  { title: 'AI & intelligent applications', icon: Cpu, number: '01', description: 'Connecting models, information, and interfaces to solve useful problems. My interests span machine learning, retrieval-augmented generation, and coordinated AI workflows.', skills: ['Python', 'scikit-learn', 'TensorFlow', 'NumPy', 'pandas', 'Matplotlib', 'LLM applications', 'RAG', 'FAISS', 'Vector databases', 'AI agents'], categories: ['AI applications', 'Marketing Automation'] },
  { title: 'Backend & API engineering', icon: Network, number: '02', description: 'Thinking in data models, clear interfaces, and dependable application logic. The systems behind the screen matter as much as the screen itself.', skills: ['Python', 'C++', 'FastAPI', 'Node.js', 'SQL', 'PostgreSQL', 'Apache Kafka', 'MLflow'], categories: ['Data systems', 'MLOps'] },
  { title: 'Full-stack product development', icon: Layers3, number: '03', description: 'Bringing a product idea from its underlying logic into a clear, responsive interface. A focus on thoughtful interactions and useful end-to-end experiences.', skills: ['JavaScript', 'TypeScript', 'HTML', 'CSS', 'React', 'Next.js', 'Tailwind CSS', 'Vercel', 'Netlify'], categories: ['Full-stack', 'Experiments'] },
  { title: 'Workflow & business automation', icon: Workflow, number: '04', description: 'Understanding the operational problem before choosing the integration. Exploring how messaging, APIs, and scheduling can reduce repetitive coordination.', skills: ['WhatsApp Business integrations', 'APIs', 'Appointment workflows', 'Notifications', 'Google Sheets'], categories: ['Automation'] },
];
export function CapabilitiesSection({ related }: { related: { title: string; slug: string; category: string }[] }) {
  const [active, setActive] = useState(0);
  const capability = capabilities[active];
  return <section id="capabilities" className="section capabilities-section" aria-labelledby="capabilities-title">
    <div className="section-heading"><span className="eyebrow">02 / CONNECTED CAPABILITIES</span><span className="eyebrow">A TOOLKIT, NOT A SCORECARD</span></div>
    <h2 id="capabilities-title">Different disciplines.<br/><em>One connected approach.</em></h2>
    <div className="capabilities-layout"><div className="capability-list" role="tablist" aria-label="Areas of work" aria-orientation="vertical">{capabilities.map((item, index) => <button key={item.number} id={`capability-tab-${index}`} role="tab" aria-selected={active === index} aria-controls="capability-panel" tabIndex={active === index ? 0 : -1} onKeyDown={event => { const target = event.key === 'ArrowDown' ? (index + 1) % 4 : event.key === 'ArrowUp' ? (index + 3) % 4 : event.key === 'Home' ? 0 : event.key === 'End' ? 3 : undefined; if (target !== undefined) { event.preventDefault(); setActive(target); document.getElementById(`capability-tab-${target}`)?.focus(); } }} onClick={() => setActive(index)}><span className="eyebrow">{item.number}</span><span>{item.title}</span><ArrowUpRight size={20}/></button>)}</div>
      <div id="capability-panel" role="tabpanel" tabIndex={0} aria-labelledby={`capability-tab-${active}`} className="capability-panel"><capability.icon size={35} strokeWidth={1}/><p>{capability.description}</p><div className="skill-tags">{capability.skills.map(skill => <span key={skill}>{skill}</span>)}</div><span className="capability-note">Technologies and areas of practice. No proficiency ratings.</span>{related.filter(p => capability.categories.includes(p.category)).map(p => <Link key={p.slug} className="small-link" href={`/projects/${p.slug}/`}>{p.title}<ArrowUpRight size={14}/></Link>)}</div>
    </div>
    <noscript><div className="no-script-skills">{capabilities.map(item => <p key={item.title}><strong>{item.title}:</strong> {item.skills.join(', ')}</p>)}</div></noscript>
  </section>;
}
