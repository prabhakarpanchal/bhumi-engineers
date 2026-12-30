import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { ABOUT_PILLARS, BRAND } from '@/data/siteData';

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-white py-20 transition-colors duration-300 sm:py-24 dark:bg-[#0B1120]"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Workshop Image */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: 'spring', stiffness: 100, damping: 22 }}
          className="relative lg:col-span-6"
        >
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-[0_16px_40px_rgba(15,23,42,0.08)] dark:border-slate-800 dark:bg-slate-900">
            <img
              src="/images/about-workshop.jpg"
              alt="Bhumi Engineers Faridabad sheet metal workshop with precision laser-cut steel stacks"
              loading="lazy"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>

          <div className="mt-4 inline-flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 shadow-sm sm:absolute sm:-bottom-5 sm:left-6 sm:mt-0 dark:border-slate-700 dark:bg-[#141E33]">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-white p-0.5">
              <img
                src={BRAND.logoPath}
                alt=""
                aria-hidden="true"
                className="h-full w-auto object-contain"
              />
            </div>
            <div>
              <p className="font-mono-tabular text-xs font-bold text-[#080B4B] dark:text-[#FF8A5B]">
                ESTD. 2009 • FARIDABAD
              </p>
              <p className="text-[11px] text-slate-600 dark:text-slate-300">
                15+ Years of Experience in Serving People
              </p>
            </div>
          </div>
        </motion.div>

        {/* Copy & 4 Pillars */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: 'spring', stiffness: 100, damping: 22 }}
          className="lg:col-span-6"
        >
          <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.16em] text-[#C94616] dark:text-[#FF8A5B]">
            ABOUT BHUMI ENGINEERS
          </p>
          <h2
            id="about-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-white"
          >
            Built for Industrial Precision
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {BRAND.leadershipNote}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {ABOUT_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  type: 'spring',
                  stiffness: 120,
                  damping: 22,
                  delay: idx * 0.06,
                }}
                className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#111827]"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#E0531F]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-bold text-[#0F172A] dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {pillar.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
