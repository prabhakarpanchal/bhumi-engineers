import { motion } from 'framer-motion';
import { Award, CheckCircle2, Star, Truck } from 'lucide-react';
import { TRUST_METRICS } from '@/data/siteData';

const ICONS = [Award, CheckCircle2, Star, Truck];

export function TrustStrip() {
  return (
    <section
      aria-label="Company Trust Metrics"
      className="border-y border-slate-800 bg-[#141E33] text-white"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-slate-700/70 px-4 sm:grid-cols-2 sm:divide-x sm:divide-y-0 sm:px-6 lg:grid-cols-4 lg:px-8">
        {TRUST_METRICS.map((metric, idx) => {
          const Icon = ICONS[idx % ICONS.length];
          return (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                type: 'spring',
                stiffness: 120,
                damping: 20,
                delay: idx * 0.06,
              }}
              className="flex items-center justify-center gap-3 px-4 py-6 text-center sm:py-7"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#E0531F]/15 text-[#FF8A5B]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="text-left">
                <p className="font-mono-tabular text-sm font-bold tracking-wide text-white">
                  {metric.label}
                </p>
                <p className="text-xs text-slate-300">{metric.sublabel}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
