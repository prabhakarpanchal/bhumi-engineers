import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center bg-[#F8FAFC] px-4 py-20 text-center dark:bg-[#0B1120]">
      <p className="font-mono-tabular text-sm font-semibold uppercase tracking-widest text-[#C94616] dark:text-[#FF8A5B]">
        404 — PAGE NOT FOUND
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold text-[#0F172A] sm:text-4xl dark:text-white">
        This page could not be found
      </h1>
      <p className="mt-3 max-w-md text-sm text-slate-600 dark:text-slate-300">
        Return to the Bhumi Engineers home page to explore our CNC fiber laser cutting services and capabilities.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#E0531F] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#C94616]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Home</span>
      </Link>
    </section>
  );
}
