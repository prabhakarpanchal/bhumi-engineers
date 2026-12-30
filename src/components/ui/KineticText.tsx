import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface KineticHeadlineProps {
  id?: string;
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  accentWords?: string[];
  delay?: number;
  viewportTrigger?: boolean;
}

const containerVariants = {
  hidden: {},
  visible: (delay: number) => ({
    transition: {
      staggerChildren: 0.045,
      delayChildren: delay,
    },
  }),
  exit: {
    transition: {
      staggerChildren: 0.02,
      staggerDirection: -1,
    },
  },
};

const wordVariants = {
  hidden: {
    y: '110%',
    opacity: 0,
  },
  visible: {
    y: '0%',
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
  exit: {
    y: '-65%',
    opacity: 0,
    transition: {
      duration: 0.25,
      ease: [0.4, 0, 1, 1] as const,
    },
  },
};

/**
 * Masked word-by-word kinetic headline reveal using GPU-composited transforms only.
 */
export function KineticHeadline({
  id,
  text,
  as = 'h2',
  className,
  accentWords = [],
  delay = 0.04,
  viewportTrigger = false,
}: KineticHeadlineProps) {
  const words = text.split(' ');
  const accentSet = new Set(accentWords.map((w) => w.toLowerCase()));
  const MotionTag = motion[as];

  return (
    <MotionTag
      id={id}
      variants={containerVariants}
      custom={delay}
      initial="hidden"
      {...(viewportTrigger
        ? { whileInView: 'visible', viewport: { once: true, amount: 0.4 } }
        : { animate: 'visible', exit: 'exit' })}
      className={cn('text-balance font-display tracking-tight', className)}
    >
      {words.map((word, index) => {
        const clean = word.replace(/[^a-zA-Z0-9+]/g, '').toLowerCase();
        const isAccent = accentSet.has(clean);
        return (
          <span
            key={`${word}-${index}`}
            className="mr-[0.26em] inline-block overflow-hidden align-bottom pb-[0.06em]"
          >
            <motion.span
              variants={wordVariants}
              className={cn(
                'inline-block',
                isAccent
                  ? 'bg-gradient-to-r from-[#FF8A5B] via-[#FFB38E] to-[#E0531F] bg-clip-text text-transparent'
                  : undefined
              )}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </MotionTag>
  );
}
