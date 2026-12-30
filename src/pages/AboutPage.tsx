import { PageBanner } from '@/components/layout/PageBanner';
import { AboutSection } from '@/components/sections/AboutSection';
import { OwnerSection } from '@/components/sections/OwnerSection';
import { TrustStrip } from '@/components/sections/TrustStrip';

export function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="ESTD. 2009 • 15+ YEARS OF SERVING PEOPLE"
        title="About Bhumi Engineers & Leadership"
        subtitle="Founded in 2009 in Faridabad, Haryana by Mr. Manish Kumar Sharma, serving industrial and architectural clients across Delhi NCR for over 15 years."
        currentPage="About"
      />
      <AboutSection />
      <OwnerSection />
      <TrustStrip />
    </>
  );
}
