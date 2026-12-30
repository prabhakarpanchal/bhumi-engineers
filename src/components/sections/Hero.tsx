import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ArrowDown, ArrowRight, Award, Crosshair, Layers, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { KineticHeadline } from '@/components/ui/KineticText';
import { BRAND } from '@/data/siteData';
import { cn } from '@/lib/utils';

interface HeroProps {
  onOpenQuote: (defaultService?: string) => void;
}

const TOTAL_FRAMES = 161;
const FRAME_SRC = (index: number) =>
  `/frames/frame_${String(index).padStart(3, '0')}.jpg`;

function buildPriorityFrameOrder(total: number): number[] {
  const seen = new Set<number>([0]);
  const order: number[] = [];
  for (const stride of [8, 4, 2, 1]) {
    for (let i = 0; i < total; i += stride) {
      if (!seen.has(i)) {
        seen.add(i);
        order.push(i);
      }
    }
  }
  return order;
}

function drawCoverImage(
  canvas: HTMLCanvasElement,
  img: HTMLImageElement
): void {
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx || img.naturalWidth === 0 || img.naturalHeight === 0) return;

  const cw = canvas.width;
  const ch = canvas.height;
  const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
  const drawW = img.naturalWidth * scale;
  const drawH = img.naturalHeight * scale;
  const offsetX = (cw - drawW) * 0.5;
  const offsetY = (ch - drawH) * 0.5;

  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
}

const stageSubtitleMotion = {
  initial: { opacity: 0, y: 14 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: 0.18, ease: [0.22, 1, 0.36, 1] as const },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.22, ease: [0.4, 0, 1, 1] as const },
  },
};

const stageCtaMotion = {
  initial: { opacity: 0, y: 16 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: 0.26, ease: [0.22, 1, 0.36, 1] as const },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.2, ease: [0.4, 0, 1, 1] as const },
  },
};

