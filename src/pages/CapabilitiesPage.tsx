import { PageBanner } from '@/components/layout/PageBanner';
import { CapabilitiesSection } from '@/components/sections/CapabilitiesSection';

export function CapabilitiesPage() {
  return (
    <>
      <PageBanner
        eyebrow="PRECISION SPECIFICATIONS"
        title="Machinery, Bed Sizes & Material Matrix"
        subtitle="High-repeatability CNC fiber laser processing up to 25mm mild steel and 3000×1500mm sheets with strict engineering tolerances."
        currentPage="Capabilities"
      />
      <CapabilitiesSection />
    </>
  );
}
