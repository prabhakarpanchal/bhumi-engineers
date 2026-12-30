import { motion } from 'framer-motion';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { QuoteForm } from '@/components/QuoteForm';
import { BRAND } from '@/data/siteData';
import { buildSafeWhatsAppUrl } from '@/lib/security';

export function ContactSection() {
  const quickWhatsAppHref = buildSafeWhatsAppUrl(
    BRAND.phoneDigits,
    'Hello Bhumi Engineers, I would like to inquire about CNC laser cutting / sheet metal fabrication.'
  );

  return (
    <section
      id="contact"
      className="bg-[#F4F5F7] py-20 transition-colors duration-300 sm:py-24 dark:bg-[#0E1526]"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Workshop Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ type: 'spring', stiffness: 110, damping: 22 }}
          className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0B1120] p-7 text-white shadow-xl sm:p-9 lg:col-span-5"
        >
          <div>
            <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.16em] text-[#FF8A5B]">
              VISIT OR DISPATCH CAD FILES
            </p>
            <h2
              id="contact-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white"
            >
              Get Your Job-Work Estimate
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Send DXF, DWG, or dimension specs to our Faridabad engineering desk for transparent per-minute or per-sq-ft pricing.
            </p>

            <div className="mt-8 space-y-5 text-sm">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#FF8A5B]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">Factory Address</p>
                  <p className="mt-0.5 text-slate-300">{BRAND.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#FF8A5B]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">Working Hours</p>
                  <p className="font-mono-tabular mt-0.5 text-slate-300">{BRAND.hours}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#FF8A5B]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">Direct Phone</p>
                  <a
                    href={`tel:+${BRAND.phoneDigits}`}
                    className="font-mono-tabular mt-0.5 inline-block text-slate-200 underline-offset-4 hover:text-[#FF8A5B] hover:underline"
                  >
                    {BRAND.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#FF8A5B]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">Email Desk</p>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="mt-0.5 inline-block text-slate-200 underline-offset-4 hover:text-[#FF8A5B] hover:underline"
                  >
                    {BRAND.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-800 pt-6">
            <a
              href={quickWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-slate-100"
            >
              <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              <span>Chat Directly on WhatsApp</span>
            </a>
          </div>
        </motion.div>

        {/* Right Interactive Quote Form */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ type: 'spring', stiffness: 110, damping: 22, delay: 0.06 }}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9 lg:col-span-7 dark:border-slate-800 dark:bg-[#111827]"
        >
          <h3 className="font-display text-xl font-bold text-[#0F172A] dark:text-white">
            Send Material &amp; Cutting Specifications
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            All inputs are validated and sanitized locally before preparing your quote dispatch.
          </p>
          <div className="mt-6">
            <QuoteForm />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
