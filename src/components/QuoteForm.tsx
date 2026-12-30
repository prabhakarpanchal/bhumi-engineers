import { useEffect, useId, useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MessageCircle, ShieldCheck } from 'lucide-react';
import { BRAND } from '@/data/siteData';
import {
  buildSafeMailtoUrl,
  buildSafeWhatsAppUrl,
  checkSubmissionCooldown,
  isSafeExternalUrl,
  quoteRequestSchema,
  recordSubmissionTimestamp,
  SERVICE_OPTIONS,
} from '@/lib/security';
import { cn } from '@/lib/utils';

interface QuoteFormProps {
  defaultService?: string;
  onSuccess?: () => void;
  compact?: boolean;
}

interface FormState {
  name: string;
  company: string;
  phone: string;
  email: string;
  service: (typeof SERVICE_OPTIONS)[number];
  materialThickness: string;
  quantity: string;
  notes: string;
  website: string;
}

const resolveServiceOption = (
  value?: string
): (typeof SERVICE_OPTIONS)[number] => {
  const match = SERVICE_OPTIONS.find((opt) => opt === value);
  return match ?? SERVICE_OPTIONS[0];
};

const inputBaseClass =
  'mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#E0531F] focus:outline-none dark:border-slate-700 dark:bg-[#0B1120] dark:text-slate-100 dark:placeholder:text-slate-500';

const labelBaseClass =
  'block text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-300';

