import { Hero } from '@/components/Hero';
import { Introduction, AboutSection, VentureSection, ExperimentsSection } from '@/components/EditorialSections';
import { ProjectGallery } from '@/components/ProjectGallery';
import { CapabilitiesSection } from '@/components/CapabilitiesSection';
import { ContactSection } from '@/components/ContactSection';
import { publishedProjects } from '@/data/projects';
import { Experience } from '@/components/Experience';

export default function HomePage() {
  return <><Experience/><main id="main-content" className="immersive-main"><Hero/><Introduction/><ProjectGallery projects={publishedProjects}/><CapabilitiesSection related={publishedProjects.map(({ title, slug, category }) => ({ title, slug, category }))}/><AboutSection/><VentureSection/><ExperimentsSection projects={publishedProjects}/><ContactSection/></main></>;
}
