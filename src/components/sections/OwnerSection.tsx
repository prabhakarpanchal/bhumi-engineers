import { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
} from 'framer-motion';
import { Award, Calendar, Quote, UserCheck } from 'lucide-react';
import { KineticHeadline } from '@/components/ui/KineticText';
import { BRAND, OWNER } from '@/data/siteData';

interface AnimatedStatProps {
  value: string;
}

function AnimatedStatValue({ value }: AnimatedStatProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  // Parse leading integer for smooth count-up (e.g. "2009", "15+ Years Serving Clients", "1,200+ Completed")
  const match = value.match(/^([\d,]+)(.*)$/);
  const numericTarget = match ? Number.parseInt(match[1].replace(/,/g, ''), 10) : null;
  const suffix = match ? match[2] : '';

  const [display, setDisplay] = useState<string>(value);

  useEffect(() => {
    if (!isInView || numericTarget === null || prefersReducedMotion) {
      setDisplay(value);
      return;
    }

    const startVal = numericTarget >= 2000 ? numericTarget - 25 : 0;
    const controls = animate(startVal, numericTarget, {
      duration: 1.25,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        const rounded = Math.round(latest).toLocaleString('en-IN');
        setDisplay(`${rounded}${suffix}`);
      },
    });

    return () => controls.stop();
  }, [isInView, numericTarget, prefersReducedMotion, suffix, value]);

  return (
    <span ref={ref} className="font-mono-tabular">
      {display}
    </span>
  );
}

const cardContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.12,
    },
  },
};

const tileVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 150, damping: 22 },
  },
};

export function OwnerSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="owner-heading"
      className="bg-slate-100 py-20 text-[#0F172A] transition-colors duration-300 sm:py-24 dark:bg-[#0E1526] dark:text-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: 'spring', stiffness: 105, damping: 22 }}
          className="relative grid grid-cols-1 items-center gap-10 overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 shadow-xl sm:p-10 lg:grid-cols-12 lg:p-12 dark:border-slate-800 dark:bg-[#141E33]/85 dark:shadow-2xl"
        >
          {/* Subtle Top Laser Shimmer Accent */}
          {!prefersReducedMotion ? (
            <motion.div
              aria-hidden="true"
              initial={{ x: '-40%', opacity: 0.25 }}
              animate={{ x: '140%', opacity: [0.2, 0.9, 0.2] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute left-0 top-0 h-[2px] w-1/3 bg-gradient-to-r from-transparent via-[#E0531F] to-transparent"
            />
          ) : null}

          {/* Left Identity & Animated Milestones Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ type: 'spring', stiffness: 110, damping: 22 }}
            className="lg:col-span-5"
          >
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-7 dark:border-slate-700/80 dark:bg-[#0B1120]">
              <div className="flex items-center gap-4">
                <motion.div
                  whileHover={{ scale: 1.07, rotate: -2 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 18 }}
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white p-2 shadow-sm ring-1 ring-slate-200 dark:ring-0"
                >
                  <img
                    src={BRAND.logoPath}
                    alt="Bhumi Engineers monogram"
                    className="h-full w-auto object-contain"
                  />
                </motion.div>
                <div>
                  <span className="font-mono-tabular inline-flex items-center gap-1.5 rounded-full bg-[#E0531F]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#C94616] dark:text-[#FF8A5B]">
                    <Calendar className="h-3 w-3" aria-hidden="true" />
                    {OWNER.established}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#0F172A] dark:text-white">
                    {OWNER.name}
                  </h3>
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    {OWNER.role}
                  </p>
                </div>
              </div>

              <motion.div
                variants={cardContainerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-200 pt-6 dark:border-slate-800"
              >
                {OWNER.highlights.map((item) => (
                  <motion.div
                    key={item.label}
                    variants={tileVariants}
                    whileHover={{ y: -3 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    className="rounded-lg border border-slate-200 bg-white p-3 transition-colors hover:border-[#E0531F]/45 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-[#E0531F]/55"
                  >
                    <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#0F172A] dark:text-white">
                      <AnimatedStatValue value={item.value} />
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>

          {/* Right Leadership Story with Kinetic Typography */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-[#E0531F]/35 bg-[#E0531F]/10 px-3.5 py-1.5"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E0531F] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E0531F]" />
              </span>
              <UserCheck
                className="h-3.5 w-3.5 text-[#C94616] dark:text-[#FF8A5B]"
                aria-hidden="true"
              />
              <span className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.14em] text-[#C94616] dark:text-[#FF8A5B]">
                ABOUT THE OWNER
              </span>
            </motion.div>

            <KineticHeadline
              id="owner-heading"
              as="h2"
              text={OWNER.name}
              accentWords={['Manish', 'Kumar', 'Sharma']}
              viewportTrigger
              className="mt-4 text-3xl font-bold leading-[1.1] text-[#0F172A] sm:text-4xl dark:text-white"
            />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2.5 flex flex-wrap items-center gap-2 text-sm font-semibold text-[#C94616] dark:text-[#FF8A5B]"
            >
              <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {OWNER.established} • {OWNER.experience}
              </span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-300"
            >
              {OWNER.bio}
            </motion.p>

            <motion.blockquote
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ type: 'spring', stiffness: 115, damping: 22, delay: 0.28 }}
              className="relative mt-6 flex items-start gap-3 overflow-hidden rounded-xl bg-slate-50 p-4 pl-5 text-sm italic text-slate-700 dark:bg-[#0B1120]/70 dark:text-slate-200"
            >
              <motion.span
                aria-hidden="true"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="absolute bottom-0 left-0 top-0 w-1 origin-top bg-[#E0531F]"
              />
              <Quote className="mt-0.5 h-5 w-5 shrink-0 text-[#E0531F]" aria-hidden="true" />
              <span>&ldquo;{OWNER.quote}&rdquo;</span>
            </motion.blockquote>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
