import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  Sparkles,
  X,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultPlatform?: string;
}

const APPS_SCRIPT_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbwJYOgVfTujhDIWwEzgLF7ZrdAcAqM6r7QERiVImSUmFpoNm_ZhbEWOl-18Ymd9HLjL/exec';

const PLATFORM_OPTIONS = [
  { value: 'Wix / Wix Studio', label: 'Wix / Wix Studio' },
  { value: 'Squarespace', label: 'Squarespace' },
  { value: 'Shopify E-Commerce', label: 'Shopify E-Commerce' },
  { value: 'WordPress', label: 'WordPress' },
  {
    value: 'White-Label Agency Partnership',
    label: 'White-Label Agency Partnership / Rate Card',
  },
  { value: 'Website Redesign', label: 'Website Redesign / Revamp' },
  { value: 'Not Sure / Need Advice', label: 'Not Sure — Need Recommendation' },
];

const BUDGET_OPTIONS = [
  { value: 'Not specified', label: 'Select budget range...' },
  {
    value: '$300 – $600 (Starter / Landing Page)',
    label: '$300 – $600 (Starter / Landing Page)',
  },
  {
    value: '$600 – $1,200 (Full Business Site)',
    label: '$600 – $1,200 (Full Business Site)',
  },
  {
    value: '$1,200+ (Custom E-Commerce / Full Build)',
    label: '$1,200+ (Custom E-Commerce / Full Build)',
  },
];

