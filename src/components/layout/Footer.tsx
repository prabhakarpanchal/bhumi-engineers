import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND, NAV_ITEMS } from '@/data/siteData';
import { buildSafeWhatsAppUrl } from '@/lib/security';

export function Footer() {
  const whatsappUrl = buildSafeWhatsAppUrl(
    BRAND.phoneDigits,
    'Hello Bhumi Engineers, I would like to request a quote.'
  );

  return (
    <footer className="border-t-4 border-[#E0531F] bg-[#0B1120] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          {/* Column 1: Brand & Estd Badge */}
          <div className="md:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white p-1.5 shadow-sm">
                <img
                  src={BRAND.logoPath}
                  alt="Bhumi Engineers Logo"
                  className="h-full w-auto object-contain"
                />
              </div>
              <div>
                <p className="font-display text-lg font-bold tracking-tight text-white">
                  {BRAND.name}
                </p>
                <p className="text-xs text-slate-400">{BRAND.tagline}</p>
              </div>
            </Link>

            <div className="mt-5 inline-flex items-center rounded border border-slate-700 bg-slate-900/90 px-3 py-1.5">
              <span className="font-mono-tabular text-[11px] font-semibold tracking-wider text-slate-300">
                {BRAND.establishedBadge}
              </span>
            </div>

            <nav aria-label="Footer navigation" className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.id}
                  to={item.to}
                  className="text-slate-400 transition-colors hover:text-[#FF8A5B]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Column 2: Address & Hours */}
          <div className="space-y-4 text-sm md:col-span-4">
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8A5B]" aria-hidden="true" />
              <p className="leading-relaxed text-slate-300">{BRAND.address}</p>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-[#FF8A5B]" aria-hidden="true" />
              <p className="font-mono-tabular text-slate-300">{BRAND.hours}</p>
            </div>
          </div>

          {/* Column 3: Phone, Email & WhatsApp CTA */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center md:col-span-4 md:justify-end">
            <div className="space-y-2.5 text-sm">
              <a
                href={`tel:+${BRAND.phoneDigits}`}
                className="flex items-center gap-2 text-slate-200 transition-colors hover:text-[#FF8A5B]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#FF8A5B]" aria-hidden="true" />
                <span className="font-mono-tabular">{BRAND.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-2 text-slate-200 transition-colors hover:text-[#FF8A5B]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#FF8A5B]" aria-hidden="true" />
                <span>{BRAND.email}</span>
              </a>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-xs font-bold text-[#0F172A] shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-slate-100"
            >
              <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              <span className="text-left leading-tight">
                Get Quote on
                <br />
                WhatsApp
              </span>
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800/90 pt-6 text-center text-xs text-slate-400">
          © 2026 Bhumi Engineers. All rights reserved. | Faridabad, Haryana • Estd. 2009
        </div>
      </div>
    </footer>
  );
}
