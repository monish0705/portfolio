import { Hero } from '@/components/Hero';
import { ProjectGallery } from '@/components/ProjectGallery';
import { ExperienceSection } from '@/components/ExperienceSection';
import { CapabilitiesSection } from '@/components/CapabilitiesSection';
import { BackendLabSection } from '@/components/BackendLabSection';
import { ContactSection } from '@/components/ContactSection';
import { publishedProjects } from '@/data/projects';
import { githubFallbackSnapshot } from '@/data/github-fallback';

export default function HomePage() {
  return (
    <main id="main-content">
      <Hero />
      <ProjectGallery
        initialProjects={publishedProjects}
        initialGithub={githubFallbackSnapshot}
      />
      <ExperienceSection />
      <CapabilitiesSection
        related={publishedProjects.map(({ title, slug, category }) => ({
          title,
          slug,
          category,
        }))}
      />
      <BackendLabSection />
      <ContactSection />
    </main>
  );
}