function normalizePlatformValue(raw?: string): string {
  if (!raw) return '';
  const lower = raw.toLowerCase();
  if (lower.includes('wix')) return 'Wix / Wix Studio';
  if (lower.includes('squarespace')) return 'Squarespace';
  if (lower.includes('shopify')) return 'Shopify E-Commerce';
  if (lower.includes('wordpress')) return 'WordPress';
  if (lower.includes('agency') || lower.includes('white-label')) {
    return 'White-Label Agency Partnership';
  }
  if (lower.includes('redesign')) return 'Website Redesign';
  return '';
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  defaultPlatform,
}) => {
  const formRef = useRef<HTMLFormElement>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [platform, setPlatform] = useState(() =>
    normalizePlatformValue(defaultPlatform)
  );
  const [budget, setBudget] = useState('Not specified');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    setPlatform(normalizePlatformValue(defaultPlatform));
  }, [defaultPlatform]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (!isOpen) return null;

  const resetFormFields = () => {
    setName('');
    setEmail('');
    setPlatform(normalizePlatformValue(defaultPlatform));
    setBudget('Not specified');
    setMessage('');
    formRef.current?.reset();
  };

  const handleClose = () => {
    setStatus(null);
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus(null);

    const payload = {
      name: name.trim(),
      email: email.trim(),
      platform,
      budget,
      message: message.trim(),
    };

    if (!payload.name || !payload.email || !payload.platform || !payload.message) {
      setStatus({
        type: 'error',
        text: 'Please fill in all required fields before sending.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(APPS_SCRIPT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Could not send message. Please try again.');
      }

      const rawText = await response.text().catch(() => '');
      if (rawText) {
        try {
          const parsed = JSON.parse(rawText);
          if (parsed && (parsed.success === false || parsed.result === 'error')) {
            throw new Error(
              parsed.message || 'Could not send message. Please try again.'
            );
          }
        } catch (parseErr) {
          if (
            parseErr instanceof Error &&
            parseErr.message !== 'Unexpected token' &&
            !rawText.trim().startsWith('<') &&
            rawText.trim().startsWith('{')
          ) {
            throw parseErr;
          }
        }
      }

      setStatus({
        type: 'success',
        text: 'Thank you! Your inquiry has been sent. I will reply within 24 hours.',
      });
      resetFormFields();
    } catch (err) {
      setStatus({
        type: 'error',
        text:
          err instanceof Error && err.message !== 'Failed to fetch'
            ? err.message
            : `Network error. Please check your connection or email ${SITE_CONFIG.contactEmail} directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappDirectUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${SITE_CONFIG.designerName}! My name is ${
      name.trim() || 'a new client'
    }. I am interested in a ${platform || 'website'} project (Budget: ${budget}). ${message.trim()}`
  )}`;

  const mailtoDirectUrl = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
    'New Website Inquiry — CraftedWeb Design Studio'
  )}&body=${encodeURIComponent(
    `Name: ${name.trim()}\nEmail: ${email.trim()}\nPlatform: ${
      platform || 'Not selected'
    }\nEstimated Budget: ${budget}\n\n${message.trim()}`
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-fade-in"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#090F1F] border border-blue-500/25 rounded-2xl shadow-2xl overflow-hidden text-white"
        role="dialog"
        aria-modal="true"
        aria-label="Start Your Website Project"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-1.5 bg-gradient-to-r from-blue-600 via-blue-400 to-indigo-600" />

        {/* Branded Studio Header */}
        <div className="px-6 py-4 bg-[#0C1423] border-b border-[#202E43] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center text-white shadow-lg shadow-blue-500/25 shrink-0">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4 19V5L12 13L20 5V19"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <span className="font-heading font-extrabold text-base text-white tracking-tight block">
                {SITE_CONFIG.brandName}
              </span>
              <span className="text-[10px] tracking-[0.22em] uppercase font-bold text-blue-400 block -mt-0.5">
                {SITE_CONFIG.brandSubtext}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-[#202E43] transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div
          id="contact"
          className="p-6 sm:p-8 max-h-[85vh] overflow-y-auto"
          style={{
            background:
              'radial-gradient(circle at 50% 0%, #122147 0%, #090F1F 65%, #070B17 100%)',
          }}
        >
          {/* Section Header */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 bg-blue-600/15 border border-blue-500/35 text-blue-300 text-xs font-medium px-4 py-1.5 rounded-full mb-4">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span>Start Your Website Project</span>
            </div>

            <h2 className="font-heading text-2xl sm:text-4xl font-extrabold leading-tight tracking-tight text-white mb-3">
              Let’s Build Something That{' '}
              <span className="text-blue-500 relative inline-block">
                Converts.
                <span className="absolute left-0 -bottom-1 w-full h-1 bg-blue-600 rounded-full" />
              </span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-[15px] leading-relaxed max-w-lg mx-auto">
              Tell me about your Wix, Squarespace, Shopify, or WordPress project.
              I reply within 24 hours with a tailored plan and quote.
            </p>
          </div>

          {/* Direct Quick Contact Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 p-3 rounded-xl bg-[#0F172A]/85 border border-blue-500/20 hover:border-emerald-500/50 transition-all group"
            >
              <div className="w-9 h-9 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                <MessageCircle className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                  WhatsApp Direct
                </div>
                <div className="text-xs font-semibold text-white truncate">
                  {SITE_CONFIG.whatsappDisplay}
                </div>
              </div>
            </a>

            <a
              href={mailtoDirectUrl}
              className="flex items-center gap-3 p-3 rounded-xl bg-[#0F172A]/85 border border-blue-500/20 hover:border-blue-500/50 transition-all group"
            >
              <div className="w-9 h-9 rounded-lg bg-blue-600/20 text-blue-400 flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Mail className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-bold uppercase tracking-wider text-blue-400">
                  Email Directly
                </div>
                <div className="text-xs font-semibold text-white truncate">
                  {SITE_CONFIG.contactEmail}
                </div>
              </div>
            </a>
          </div>

          {/* Contact Card */}
          <div className="bg-slate-900/85 border border-blue-500/20 rounded-2xl p-5 sm:p-7 shadow-2xl backdrop-blur-md">
            <form
              ref={formRef}
              id="cwContactForm"
              onSubmit={handleSubmit}
              className="space-y-4"
            >

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="cw-name"
                    className="block text-[13.5px] font-semibold text-slate-300 mb-2"
                  >
                    Full Name <span className="text-blue-400">*</span>
                  </label>
                  <input
                    type="text"
                    id="cw-name"
                    name="name"
                    required
                    disabled={submitting}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Sarah Jenkins"
                    className="w-full bg-[#0B132B] border border-slate-400/25 rounded-xl px-4 py-3 text-white text-[15px] placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-3 focus:ring-blue-500/20 transition-all disabled:opacity-60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cw-email"
                    className="block text-[13.5px] font-semibold text-slate-300 mb-2"
                  >
                    Email Address <span className="text-blue-400">*</span>
                  </label>
                  <input
                    type="email"
                    id="cw-email"
                    name="email"
                    required
                    disabled={submitting}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="sarah@company.com"
                    className="w-full bg-[#0B132B] border border-slate-400/25 rounded-xl px-4 py-3 text-white text-[15px] placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-3 focus:ring-blue-500/20 transition-all disabled:opacity-60"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="cw-platform"
                    className="block text-[13.5px] font-semibold text-slate-300 mb-2"
                  >
                    Website Platform <span className="text-blue-400">*</span>
                  </label>
                  <select
                    id="cw-platform"
                    name="platform"
                    required
                    disabled={submitting}
                    value={platform}
                    onChange={(e) => setPlatform(e.target.value)}
                    className="w-full bg-[#0B132B] border border-slate-400/25 rounded-xl px-4 py-3 text-white text-[15px] focus:outline-none focus:border-blue-500 focus:ring-3 focus:ring-blue-500/20 transition-all disabled:opacity-60"
                  >
                    <option value="" disabled>
                      Select a platform...
                    </option>
                    {PLATFORM_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="cw-budget"
                    className="block text-[13.5px] font-semibold text-slate-300 mb-2"
                  >
                    Estimated Budget
                  </label>
                  <select
                    id="cw-budget"
                    name="budget"
                    disabled={submitting}
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full bg-[#0B132B] border border-slate-400/25 rounded-xl px-4 py-3 text-white text-[15px] focus:outline-none focus:border-blue-500 focus:ring-3 focus:ring-blue-500/20 transition-all disabled:opacity-60"
                  >
                    {BUDGET_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="cw-message"
                  className="block text-[13.5px] font-semibold text-slate-300 mb-2"
                >
                  Project Details <span className="text-blue-400">*</span>
                </label>
                <textarea
                  id="cw-message"
                  name="message"
                  rows={4}
                  required
                  disabled={submitting}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your goals, pages needed, or current website link..."
                  className="w-full bg-[#0B132B] border border-slate-400/25 rounded-xl px-4 py-3 text-white text-[15px] placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-3 focus:ring-blue-500/20 transition-all disabled:opacity-60"
                />
              </div>

              <button
                type="submit"
                id="cwSubmitBtn"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-base py-3.5 px-7 rounded-full shadow-lg shadow-blue-600/35 hover:-translate-y-0.5 active:translate-y-0 transition-all disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span id="cwBtnText">Sending Inquiry...</span>
                  </>
                ) : (
                  <>
                    <span id="cwBtnText">Send Project Inquiry</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              {status && (
                <div
                  id="cwStatusMsg"
                  role="alert"
                  className={`mt-4 p-4 rounded-xl text-sm font-medium leading-relaxed flex items-start gap-2.5 ${
                    status.type === 'success'
                      ? 'bg-emerald-500/15 border border-emerald-500/40 text-emerald-300'
                      : 'bg-rose-500/15 border border-rose-500/40 text-rose-300'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  )}
                  <span>{status.text}</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
