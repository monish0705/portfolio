import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, MoveUpRight } from 'lucide-react';
import type { Project } from '@/data/schema';
import { RetrievalVisual, CampaignVisual, StreamingVisual } from './ArchitectureDiagram';

function ProjectArt({ project }: { project: Project }) {
  if (project.coverImage) return <Image src={project.coverImage.src} alt={project.coverImage.alt} width={1000} height={650}/>;
  const kind = project.architecture?.kind;
  if (kind === 'retrieval') return <RetrievalVisual/>;
  if (kind === 'campaign') return <CampaignVisual/>;
  if (kind === 'streaming') return <StreamingVisual/>;
  return <div className="project-symbol" aria-hidden="true"><span/><span/><span/><span/></div>;
}

export function ProjectGallery({ projects }: { projects: Project[] }) {
  const work = projects.filter(p => p.category !== 'Experiments');
  const ordered = [...work.filter(p => p.featured), ...work.filter(p => !p.featured)];
  return <section id="work" className="section work-section" aria-labelledby="work-title">
    <div className="section-heading"><span className="eyebrow">01 / SELECTED WORK</span><span className="eyebrow">IDEAS, MADE TANGIBLE</span></div>
    <div className="section-title-row"><h2 id="work-title">Complex problems.<br/><em>Useful outcomes.</em></h2><p>Exploring the space between intelligent systems and the people who use them.</p></div>
    {ordered.length ? <div className="project-grid">{ordered.map((project, i) => <Link href={`/projects/${project.slug}/`} key={project.id} className={`project-tile project-${project.architecture?.kind ?? 'workflow'}`}><div className="project-art"><ProjectArt project={project}/><span className="project-badge eyebrow">{project.status}</span><span className="project-open"><ArrowUpRight/></span></div><div className="project-info"><span className="eyebrow">{String(i + 1).padStart(2, '0')} / {project.category}</span><h3>{project.title}</h3><p>{project.shortDescription}</p><span className="small-link">Read case study <ArrowUpRight size={15}/></span></div></Link>)}</div> : <div className="work-directions">
      <a href="#tearlake" className="direction-feature"><div className="direction-top"><span className="eyebrow">THE AUTOMATION VENTURE</span><MoveUpRight size={24}/></div><div className="flow-art" aria-hidden="true"><span className="flow-origin">intent</span><i/><span className="flow-center">T<span>↗</span></span><i/><span className="flow-destination">action</span></div><div className="direction-copy"><p className="eyebrow">TEARLAKE AUTO</p><h3>Less friction.<br/>More room for people.</h3><p>Exploring practical business automation, starting with clinic appointment workflows.</p><span className="small-link">Explore the initiative <ArrowUpRight size={15}/></span></div></a>
      <div className="direction-secondary"><RetrievalVisual/><div className="direction-copy"><p className="eyebrow">TECHNICAL INTEREST / GENERATIVE AI</p><h3>Make information<br/>more useful.</h3><p>Retrieval, context, and thoughtful interfaces. Exploring how software can connect people to the knowledge they need.</p><a className="small-link" href="#capabilities">Explore my capabilities <ArrowUpRight size={15}/></a></div></div>
    </div>}
  </section>;
}