export function QuoteForm({
  defaultService,
  onSuccess,
  compact = false,
}: QuoteFormProps) {
  const formId = useId();
  const [form, setForm] = useState<FormState>({
    name: '',
    company: '',
    phone: '',
    email: '',
    service: resolveServiceOption(defaultService),
    materialThickness: '',
    quantity: '',
    notes: '',
    website: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [formBannerError, setFormBannerError] = useState<string>('');
  const [submittedPayload, setSubmittedPayload] = useState<{
    whatsappUrl: string;
    mailtoUrl: string;
    summary: string;
  } | null>(null);

  useEffect(() => {
    if (defaultService) {
      setForm((prev) => ({
        ...prev,
        service: resolveServiceOption(defaultService),
      }));
    }
  }, [defaultService]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormBannerError('');

    const cooldown = checkSubmissionCooldown(15000);
    if (!cooldown.allowed) {
      setFormBannerError(
        `Please wait ${cooldown.remainingSeconds}s before submitting another request.`
      );
      return;
    }

    const parsed = quoteRequestSchema.safeParse(form);
    if (!parsed.success) {
      const fieldErrors: Partial<Record<keyof FormState, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FormState | undefined;
        if (key && !fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      setErrors(fieldErrors);
      setFormBannerError('Please review the highlighted fields below.');
      return;
    }

    setErrors({});
    const data = parsed.data;
    const summaryLines = [
      `Hello Bhumi Engineers, I would like a fabrication quote:`,
      `Name: ${data.name}${data.company ? ` (${data.company})` : ''}`,
      `Phone: ${data.phone}`,
      data.email ? `Email: ${data.email}` : null,
      `Service: ${data.service}`,
      `Material & Thickness: ${data.materialThickness}`,
      data.quantity ? `Quantity / Batch: ${data.quantity}` : null,
      data.notes ? `Notes: ${data.notes}` : null,
    ].filter((line): line is string => Boolean(line));

    const summaryText = summaryLines.join('\n');
    const whatsappUrl = buildSafeWhatsAppUrl(BRAND.phoneDigits, summaryText);
    const mailtoUrl = buildSafeMailtoUrl(
      BRAND.email,
      `Quote Request: ${data.service} — ${data.name}`,
      summaryText
    );

    if (!isSafeExternalUrl(whatsappUrl) || !isSafeExternalUrl(mailtoUrl)) {
      setFormBannerError('Unable to generate safe dispatch link. Please call us directly.');
      return;
    }

    recordSubmissionTimestamp();
    setSubmittedPayload({
      whatsappUrl,
      mailtoUrl,
      summary: summaryText,
    });
    onSuccess?.();
  };

  if (submittedPayload) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 text-slate-900 dark:border-emerald-800/60 dark:bg-emerald-950/35 dark:text-slate-100">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
          <div>
            <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Quote Summary Ready
            </h4>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
              Your specification has been validated and sanitized. Send it directly via WhatsApp or Email to receive our job-work estimate.
            </p>
          </div>
        </div>

        <pre className="mt-4 max-h-40 overflow-auto whitespace-pre-wrap rounded-lg border border-emerald-200/80 bg-white p-3.5 font-mono text-xs text-slate-700 dark:border-emerald-800/60 dark:bg-[#0B1120] dark:text-slate-200">
          {submittedPayload.summary}
        </pre>

        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={submittedPayload.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#080B4B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0F172A] dark:bg-[#E0531F] dark:hover:bg-[#C94616]"
          >
            <MessageCircle className="h-4 w-4 text-emerald-400 dark:text-white" aria-hidden="true" />
            <span>Send on WhatsApp</span>
          </a>
          <a
            href={submittedPayload.mailtoUrl}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-[#0B1120] dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Mail className="h-4 w-4 text-[#E0531F]" aria-hidden="true" />
            <span>Send via Email</span>
          </a>
          <button
            type="button"
            onClick={() => setSubmittedPayload(null)}
            className="min-h-[44px] cursor-pointer px-3 text-sm font-medium text-slate-600 underline-offset-4 hover:underline dark:text-slate-300"
          >
            Edit Details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${formId}-website`}>Leave this field empty</label>
        <input
          id={`${formId}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm((prev) => ({ ...prev, website: e.target.value }))}
        />
      </div>

      {formBannerError ? (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
        >
          {formBannerError}
        </div>
      ) : null}

      <div className={cn('grid grid-cols-1 gap-4', compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2')}>
        <div>
          <label htmlFor={`${formId}-name`} className={labelBaseClass}>
            Full Name <span className="text-[#C94616] dark:text-[#FF8A5B]">*</span>
          </label>
          <input
            id={`${formId}-name`}
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={80}
            value={form.name}
            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${formId}-name-err` : undefined}
            placeholder="Rajesh Sharma"
            className={inputBaseClass}
          />
          {errors.name ? (
            <p id={`${formId}-name-err`} className="mt-1 text-xs text-red-600 dark:text-red-400">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={`${formId}-company`} className={labelBaseClass}>
            Company / Workshop
          </label>
          <input
            id={`${formId}-company`}
            name="company"
            type="text"
            autoComplete="organization"
            maxLength={100}
            value={form.company}
            onChange={(e) => setForm((prev) => ({ ...prev, company: e.target.value }))}
            placeholder="Optional"
            className={inputBaseClass}
          />
        </div>

        <div>
          <label htmlFor={`${formId}-phone`} className={labelBaseClass}>
            Phone / WhatsApp <span className="text-[#C94616] dark:text-[#FF8A5B]">*</span>
          </label>
          <input
            id={`${formId}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            maxLength={20}
            value={form.phone}
            onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${formId}-phone-err` : undefined}
            placeholder="+91 98717 53201"
            className={cn(inputBaseClass, 'font-mono-tabular')}
          />
          {errors.phone ? (
            <p id={`${formId}-phone-err`} className="mt-1 text-xs text-red-600 dark:text-red-400">
              {errors.phone}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={`${formId}-email`} className={labelBaseClass}>
            Work Email
          </label>
          <input
            id={`${formId}-email`}
            name="email"
            type="email"
            autoComplete="email"
            maxLength={120}
            value={form.email}
            onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${formId}-email-err` : undefined}
            placeholder="procurement@company.in"
            className={inputBaseClass}
          />
          {errors.email ? (
            <p id={`${formId}-email-err`} className="mt-1 text-xs text-red-600 dark:text-red-400">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={`${formId}-service`} className={labelBaseClass}>
            Service Required <span className="text-[#C94616] dark:text-[#FF8A5B]">*</span>
          </label>
          <select
            id={`${formId}-service`}
            name="service"
            value={form.service}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                service: resolveServiceOption(e.target.value),
              }))
            }
            className={inputBaseClass}
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${formId}-thickness`} className={labelBaseClass}>
            Material &amp; Thickness <span className="text-[#C94616] dark:text-[#FF8A5B]">*</span>
          </label>
          <input
            id={`${formId}-thickness`}
            name="materialThickness"
            type="text"
            required
            maxLength={40}
            value={form.materialThickness}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, materialThickness: e.target.value }))
            }
            aria-invalid={Boolean(errors.materialThickness)}
            aria-describedby={errors.materialThickness ? `${formId}-thick-err` : undefined}
            placeholder="e.g. MS 8mm / SS304 2mm"
            className={inputBaseClass}
          />
          {errors.materialThickness ? (
            <p id={`${formId}-thick-err`} className="mt-1 text-xs text-red-600 dark:text-red-400">
              {errors.materialThickness}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label htmlFor={`${formId}-notes`} className={labelBaseClass}>
          Drawing Specs / Quantity / Delivery Location
        </label>
        <textarea
          id={`${formId}-notes`}
          name="notes"
          rows={compact ? 3 : 4}
          maxLength={800}
          value={form.notes}
          onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
          placeholder="Mention sheet dimensions, batch quantity, bending requirements, or CAD/DXF readiness..."
          className={inputBaseClass}
        />
      </div>

      <div className="flex flex-col justify-between gap-3 pt-1 sm:flex-row sm:items-center">
        <p className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
          <ShieldCheck className="h-4 w-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
          <span>Sanitized client-side validation — no third-party tracking.</span>
        </p>

        <button
          type="submit"
          className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-lg bg-[#E0531F] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#C94616]"
        >
          Prepare Quote Request
        </button>
      </div>
    </form>
  );
}
