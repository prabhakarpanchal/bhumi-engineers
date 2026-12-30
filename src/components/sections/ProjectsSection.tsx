import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '@/data/siteData';
import { cn } from '@/lib/utils';

type FilterOption = 'All' | ProjectItem['category'];

const FILTER_OPTIONS: FilterOption[] = [
  'All',
  'Enclosures',
  'Architectural',
  'Industrial',
  'Precision Parts',
];

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section
      id="projects"
      className="bg-[#F4F5F7] py-20 transition-colors duration-300 sm:py-24 dark:bg-[#0E1526]"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.16em] text-[#C94616] dark:text-[#FF8A5B]">
              DELHI NCR DELIVERIES
            </p>
            <h2
              id="projects-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-white"
            >
              Featured Fabrication Work
            </h2>
          </div>

          {/* Interactive Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {FILTER_OPTIONS.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    'relative min-h-[40px] cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm',
                    isSelected
                      ? 'text-white'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:bg-[#141E33] dark:text-slate-300 dark:hover:border-slate-600 dark:hover:text-white'
                  )}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-[#080B4B] dark:bg-[#E0531F]"
                    />
                  ) : null}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-[#111827] dark:hover:border-slate-700"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-slate-900">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-md bg-[#0B1120]/85 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                    {project.category}
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono-tabular font-semibold text-[#C94616] dark:text-[#FF8A5B]">
                      {project.material}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {project.location}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#0F172A] dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.summary}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
