import { z } from 'zod';

const CONTROL_CHARS_REGEX = /[\u0000-\u001F\u007F]/g;
const HTML_ANGLE_BRACKETS_REGEX = /[<>]/g;
const MULTI_SPACE_REGEX = /\s{2,}/g;
const SAFE_PHONE_DIGITS_REGEX = /^\d{10,15}$/;
const LAST_SUBMIT_KEY = 'bhumi_quote_last_submit_ts';

/**
 * Strips control characters, HTML delimiters, and collapses repeated whitespace
 * so user-entered strings remain plain text across all client sinks.
 */
export function sanitizeText(value: string, maxLength = 500): string {
  return value
    .replace(CONTROL_CHARS_REGEX, ' ')
    .replace(HTML_ANGLE_BRACKETS_REGEX, '')
    .replace(MULTI_SPACE_REGEX, ' ')
    .trim()
    .slice(0, maxLength);
}

/**
 * Validates external URLs against an explicit allowlist of safe protocols.
 */
export function isSafeExternalUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return (
      parsed.protocol === 'https:' ||
      parsed.protocol === 'mailto:' ||
      parsed.protocol === 'tel:'
    );
  } catch {
    return false;
  }
}

/**
 * Builds a strictly encoded WhatsApp URL with sanitized prefilled message.
 */
export function buildSafeWhatsAppUrl(phoneDigits: string, message: string): string {
  const digits = phoneDigits.replace(/\D/g, '');
  if (!SAFE_PHONE_DIGITS_REGEX.test(digits)) {
    throw new Error('Invalid destination phone number');
  }
  const cleanMessage = sanitizeText(message, 800);
  return `https://wa.me/${digits}?text=${encodeURIComponent(cleanMessage)}`;
}

/**
 * Builds a strictly encoded mailto URL with sanitized subject and body.
 */
export function buildSafeMailtoUrl(email: string, subject: string, body: string): string {
  const safeEmail = sanitizeText(email, 120);
  const safeSubject = sanitizeText(subject, 140);
  const safeBody = sanitizeText(body, 900);
  return `mailto:${safeEmail}?subject=${encodeURIComponent(safeSubject)}&body=${encodeURIComponent(safeBody)}`;
}

export const SERVICE_OPTIONS = [
  'MS Laser Cutting',
  'Aluminum Laser Cutting',
  'Brass & Copper Cutting',
  'CNC Fiber Laser Cutting',
  'Sheet Metal Fabrication',
  'Designer Wall Panels',
] as const;

export const quoteRequestSchema = z.object({
  name: z
    .string()
    .transform((v) => sanitizeText(v, 80))
    .refine((v) => v.length >= 2, 'Please enter your full name (min 2 characters).'),
  company: z
    .string()
    .transform((v) => sanitizeText(v, 100))
    .optional()
    .default(''),
  phone: z
    .string()
    .transform((v) => sanitizeText(v, 20))
    .refine(
      (v) => /^[+\d][\d\s()-]{8,18}$/.test(v) && v.replace(/\D/g, '').length >= 10,
      'Enter a valid 10+ digit phone or WhatsApp number.'
    ),
  email: z
    .string()
    .optional()
    .default('')
    .transform((v) => sanitizeText(v, 120))
    .refine(
      (v) => v === '' || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),
      'Enter a valid email address or leave blank.'
    ),
  service: z.enum(SERVICE_OPTIONS),
  materialThickness: z
    .string()
    .transform((v) => sanitizeText(v, 40))
    .refine((v) => v.length >= 1, 'Specify material grade or thickness (e.g. MS 6mm).'),
  quantity: z
    .string()
    .transform((v) => sanitizeText(v, 40))
    .optional()
    .default(''),
  notes: z
    .string()
    .transform((v) => sanitizeText(v, 800))
    .optional()
    .default(''),
  // Anti-bot honeypot field — legitimate users never fill this hidden input
  website: z.string().max(0, 'Automated submission rejected.'),
});

export type QuoteRequestInput = z.infer<typeof quoteRequestSchema>;

let memoryLastSubmitTs = 0;

/**
 * Enforces a client-side submission cooldown to prevent accidental double-submits
 * or rapid automated form spam.
 */
export function checkSubmissionCooldown(cooldownMs = 15000): {
  allowed: boolean;
  remainingSeconds: number;
} {
  const now = Date.now();
  let lastTs = memoryLastSubmitTs;
  try {
    const stored = window.sessionStorage.getItem(LAST_SUBMIT_KEY);
    if (stored) {
      const parsed = Number.parseInt(stored, 10);
      if (Number.isFinite(parsed) && parsed > lastTs) {
        lastTs = parsed;
      }
    }
  } catch {
    // sessionStorage unavailable in restricted contexts; fall back to memory timestamp
  }

  const elapsed = now - lastTs;
  if (lastTs > 0 && elapsed < cooldownMs) {
    return {
      allowed: false,
      remainingSeconds: Math.ceil((cooldownMs - elapsed) / 1000),
    };
  }
  return { allowed: true, remainingSeconds: 0 };
}

export function recordSubmissionTimestamp(): void {
  const now = Date.now();
  memoryLastSubmitTs = now;
  try {
    window.sessionStorage.setItem(LAST_SUBMIT_KEY, String(now));
  } catch {
    // Ignore storage errors safely
  }
}
