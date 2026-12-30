import { PageBanner } from '@/components/layout/PageBanner';
import { ContactSection } from '@/components/sections/ContactSection';

export function ContactPage() {
  return (
    <>
      <PageBanner
        eyebrow="FARIDABAD WORKSHOP"
        title="Contact & Request Job-Work Quote"
        subtitle="Reach our New Industrial Township facility in Faridabad for CAD drawing estimates, material guidance, and Delhi NCR dispatch."
        currentPage="Contact"
      />
      <ContactSection />
    </>
  );
}