export function Hero({ onOpenQuote }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>(
    Array.from({ length: TOTAL_FRAMES }, () => null)
  );
  const currentFrameRef = useRef<number>(0);

  const [firstFrameReady, setFirstFrameReady] = useState(false);
  const [loadedCount, setLoadedCount] = useState(0);
  const [displayFrame, setDisplayFrame] = useState(1);
  const [activeStage, setActiveStage] = useState<1 | 2 | 3>(1);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 135,
    damping: 26,
    mass: 0.35,
  });

  const paintNearestFrame = useCallback((targetIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, targetIndex));
    const list = framesRef.current;

    let img = list[clamped];
    if (!img) {
      for (let delta = 1; delta < TOTAL_FRAMES; delta++) {
        if (clamped - delta >= 0 && list[clamped - delta]) {
          img = list[clamped - delta];
          break;
        }
        if (clamped + delta < TOTAL_FRAMES && list[clamped + delta]) {
          img = list[clamped + delta];
          break;
        }
      }
    }

    if (img) {
      drawCoverImage(canvas, img);
    }
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const viewportEl = viewportRef.current;
    const canvas = canvasRef.current;
    if (!viewportEl || !canvas) return;

    const updateSize = () => {
      const rect = viewportEl.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextW = Math.max(1, Math.round(rect.width * dpr));
      const nextH = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
        paintNearestFrame(currentFrameRef.current);
      }
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(viewportEl);
    return () => observer.disconnect();
  }, [paintNearestFrame, prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    let cancelled = false;

    const loadFrame = (index: number): Promise<void> =>
      new Promise((resolve) => {
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          if (!cancelled) {
            framesRef.current[index] = img;
            setLoadedCount((c) => c + 1);
            if (index === 0) {
              setFirstFrameReady(true);
              paintNearestFrame(currentFrameRef.current);
            } else if (Math.abs(index - currentFrameRef.current) <= 2) {
              paintNearestFrame(currentFrameRef.current);
            }
          }
          resolve();
        };
        img.onerror = () => resolve();
        img.src = FRAME_SRC(index);
      });

    const runPreload = async () => {
      await loadFrame(0);
      const queue = buildPriorityFrameOrder(TOTAL_FRAMES);
      const concurrency = 6;
      let cursor = 0;

      const worker = async () => {
        while (!cancelled && cursor < queue.length) {
          const nextIdx = queue[cursor++];
          await loadFrame(nextIdx);
        }
      };

      await Promise.all(Array.from({ length: concurrency }, worker));
    };

    void runPreload();
    return () => {
      cancelled = true;
    };
  }, [paintNearestFrame, prefersReducedMotion]);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (prefersReducedMotion) return;
    const clamped = Math.max(0, Math.min(1, latest));
    const frameIndex = Math.round(clamped * (TOTAL_FRAMES - 1));

    if (frameIndex !== currentFrameRef.current) {
      currentFrameRef.current = frameIndex;
      setDisplayFrame(frameIndex + 1);
      requestAnimationFrame(() => paintNearestFrame(frameIndex));
    }

    const nextStage: 1 | 2 | 3 =
      clamped < 0.31 ? 1 : clamped < 0.69 ? 2 : 3;
    setActiveStage((prev) => (prev === nextStage ? prev : nextStage));
  });

  if (prefersReducedMotion) {
    return (
      <section
        className="relative overflow-hidden bg-[#0B1120] text-white"
        aria-label="Bhumi Engineers Overview"
      >
        <div className="absolute inset-0">
          <img
            src="/frames/frame_080.jpg"
            alt="CNC Fiber Laser cutting steel plate with bright sparks at Bhumi Engineers"
            className="h-full w-full object-cover opacity-80"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0B1120] via-[#0B1120]/88 to-[#0B1120]/30"
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.14em] text-[#FF8A5B]">
              {BRAND.eyebrow}
            </p>
            <h1 className="mt-4 font-display text-3xl font-bold leading-[1.1] text-white sm:text-5xl">
              {BRAND.heroHeadline}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {BRAND.heroSubheadline}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onOpenQuote()}
                className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-lg bg-[#E0531F] px-6 py-3 text-sm font-semibold text-white hover:bg-[#C94616]"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <Link
                to="/services"
                className="inline-flex min-h-[48px] items-center rounded-lg border border-slate-400/70 bg-slate-900/50 px-6 py-3 text-sm font-semibold text-white hover:border-white"
              >
                View Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const preloadPct = Math.round((loadedCount / TOTAL_FRAMES) * 100);

  return (
    <section
      ref={containerRef}
      aria-label="Bhumi Engineers Interactive Laser Sequence"
      className="relative h-[290dvh] bg-[#0B1120] text-white sm:h-[330dvh]"
    >
      <div
        ref={viewportRef}
        className="sticky top-[74px] h-[calc(100dvh-74px)] w-full overflow-hidden bg-[#0B1120]"
      >
        <img
          src="/frames/frame_000.jpg"
          alt="Bhumi Engineers CNC Fiber Laser Cutting Machine"
          className={cn(
            'absolute inset-0 h-full w-full object-cover transition-opacity duration-300',
            firstFrameReady ? 'opacity-0' : 'opacity-100'
          )}
        />

        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full"
        />

        {/* Smooth Atmospheric Gradient Scrims — Zero Boxy Card Borders */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1120]/92 via-[#0B1120]/58 to-transparent md:via-[#0B1120]/38"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1120]/90 via-transparent to-[#0B1120]/35"
        />

        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-between px-4 py-7 sm:px-6 sm:py-11 lg:px-8">
          {/* Top Bar: Location Tag + Skip Intro */}
          <div className="flex items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E0531F]/40 bg-[#0B1120]/65 px-3.5 py-1.5 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E0531F] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E0531F]" />
              </span>
              <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF8A5B] sm:text-xs">
                {BRAND.eyebrow}
              </span>
            </div>

            <a
              href="#home-trust"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-white/20 bg-[#0B1120]/60 px-3.5 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-md transition-colors hover:border-white/55 hover:text-white"
            >
              <span>Skip Intro</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Open Editorial Typography with Kinetic Word Reveal & Laser Accent Rail */}
          <div className="my-auto max-w-2xl">
            <AnimatePresence mode="wait">
              {activeStage === 1 ? (
                <motion.div key="hero-stage-1" className="relative pl-5 sm:pl-7">
                  <motion.span
                    aria-hidden="true"
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    exit={{ scaleY: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute bottom-1 left-0 top-1 w-[3px] origin-top rounded-full bg-gradient-to-b from-[#FF8A5B] via-[#E0531F] to-transparent"
                  />

                  <KineticHeadline
                    as="h1"
                    text="Precision Fiber Laser Cutting & Sheet Metal Fabrication"
                    accentWords={['Fiber', 'Laser', 'Fabrication']}
                    className="text-3xl font-bold leading-[1.08] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)] sm:text-5xl lg:text-[3.4rem]"
                  />

                  <motion.p
                    variants={stageSubtitleMotion}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="mt-4 max-w-[52ch] text-sm leading-relaxed text-slate-200 drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)] sm:text-lg"
                  >
                    {BRAND.heroSubheadline}
                  </motion.p>

                  <motion.div
                    variants={stageCtaMotion}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="mt-7 flex flex-wrap items-center gap-3.5"
                  >
                    <motion.button
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => onOpenQuote()}
                      className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-lg bg-[#E0531F] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#E0531F]/30 transition-colors hover:bg-[#C94616]"
                    >
                      <span>Request a Quote</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </motion.button>

                    <Link
                      to="/services"
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-white/35 bg-[#0B1120]/50 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-white hover:bg-[#0B1120]/80"
                    >
                      <span>View Services</span>
                    </Link>
                  </motion.div>

                  <motion.div
                    variants={stageCtaMotion}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="mt-7 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-white/15 pt-5 text-xs text-slate-200"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Crosshair className="h-4 w-4 text-[#FF8A5B]" aria-hidden="true" />
                      <span className="font-mono-tabular">±0.05 mm Accuracy</span>
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Layers className="h-4 w-4 text-[#FF8A5B]" aria-hidden="true" />
                      <span className="font-mono-tabular">Up to 25 mm Steel</span>
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Award className="h-4 w-4 text-[#FF8A5B]" aria-hidden="true" />
                      <span className="font-mono-tabular">15+ Yrs Experience</span>
                    </span>
                  </motion.div>
                </motion.div>
              ) : null}

              {activeStage === 2 ? (
                <motion.div key="hero-stage-2" className="relative pl-5 sm:pl-7">
                  <motion.span
                    aria-hidden="true"
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    exit={{ scaleY: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute bottom-1 left-0 top-1 w-[3px] origin-top rounded-full bg-gradient-to-b from-[#FF8A5B] via-[#E0531F] to-transparent"
                  />

                  <motion.div
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ duration: 0.35 }}
                    className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#FF8A5B]/35 bg-[#E0531F]/15 px-3 py-1 backdrop-blur-sm"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[#FF8A5B]" aria-hidden="true" />
                    <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF8A5B]">
                      Fiber Laser In Action
                    </span>
                  </motion.div>

                  <KineticHeadline
                    as="h2"
                    text="Burr-Free CNC Profile Cutting"
                    accentWords={['Burr-Free', 'CNC']}
                    className="text-3xl font-bold leading-[1.08] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)] sm:text-5xl"
                  />

                  <motion.p
                    variants={stageSubtitleMotion}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="mt-4 max-w-[48ch] text-sm leading-relaxed text-slate-200 drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)] sm:text-lg"
                  >
                    High-speed fiber optics slicing Mild Steel up to 25 mm, Stainless Steel, Aluminum, Brass &amp; Copper with repeatable ±0.05 mm precision.
                  </motion.p>

                  <motion.div
                    variants={stageCtaMotion}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="mt-6 flex flex-wrap gap-2"
                  >
                    {['MS up to 25 mm', 'Nitrogen SS Cut', '3000×1500 mm Bed'].map((chip) => (
                      <span
                        key={chip}
                        className="font-mono-tabular rounded-full border border-white/20 bg-[#0B1120]/55 px-3.5 py-1.5 text-xs font-medium text-slate-100 backdrop-blur-md"
                      >
                        {chip}
                      </span>
                    ))}
                  </motion.div>
                </motion.div>
              ) : null}

              {activeStage === 3 ? (
                <motion.div key="hero-stage-3" className="relative pl-5 sm:pl-7">
                  <motion.span
                    aria-hidden="true"
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    exit={{ scaleY: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute bottom-1 left-0 top-1 w-[3px] origin-top rounded-full bg-gradient-to-b from-[#FF8A5B] via-[#E0531F] to-transparent"
                  />

                  <motion.div
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ duration: 0.35 }}
                    className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#FF8A5B]/35 bg-[#E0531F]/15 px-3 py-1 backdrop-blur-sm"
                  >
                    <Award className="h-3.5 w-3.5 text-[#FF8A5B]" aria-hidden="true" />
                    <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF8A5B]">
                      Estd. 2009 • Finished Precision
                    </span>
                  </motion.div>

                  <KineticHeadline
                    as="h2"
                    text="15+ Years of Serving People Across Delhi NCR"
                    accentWords={['15+', 'Years', 'Delhi', 'NCR']}
                    className="text-3xl font-bold leading-[1.08] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)] sm:text-5xl"
                  />

                  <motion.p
                    variants={stageSubtitleMotion}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="mt-4 max-w-[48ch] text-sm leading-relaxed text-slate-200 drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)] sm:text-lg"
                  >
                    Led by Mr. Manish Kumar Sharma in Faridabad — delivering clean, assembly-ready fabricated parts on schedule.
                  </motion.p>

                  <motion.div
                    variants={stageCtaMotion}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="mt-7 flex flex-wrap items-center gap-3.5"
                  >
                    <motion.button
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => onOpenQuote()}
                      className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-lg bg-[#E0531F] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#E0531F]/30 transition-colors hover:bg-[#C94616]"
                    >
                      <span>Get Your Quote</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </motion.button>

                    <Link
                      to="/projects"
                      className="inline-flex min-h-[48px] items-center rounded-lg border border-white/35 bg-[#0B1120]/50 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-white hover:bg-[#0B1120]/80"
                    >
                      Explore Projects
                    </Link>
                  </motion.div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          {/* Bottom Scroll & Sequence HUD */}
          <div className="flex items-end justify-between gap-4 border-t border-white/15 pt-4">
            <div className="flex items-center gap-3">
              <span className="font-mono-tabular text-xs font-semibold tracking-wider text-slate-200">
                SCROLL TO ANIMATE
              </span>
              <div className="h-1.5 w-28 overflow-hidden rounded-full bg-white/15 sm:w-44">
                <motion.div
                  style={{ scaleX: smoothProgress }}
                  className="h-full w-full origin-left rounded-full bg-[#E0531F]"
                />
              </div>
            </div>

            <div className="font-mono-tabular flex items-center gap-3 text-[11px] text-slate-300">
              {preloadPct < 100 ? (
                <span className="hidden sm:inline">BUFFER {preloadPct}%</span>
              ) : null}
              <span className="rounded bg-[#0B1120]/75 px-2.5 py-1 font-semibold text-white backdrop-blur-sm">
                FRAME {String(displayFrame).padStart(3, '0')} / {TOTAL_FRAMES}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
