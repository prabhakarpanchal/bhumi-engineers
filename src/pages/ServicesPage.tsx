import { PageBanner } from '@/components/layout/PageBanner';
import { ServicesSection } from '@/components/sections/ServicesSection';
interface ServicesPageProps {
  onOpenQuote: (defaultService?: string) => void;
}

export function ServicesPage({ onOpenQuote }: ServicesPageProps) {
  return (
    <>
      <PageBanner
        eyebrow="ESTD. 2009 • CORE OFFERINGS"
        title="Laser Cutting & Sheet Metal Services"
        subtitle="Transparent per-minute and per-square-foot pricing across mild steel, stainless steel, aluminum, brass, copper, and architectural jali fabrication."
        currentPage="Services"
      />
      <ServicesSection onSelectServiceQuote={onOpenQuote} />
    </>
  );
}
