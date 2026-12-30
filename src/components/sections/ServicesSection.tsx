import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Maximize2,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { KineticHeadline } from '@/components/ui/KineticText';
import { SERVICES, type ServiceItem } from '@/data/siteData';
import { cn } from '@/lib/utils';

interface ServicesSectionProps {
  onSelectServiceQuote: (serviceName: ServiceItem['category']) => void;
}

const detailFadeVariants = {
  initial: { opacity: 0, y: 14 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, delay: 0.14, ease: [0.22, 1, 0.36, 1] as const },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.2, ease: [0.4, 0, 1, 1] as const },
  },
};

const specChipContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.05, delayChildren: 0.2 },
  },
};

const specChipItem = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 180, damping: 20 },
  },
};

export function ServicesSection({ onSelectServiceQuote }: ServicesSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [fullscreenIndex, setFullscreenIndex] = useState<number | null>(null);
  const [autoPlayFullscreen, setAutoPlayFullscreen] = useState(false);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    mass: 0.3,
  });

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (prefersReducedMotion || fullscreenIndex !== null) return;
    const clamped = Math.max(0, Math.min(0.9999, latest));
    const nextIdx = Math.min(
      SERVICES.length - 1,
      Math.floor(clamped * SERVICES.length)
    );
    setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  const jumpToStageIndex = useCallback(
    (index: number) => {
      setActiveIndex(index);
      const trackEl = trackRef.current;
      if (!trackEl || prefersReducedMotion) return;
      const rect = trackEl.getBoundingClientRect();
      const trackTop = window.scrollY + rect.top;
      const scrollable = Math.max(1, trackEl.offsetHeight - window.innerHeight);
      const targetProgress = (index + 0.18) / SERVICES.length;
      window.scrollTo({
        top: trackTop + scrollable * targetProgress,
        behavior: 'smooth',
      });
    },
    [prefersReducedMotion]
  );

  useEffect(() => {
    if (fullscreenIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setFullscreenIndex(null);
        setAutoPlayFullscreen(false);
      } else if (e.key === 'ArrowRight') {
        setFullscreenIndex((prev) =>
          prev === null ? 0 : (prev + 1) % SERVICES.length
        );
      } else if (e.key === 'ArrowLeft') {
        setFullscreenIndex((prev) =>
          prev === null ? 0 : (prev - 1 + SERVICES.length) % SERVICES.length
        );
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [fullscreenIndex]);

  useEffect(() => {
    if (fullscreenIndex === null || !autoPlayFullscreen) return;
    const timer = window.setInterval(() => {
      setFullscreenIndex((prev) =>
        prev === null ? 0 : (prev + 1) % SERVICES.length
      );
    }, 3600);
    return () => window.clearInterval(timer);
  }, [fullscreenIndex, autoPlayFullscreen]);

  const activeService = SERVICES[activeIndex];
  const expandedService =
    fullscreenIndex !== null ? SERVICES[fullscreenIndex] : null;

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[#F4F5F7] text-[#0F172A] transition-colors duration-300 dark:bg-[#0B1120] dark:text-slate-100"
    >
      {/* Section Header */}
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-20 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ type: 'spring', stiffness: 110, damping: 20 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.16em] text-[#C94616] dark:text-[#FF8A5B]">
            OUR CAPABILITIES
          </p>
          <h2
            id="services-heading"
            className="text-balance mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-white"
          >
            Core Services &amp; Rates
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Scroll to step through each fabrication capability full-screen, or click any card below for instant inspection.
          </p>
        </motion.div>
      </div>

      {/* Full-Screen Scroll-Driven One-by-One Stage (Open Editorial Typography, Zero Boxy Overlay) */}
      {!prefersReducedMotion ? (
        <div ref={trackRef} className="relative h-[330dvh] sm:h-[360dvh]">
          <div className="sticky top-[74px] h-[calc(100dvh-74px)] w-full overflow-hidden bg-[#0B1120]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, scale: 1.07 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <img
                  src={activeService.image}
                  alt={activeService.imageAlt}
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-[#0B1120]/94 via-[#0B1120]/62 to-[#0B1120]/25"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-transparent to-[#0B1120]/35"
                />
              </motion.div>
            </AnimatePresence>

            <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-between px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
              {/* Top Step Selector Rail */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  {SERVICES.map((svc, idx) => {
                    const isCurrent = idx === activeIndex;
                    return (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => jumpToStageIndex(idx)}
                        className={cn(
                          'relative min-h-[36px] cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors',
                          isCurrent
                            ? 'text-white'
                            : 'border border-white/20 bg-[#0B1120]/55 text-slate-300 backdrop-blur-md hover:border-white/45 hover:text-white'
                        )}
                      >
                        {isCurrent ? (
                          <motion.span
                            layoutId="service-stage-pill"
                            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                            className="absolute inset-0 rounded-full bg-[#E0531F]"
                          />
                        ) : null}
                        <span className="font-mono-tabular relative z-10">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="relative z-10 ml-1.5 hidden md:inline">
                          {svc.title.replace(' Cutting', '')}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setAutoPlayFullscreen(false);
                    setFullscreenIndex(activeIndex);
                  }}
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-[#0B1120]/65 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:border-[#FF8A5B] hover:bg-[#0B1120]"
                >
                  <Maximize2 className="h-3.5 w-3.5 text-[#FF8A5B]" aria-hidden="true" />
                  <span>Expand Full Screen</span>
                </button>
              </div>

              {/* Open Editorial Kinetic Typography */}
              <div className="my-auto max-w-2xl">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.id}
                    className="relative pl-5 sm:pl-7"
                  >
                    <motion.span
                      aria-hidden="true"
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      exit={{ scaleY: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute bottom-1 left-0 top-1 w-[3px] origin-top rounded-full bg-gradient-to-b from-[#FF8A5B] via-[#E0531F] to-transparent"
                    />

                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -8 }}
                      transition={{ duration: 0.3 }}
                      className="mb-3 flex flex-wrap items-center gap-3"
                    >
                      <span className="font-mono-tabular rounded-full border border-white/20 bg-[#0B1120]/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-200 backdrop-blur-sm">
                        Capability {String(activeIndex + 1).padStart(2, '0')} of{' '}
                        {String(SERVICES.length).padStart(2, '0')}
                      </span>
                      <span className="font-mono-tabular rounded-full border border-[#E0531F]/45 bg-[#E0531F]/20 px-3.5 py-1 text-xs font-bold text-[#FF8A5B] backdrop-blur-sm">
                        {activeService.rateLabel}
                      </span>
                    </motion.div>

                    <KineticHeadline
                      as="h3"
                      text={activeService.title}
                      accentWords={['Laser', 'CNC', 'Fabrication', 'Panels']}
                      className="text-3xl font-bold leading-[1.08] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)] sm:text-5xl"
                    />

                    <motion.p
                      variants={detailFadeVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      className="mt-4 max-w-[48ch] text-sm leading-relaxed text-slate-200 drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)] sm:text-lg"
                    >
                      {activeService.description}
                    </motion.p>

                    <motion.div
                      variants={specChipContainer}
                      initial="hidden"
                      animate="visible"
                      className="mt-5 flex flex-wrap gap-2"
                    >
                      {activeService.specs.map((spec) => (
                        <motion.span
                          key={spec}
                          variants={specChipItem}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#0B1120]/55 px-3.5 py-1.5 text-xs font-medium text-slate-100 backdrop-blur-md"
                        >
                          <CheckCircle2
                            className="h-3.5 w-3.5 text-[#FF8A5B]"
                            aria-hidden="true"
                          />
                          {spec}
                        </motion.span>
                      ))}
                    </motion.div>

                    <motion.div
                      variants={detailFadeVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      className="mt-7 flex flex-wrap items-center gap-3.5"
                    >
                      <motion.button
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => onSelectServiceQuote(activeService.category)}
                        className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-lg bg-[#E0531F] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#E0531F]/25 transition-colors hover:bg-[#C94616]"
                      >
                        <span>Request Rate &amp; Quote</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </motion.button>

                      <button
                        type="button"
                        onClick={() => {
                          setAutoPlayFullscreen(true);
                          setFullscreenIndex(activeIndex);
                        }}
                        className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-lg border border-white/30 bg-[#0B1120]/50 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-white hover:bg-[#0B1120]/80"
                      >
                        <Play className="h-4 w-4 text-[#FF8A5B]" aria-hidden="true" />
                        <span>Play Full-Screen Tour</span>
                      </button>
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Stage Progress Bar */}
              <div className="flex items-center justify-between gap-4 border-t border-white/15 pt-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono-tabular text-xs font-semibold text-slate-200">
                    SERVICE SEQUENCE
                  </span>
                  <div className="h-1.5 w-32 overflow-hidden rounded-full bg-white/15 sm:w-52">
                    <motion.div
                      style={{ scaleX: smoothProgress }}
                      className="h-full w-full origin-left rounded-full bg-[#E0531F]"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous service"
                    onClick={() =>
                      jumpToStageIndex(
                        (activeIndex - 1 + SERVICES.length) % SERVICES.length
                      )
                    }
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/20 bg-[#0B1120]/70 text-white transition-colors hover:border-white/50"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next service"
                    onClick={() =>
                      jumpToStageIndex((activeIndex + 1) % SERVICES.length)
                    }
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/20 bg-[#0B1120]/70 text-white transition-colors hover:border-white/50"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* 6-Card Interactive Overview Grid */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.14em] text-[#C94616] dark:text-[#FF8A5B]">
              ALL 6 SERVICES AT A GLANCE
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#0F172A] dark:text-white">
              Click Any Card to Expand Full Screen
            </h3>
          </div>
          <button
            type="button"
            onClick={() => {
              setAutoPlayFullscreen(true);
              setFullscreenIndex(0);
            }}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 self-start rounded-lg bg-[#080B4B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#E0531F] dark:bg-[#141E33] dark:hover:bg-[#E0531F]"
          >
            <Play className="h-4 w-4" aria-hidden="true" />
            <span>Auto-Expand One by One</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                type: 'spring',
                stiffness: 110,
                damping: 22,
                delay: index * 0.05,
              }}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-[0_4px_20px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_14px_34px_rgba(15,23,42,0.09)] dark:border-slate-800 dark:bg-[#111827] dark:hover:border-[#E0531F]/50 dark:hover:shadow-[0_14px_34px_rgba(0,0,0,0.45)]"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent"
                />
                <button
                  type="button"
                  onClick={() => {
                    setAutoPlayFullscreen(false);
                    setFullscreenIndex(index);
                  }}
                  aria-label={`Expand ${service.title} full screen`}
                  className="absolute right-3 top-3 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/25 bg-[#0B1120]/75 text-white opacity-90 backdrop-blur-sm transition-all hover:scale-105 hover:border-[#FF8A5B] hover:opacity-100"
                >
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h4 className="font-display text-lg font-bold text-[#0F172A] dark:text-white">
                    {service.title}
                  </h4>
                  <span className="font-mono-tabular shrink-0 rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-[#FF8A5B]">
                    {service.rateLabel}
                  </span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {service.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {service.specs.map((spec) => (
                    <span
                      key={spec}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => onSelectServiceQuote(service.category)}
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#C94616] transition-colors hover:text-[#080B4B] dark:text-[#FF8A5B] dark:hover:text-white"
                  >
                    <span>Request Rate &amp; Quote</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setAutoPlayFullscreen(false);
                      setFullscreenIndex(index);
                    }}
                    className="font-mono-tabular min-h-[36px] cursor-pointer text-xs font-semibold text-slate-500 transition-colors hover:text-[#0F172A] dark:text-slate-400 dark:hover:text-white"
                  >
                    Full Screen
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* True Full-Screen One-by-One Interactive Presenter (Open Typography, No Boxy Card) */}
      <AnimatePresence>
        {expandedService && fullscreenIndex !== null ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${expandedService.title} Full Screen View`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#0B1120] text-white"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={expandedService.id}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <img
                  src={expandedService.image}
                  alt={expandedService.imageAlt}
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-[#0B1120]/95 via-[#0B1120]/65 to-[#0B1120]/25"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1120]/90 via-transparent to-[#0B1120]/35"
                />
              </motion.div>
            </AnimatePresence>

            {/* Top Bar */}
            <div className="relative z-10 flex items-center justify-between gap-4 px-5 py-5 sm:px-10">
              <div className="flex items-center gap-3">
                <span className="font-mono-tabular rounded-full border border-[#E0531F]/40 bg-[#E0531F]/15 px-3 py-1 text-xs font-bold text-[#FF8A5B]">
                  {String(fullscreenIndex + 1).padStart(2, '0')} /{' '}
                  {String(SERVICES.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => setAutoPlayFullscreen((prev) => !prev)}
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-[#0B1120]/65 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md hover:border-white"
                >
                  {autoPlayFullscreen ? (
                    <>
                      <Pause className="h-3.5 w-3.5 text-[#FF8A5B]" aria-hidden="true" />
                      <span>Pause Auto-Step</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 text-[#FF8A5B]" aria-hidden="true" />
                      <span>Auto-Step All 6</span>
                    </>
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setFullscreenIndex(null);
                  setAutoPlayFullscreen(false);
                }}
                aria-label="Close full-screen service view"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#0B1120]/70 text-white backdrop-blur-md hover:border-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Open Kinetic Typography Center */}
            <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-5 sm:px-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={expandedService.id}
                  className="relative max-w-2xl pl-5 sm:pl-8"
                >
                  <motion.span
                    aria-hidden="true"
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    exit={{ scaleY: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute bottom-1 left-0 top-1 w-[3px] origin-top rounded-full bg-gradient-to-b from-[#FF8A5B] via-[#E0531F] to-transparent"
                  />

                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="font-mono-tabular mb-3 inline-block rounded-full border border-[#E0531F]/40 bg-[#E0531F]/20 px-3.5 py-1 text-xs font-bold text-[#FF8A5B] backdrop-blur-sm"
                  >
                    {expandedService.rateLabel}
                  </motion.span>

                  <KineticHeadline
                    as="h3"
                    text={expandedService.title}
                    accentWords={['Laser', 'CNC', 'Fabrication', 'Panels']}
                    className="text-3xl font-bold leading-[1.06] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)] sm:text-5xl lg:text-6xl"
                  />

                  <motion.p
                    variants={detailFadeVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="mt-4 max-w-[48ch] text-base leading-relaxed text-slate-200 drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)] sm:text-lg"
                  >
                    {expandedService.description}
                  </motion.p>

                  <motion.div
                    variants={specChipContainer}
                    initial="hidden"
                    animate="visible"
                    className="mt-6 flex flex-wrap gap-2"
                  >
                    {expandedService.specs.map((spec) => (
                      <motion.span
                        key={spec}
                        variants={specChipItem}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#0B1120]/55 px-3.5 py-1.5 text-xs font-medium text-slate-100 backdrop-blur-md"
                      >
                        <CheckCircle2
                          className="h-4 w-4 text-[#FF8A5B]"
                          aria-hidden="true"
                        />
                        {spec}
                      </motion.span>
                    ))}
                  </motion.div>

                  <motion.div
                    variants={detailFadeVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="mt-8 flex flex-wrap gap-3"
                  >
                    <motion.button
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        const chosen = expandedService.category;
                        setFullscreenIndex(null);
                        setAutoPlayFullscreen(false);
                        onSelectServiceQuote(chosen);
                      }}
                      className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-lg bg-[#E0531F] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#E0531F]/30 hover:bg-[#C94616]"
                    >
                      <span>Request Rate &amp; Quote</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </motion.button>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Stepper */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 bg-[#0B1120]/65 px-5 py-4 backdrop-blur-md sm:px-10">
              <div className="flex flex-wrap gap-2">
                {SERVICES.map((svc, idx) => (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => setFullscreenIndex(idx)}
                    className={cn(
                      'font-mono-tabular min-h-[34px] cursor-pointer rounded-md px-2.5 py-1 text-xs font-semibold transition-colors',
                      idx === fullscreenIndex
                        ? 'bg-[#E0531F] text-white'
                        : 'bg-white/10 text-slate-300 hover:bg-white/20'
                    )}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setFullscreenIndex(
                      (fullscreenIndex - 1 + SERVICES.length) % SERVICES.length
                    )
                  }
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-white/25 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setFullscreenIndex((fullscreenIndex + 1) % SERVICES.length)
                  }
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] hover:bg-slate-200"
                >
                  <span>Next Service</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
