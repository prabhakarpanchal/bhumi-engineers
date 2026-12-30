import { PageBanner } from '@/components/layout/PageBanner';
import { ProjectsSection } from '@/components/sections/ProjectsSection';

export function ProjectsPage() {
  return (
    <>
      <PageBanner
        eyebrow="1,200+ COMPLETED DELIVERIES"
        title="Industrial & Architectural Projects"
        subtitle="Custom enclosures, structural chassis plates, non-ferrous busbars, and decorative jali screens delivered across Delhi NCR."
        currentPage="Projects"
      />
      <ProjectsSection />
    </>
  );
}
