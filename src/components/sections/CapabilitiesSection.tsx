import { motion } from 'framer-motion';
import { Cpu, Gauge, Maximize2, Timer } from 'lucide-react';
import { CAPABILITIES, MATERIAL_MATRIX } from '@/data/siteData';

const CAPABILITY_ICONS = [Maximize2, Cpu, Gauge, Timer];

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="bg-white py-20 transition-colors duration-300 sm:py-24 dark:bg-[#0B1120]"
      aria-labelledby="capabilities-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: 'spring', stiffness: 110, damping: 20 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.16em] text-[#C94616] dark:text-[#FF8A5B]">
              MACHINERY &amp; TOLERANCES
            </p>
            <h2
              id="capabilities-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-white"
            >
              Engineered for Repeatable CNC Precision
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            From prototype DXF batches to high-volume OEM sheet metal production, every cut and bend is verified for dimensional accuracy.
          </p>
        </motion.div>

        {/* 4 Spec Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.map((item, idx) => {
            const Icon = CAPABILITY_ICONS[idx % CAPABILITY_ICONS.length];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  type: 'spring',
                  stiffness: 115,
                  damping: 22,
                  delay: idx * 0.05,
                }}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 transition-colors hover:border-[#E0531F]/40 hover:bg-white dark:border-slate-800 dark:bg-[#111827] dark:hover:border-[#E0531F]/50 dark:hover:bg-[#141E33]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#080B4B] text-white dark:bg-[#E0531F]/20 dark:text-[#FF8A5B]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {item.title}
                </p>
                <p className="font-mono-tabular mt-1 text-2xl font-bold text-[#0F172A] dark:text-white">
                  {item.value}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.detail}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Material Processing Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ type: 'spring', stiffness: 105, damping: 22 }}
          className="mt-10 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#111827]"
        >
          <div className="border-b border-slate-200 bg-[#0B1120] px-6 py-4 text-white dark:border-slate-800 dark:bg-[#141E33]">
            <h3 className="font-display text-base font-semibold">
              Supported Metals &amp; Cutting Parameters
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:border-slate-800 dark:bg-[#0E1526] dark:text-slate-300">
                  <th className="px-6 py-3.5">Material Grade</th>
                  <th className="px-6 py-3.5">Thickness Range</th>
                  <th className="px-6 py-3.5">Assist Gas</th>
                  <th className="px-6 py-3.5">Edge Quality</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {MATERIAL_MATRIX.map((row) => (
                  <tr
                    key={row.material}
                    className="transition-colors hover:bg-slate-50/90 dark:hover:bg-slate-800/40"
                  >
                    <td className="px-6 py-4 font-semibold text-[#0F172A] dark:text-white">
                      {row.material}
                    </td>
                    <td className="font-mono-tabular px-6 py-4 font-medium text-[#C94616] dark:text-[#FF8A5B]">
                      {row.range}
                    </td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-300">
                      {row.assistGas}
                    </td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-300">
                      {row.finish}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
