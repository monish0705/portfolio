import Link from 'next/link';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { site } from '@/data/site';
import type { Project } from '@/data/schema';
import { ArchitectureDiagram } from './ArchitectureDiagram';

export function Introduction() {
  return <section className="introduction section" id="introduction"><span className="eyebrow">THE POINT OF VIEW</span><div><h2>Technology is interesting.<br/><span>What it makes possible</span><br/>is what matters.</h2><p>I’m Monish, a Computer Science Engineering student exploring AI, software, and automation. I like turning a complicated problem into a system that makes sense — and then building it.</p></div><ArrowDownRight className="intro-arrow" size={64} strokeWidth={.8}/></section>;
}
export function AboutSection() {
  return <section id="about" className="section about-section" aria-labelledby="about-title"><div className="section-heading"><span className="eyebrow">03 / THE PERSON BEHIND THE SYSTEMS</span><span className="eyebrow">BENGALURU, INDIA</span></div>
    <div className="about-layout"><div><h2 id="about-title">Curiosity,<br/>with a bias<br/><em>toward building.</em></h2><div className="about-coordinate" aria-hidden="true"><span>IN</span><div/><span>BLR</span></div></div>
    <div className="about-copy"><p className="large-copy">I’m interested in the point where a clever technical idea becomes something someone can actually use.</p><p>That’s why I bring AI and software engineering together. Models need context, products need reliable foundations, and good automation starts with understanding the work.</p><p>My approach is to break unfamiliar problems into smaller parts, build a focused version, and learn from how the pieces fit together. I want to keep building intelligent applications and practical tools that earn their place in everyday workflows.</p><div className="education"><span className="eyebrow">EDUCATION</span><strong>{site.education}</strong><span>{site.institution}</span></div></div></div>
  </section>;
}
export function VentureSection() {
  return <section id="tearlake" className="section venture-section" aria-labelledby="venture-title"><div className="section-heading"><span className="eyebrow">04 / INDEPENDENT BUILDING</span><span className="venture-tag">ENTREPRENEURIAL INITIATIVE</span></div>
    <div className="venture-intro"><div className="venture-brand" aria-hidden="true">T<span>↗</span></div><div><p className="eyebrow">AUTOMATION WITH A PRACTICAL PURPOSE</p><h2 id="venture-title">Tearlake Auto<span className="accent">.</span></h2><p className="large-copy">Make the workflow simpler.<br/>Make more time for the work.</p></div></div>
    <div className="venture-columns"><div><h3>The operational problem</h3><p>Clinic appointments involve more than picking a time: changes, availability, reminders, and questions all need to stay connected.</p></div><div><h3>The direction</h3><p>My automation venture explores practical business solutions, including WhatsApp-based clinic appointment workflows. The aim is less repetitive coordination and clearer communication.</p></div><div><h3>The engineering questions</h3><p>How should availability be checked? What happens when a booking changes? Where should a person take over? These questions shape a responsible workflow.</p></div></div>
    <ArchitectureDiagram architecture={{ kind: 'workflow', label: 'ILLUSTRATIVE WORKFLOW / NOT A DEPLOYMENT CLAIM', nodes: [
      { title: 'Patient', description: 'An appointment request', detail: 'Start with the person’s intent: request a time, change a booking, or ask a question. Unclear requests should lead to clarification.' },
      { title: 'WhatsApp', description: 'A familiar interface', detail: 'The messaging interface carries the request into the workflow and returns the reply through the same conversation.' },
      { title: 'API', description: 'Validated message events', detail: 'An API boundary separates incoming message events from scheduling decisions. Validation belongs before any action on a booking.' },
      { title: 'Logic', description: 'Scheduling rules', detail: 'Interpret the request, then apply explicit scheduling rules. Ambiguous requests and exceptional cases need a route to human assistance.' },
      { title: 'Booking data', description: 'Availability & appointments', detail: 'Consult the source of availability before proposing a slot. A proposed booking is different from a confirmed change to appointment data.' },
      { title: 'Response', description: 'Confirmation & reminders', detail: 'Return a clear result to the conversation. Confirm only checked actions; treat reminder delivery as a separate integration to verify.' },
    ] }}/>
    <p className="venture-disclosure">An entrepreneurial initiative focused on automation. The workflow above illustrates the design direction; commercial deployment and implemented integrations are not claimed.</p>
  </section>;
}
export function ExperimentsSection({ projects }: { projects: Project[] }) {
  const experiments = projects.filter(project => project.category === 'Experiments');
  return <section id="experiments" className="section experiments-section" aria-labelledby="experiments-title"><div className="section-heading"><span className="eyebrow">05 / THE EXPERIMENTAL SIDE</span><span className="eyebrow">ROOM TO EXPLORE</span></div><div className="experiments-layout"><div><h2 id="experiments-title">Stay curious.<br/><em>Make something.</em></h2><p>A space for creative coding, interaction studies, and ideas explored through making.</p></div><div className="experiment-content">{experiments.length ? experiments.map(project => <Link className="experiment-row" key={project.id} href={`/projects/${project.slug}/`}><div><span className="eyebrow">{project.status}</span><h3>{project.title}</h3><p>{project.shortDescription}</p></div><ArrowUpRight/></Link>) : <div className="experiment-row"><div><span className="eyebrow">INTERACTION STUDY / THIS PORTFOLIO</span><h3>The neural loom</h3><p>A living surface woven from geometry and light. Pointer movement steers it; scrolling reshapes its constellation; luminous bands flow across its surface.</p><a className="small-link" href="#opening">Interact with the study <ArrowUpRight size={15}/></a></div><div className="mini-core" aria-hidden="true"><i/><i/><i/></div></div>}</div></div></section>;
}
