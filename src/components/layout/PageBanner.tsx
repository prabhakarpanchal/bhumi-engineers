import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface PageBannerProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  currentPage: string;
}

export function PageBanner({
  eyebrow,
  title,
  subtitle,
  currentPage,
}: PageBannerProps) {
  return (
    <section className="relative overflow-hidden border-b border-slate-800 bg-[#0B1120] py-14 text-white sm:py-16">
      <div
        aria-hidden="true"
        className="bg-engineering-grid absolute inset-0 opacity-35"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-slate-400">
          <Link to="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-semibold text-[#FF8A5B]">{currentPage}</span>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 120, damping: 22 }}
          className="max-w-2xl"
        >
          <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.16em] text-[#FF8A5B]">
            {eyebrow}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            {subtitle}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
