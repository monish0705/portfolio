import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { getProject, publishedProjects } from '@/data/projects';
import { safeUrl, site } from '@/data/site';
import { ArchitectureDiagram } from '@/components/ArchitectureDiagram';

export const dynamicParams = false;
export function generateStaticParams() { return publishedProjects.length ? publishedProjects.map(p => ({ slug: p.slug })) : [{ slug: '__no-published-projects' }]; }
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params; const project = getProject(slug);
  if (!project) return { title: 'Project not found', robots: { index: false, follow: false } };
  return { title: project.title, description: project.shortDescription, ...(safeUrl(site.websiteUrl) ? { alternates: { canonical: `/projects/${project.slug}/` } } : {}), openGraph: { title: `${project.title} | Monish Raj`, description: project.shortDescription, images: [project.coverImage?.src ?? '/og-image.png'] } };
}
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params; const project = getProject(slug); if (!project) notFound();
  const nextProject = publishedProjects[(publishedProjects.indexOf(project) + 1) % publishedProjects.length];
  const lists = [ ['Features and workflows', project.keyFeatures], ['Technical challenges', project.technicalChallenges], ['Decisions and trade-offs', project.decisionsAndTradeoffs], ['Implemented functionality', project.implemented], ['Verified outcomes', project.results], ['Future improvements', project.futureImprovements] ] as const;
  return <main id="main-content" className="case-study"><header className="case-hero section"><Link className="small-link" href="/#work"><ArrowLeft size={16}/> All work</Link><div className="case-meta eyebrow"><span>{project.category}</span><span>{project.status}</span></div><h1>{project.title}</h1><p className="large-copy">{project.shortDescription}</p>{project.technologies.length > 0 && <div className="skill-tags">{project.technologies.map(t => <span key={t}>{t}</span>)}</div>}<div className="case-links">{project.githubUrl && <a className="button" href={project.githubUrl} target="_blank" rel="noreferrer">Source code <ArrowUpRight size={16}/></a>}{project.liveDemoUrl && <a className="button button-primary" href={project.liveDemoUrl} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={16}/></a>}</div></header>
    {project.coverImage && <div className="case-cover section"><Image src={project.coverImage.src} alt={project.coverImage.alt} width={1440} height={900} priority/></div>}
    <article className="case-body section"><section><span className="eyebrow">OVERVIEW</span><p className="large-copy">{project.fullDescription}</p></section><div className="case-columns">{project.problem && <section><h2>Problem & motivation</h2><p>{project.problem}</p></section>}{project.solution && <section><h2>The solution</h2><p>{project.solution}</p></section>}</div>{project.architecture && <section><h2>System architecture</h2><ArchitectureDiagram architecture={project.architecture}/></section>}{lists.filter(([, values]) => values.length).map(([title, values]) => <section key={title}><h2>{title}</h2><ul>{values.map(value => <li key={value}>{value}</li>)}</ul></section>)}{project.caseStudySections.map(section => <section key={section.heading}><h2>{section.heading}</h2><p>{section.body}</p></section>)}{project.gallery.length > 0 && <section><h2>A closer look</h2><div className="case-gallery">{project.gallery.map(item => <figure key={item.src}><Image src={item.src} alt={item.alt} width={1200} height={800}/>{item.caption && <figcaption>{item.caption}</figcaption>}</figure>)}</div></section>}</article>
    <nav className="case-next section" aria-label="Project navigation"><Link className="text-link" href="/#work"><ArrowLeft size={18}/> Back to selected work</Link>{nextProject && nextProject.id !== project.id && <Link className="text-link" href={`/projects/${nextProject.slug}/`}>Next: {nextProject.title}<ArrowUpRight size={18}/></Link>}</nav>
  </main>;
}
