import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AboutSection } from '@/components/sections/AboutSection';
import { Hero } from '@/components/sections/Hero';
import { OwnerSection } from '@/components/sections/OwnerSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { TrustStrip } from '@/components/sections/TrustStrip';

interface HomePageProps {
  onOpenQuote: (defaultService?: string) => void;
}

export function HomePage({ onOpenQuote }: HomePageProps) {
  return (
    <>
      <Hero onOpenQuote={onOpenQuote} />
      <div id="home-trust">
        <TrustStrip />
      </div>
      <ServicesSection onSelectServiceQuote={onOpenQuote} />
      <AboutSection />
      <OwnerSection />

      {/* Bottom Multi-Page Callout Strip */}
      <section className="bg-white py-16 transition-colors duration-300 dark:bg-[#0B1120]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-slate-50 px-6 py-10 sm:px-10 lg:flex-row lg:items-center dark:border-slate-800 dark:bg-[#111827]">
          <div>
            <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.16em] text-[#C94616] dark:text-[#FF8A5B]">
              READY TO FABRICATE?
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl dark:text-white">
              Explore Our Projects, Machinery Specs, or Request a Quote
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/projects"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-[#0B1120] dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <span>View Projects</span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#E0531F] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#C94616]"
            >
              <span>Contact &amp; Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
