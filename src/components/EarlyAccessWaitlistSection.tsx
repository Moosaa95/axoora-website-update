'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ArrowRight, CheckCircle2, Loader2, Sparkles } from 'lucide-react';
import { AppleAppStoreBadge, GooglePlayBadge } from './StoreBadges';
import { DEFAULT_ANDROID_STORE_URL, DEFAULT_IOS_STORE_URL, isAppleDevice } from '../lib/appStore';
import { useCms } from '../context/CmsContext';

export const EARLY_ACCESS_PRODUCTS = [
  'Business Banking',
  'Biometric POS & Agent Network',
  'Business Finance',
  'Payday Finance',
] as const;

const COUNTRY_CODES = [
  { code: '+234', label: '🇳🇬 +234', placeholder: '801 234 5678' },
  { code: '+44', label: '🇬🇧 +44', placeholder: '7700 900077' },
  { code: '+1', label: '🇺🇸 +1', placeholder: '415 555 0199' },
  { code: '+233', label: '🇬🇭 +233', placeholder: '24 123 4567' },
  { code: '+254', label: '🇰🇪 +254', placeholder: '712 345678' },
  { code: '+27', label: '🇿🇦 +27', placeholder: '82 123 4567' },
];

const NIGERIAN_PREFIXES = ['70', '80', '81', '90', '91'];

function normalizePhoneInput(countryCode: string, localRaw: string): { e164?: string; error?: string } {
  const digitsOnly = localRaw.replace(/[^\d+]/g, '');
  if (!digitsOnly) return { error: 'Phone number is required.' };

  let e164 = '';
  if (digitsOnly.startsWith('+')) {
    e164 = digitsOnly;
  } else if (countryCode === '+234') {
    const stripped = digitsOnly.startsWith('234') && digitsOnly.length === 13
      ? digitsOnly.slice(3)
      : digitsOnly.startsWith('0')
      ? digitsOnly.slice(1)
      : digitsOnly;
    e164 = `+234${stripped}`;
  } else {
    const stripped = digitsOnly.startsWith('0') ? digitsOnly.slice(1) : digitsOnly;
    e164 = `${countryCode}${stripped}`;
  }

  if (!/^\+[1-9]\d{7,14}$/.test(e164)) {
    return { error: 'Enter a valid phone number in international format.' };
  }

  if (e164.startsWith('+234')) {
    const national = e164.slice(4);
    if (national.length !== 10 || !NIGERIAN_PREFIXES.some((p) => national.startsWith(p))) {
      return { error: 'Enter a valid 10-digit Nigerian mobile number (70, 80, 81, 90, or 91).' };
    }
  }

  return { e164 };
}

function trackWaitlistEvent(eventName: string, meta?: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  try {
    window.dispatchEvent(new CustomEvent('axoora:analytics', { detail: { event: eventName, ...meta } }));
  } catch {
    // Non-blocking analytics
  }
}

interface SlideToVerifyProps {
  verified: boolean;
  onVerify: () => void;
}

const SlideToVerify: React.FC<SlideToVerifyProps> = ({ verified, onVerify }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0); // 0 to 1
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    if (verified) setProgress(1);
  }, [verified]);

  const updateProgressFromClientX = (clientX: number) => {
    const track = trackRef.current;
    if (!track || verified) return;
    const rect = track.getBoundingClientRect();
    const handleSize = 44;
    const maxTravel = Math.max(1, rect.width - handleSize - 8);
    const offset = Math.min(maxTravel, Math.max(0, clientX - rect.left - handleSize / 2 - 4));
    const ratio = offset / maxTravel;
    setProgress(ratio);
    if (ratio >= 0.88) {
      setDragging(false);
      setProgress(1);
      onVerify();
    }
  };

  useEffect(() => {
    if (!dragging) return;

    const handleMove = (e: MouseEvent | TouchEvent) => {
      const clientX = 'touches' in e ? e.touches[0]?.clientX : e.clientX;
      if (typeof clientX === 'number') {
        updateProgressFromClientX(clientX);
      }
    };

    const handleEnd = () => {
      setDragging(false);
      if (!verified) {
        setProgress(0);
      }
    };

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseup', handleEnd);
    window.addEventListener('touchmove', handleMove, { passive: true });
    window.addEventListener('touchend', handleEnd);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseup', handleEnd);
      window.removeEventListener('touchmove', handleMove);
      window.removeEventListener('touchend', handleEnd);
    };
  }, [dragging, verified]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (verified) return;
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
      e.preventDefault();
      setProgress(1);
      onVerify();
    }
  };

  return (
    <div
      ref={trackRef}
      role="slider"
      tabIndex={0}
      aria-label="Slide to verify human check"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress * 100)}
      aria-valuetext={verified ? 'Verified' : 'Slide to verify'}
      onKeyDown={handleKeyDown}
      className={`relative h-[52px] w-full rounded-xl border select-none overflow-hidden transition-colors focus:outline-none focus:ring-2 focus:ring-[#0976da] ${
        verified
          ? 'bg-[#e6f4ea] border-[#34a853]'
          : 'bg-[#f4f7fa] border-[#d3dce6]'
      }`}
    >
      {/* Fill progress */}
      <div
        className={`absolute inset-y-0 left-0 transition-all ${
          dragging ? 'duration-0' : 'duration-200'
        } ${verified ? 'bg-[#e6f4ea]' : 'bg-[#dbeafe]'}`}
        style={{ width: verified ? '100%' : `${Math.max(12, progress * 100)}%` }}
      />

      {/* Center prompt text */}
      <div className="relative z-10 h-full flex items-center justify-center pointer-events-none px-12">
        {verified ? (
          <span className="text-[13px] font-bold text-[#137333] flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" />
            Verified
          </span>
        ) : (
          <span className="text-[13px] font-semibold text-[#4c5866]">
            Slide to verify →
          </span>
        )}
      </div>

      {/* Draggable Handle (>= 44x44px tap target) */}
      {!verified && (
        <div
          onMouseDown={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onTouchStart={() => setDragging(true)}
          style={{
            left: `calc(${progress * 100}% - ${progress * 52}px + 4px)`,
          }}
          className={`absolute top-1 z-20 w-[44px] h-[44px] rounded-lg bg-white border border-[#cbd5e1] shadow-sm flex items-center justify-center text-[#043e97] cursor-grab active:cursor-grabbing ${
            dragging ? 'transition-none scale-105' : 'transition-all duration-200'
          }`}
        >
          <ArrowRight className="w-4 h-4" />
        </div>
      )}
    </div>
  );
};

export const EarlyAccessWaitlistSection: React.FC = () => {
  const { hero } = useCms();
  const appStoreUrl = hero.siteSettings?.appStoreUrl || DEFAULT_IOS_STORE_URL;
  const googlePlayUrl = hero.siteSettings?.googlePlayUrl || DEFAULT_ANDROID_STORE_URL;
  const [isApple, setIsApple] = useState(false);

  useEffect(() => {
    setIsApple(isAppleDevice());
  }, []);

  const smartStoreUrl = isApple ? appStoreUrl : googlePlayUrl;
  const smartStoreName = isApple ? 'apple' : 'google';

  const waitlistProducts: string[] =
    Array.isArray(hero.siteSettings?.waitlistProducts) && hero.siteSettings.waitlistProducts.length > 0
      ? hero.siteSettings.waitlistProducts
      : [...EARLY_ACCESS_PRODUCTS];

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneCountry, setPhoneCountry] = useState('+234');
  const [phoneLocal, setPhoneLocal] = useState('');
  const [sameAsPhone, setSameAsPhone] = useState(true);
  const [waCountry, setWaCountry] = useState('+234');
  const [waLocal, setWaLocal] = useState('');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([
    waitlistProducts[0] || 'Business Banking',
  ]);

  useEffect(() => {
    setSelectedProducts((prev) => {
      const valid = prev.filter((p) => waitlistProducts.includes(p));
      if (valid.length > 0) return valid;
      return waitlistProducts[0] ? [waitlistProducts[0]] : [];
    });
  }, [hero.siteSettings?.waitlistProducts]);
  const [slideVerified, setSlideVerified] = useState(false);
  const [slideToken, setSlideToken] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const mountedAtRef = useRef<number>(Date.now());

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{
    fullName?: string;
    phone?: string;
    whatsapp?: string;
    products?: string;
  }>({});

  // Fetch server-signed Slide-to-Verify challenge token on mount
  useEffect(() => {
    mountedAtRef.current = Date.now();
    fetch('/api/waitlist', { method: 'GET' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.token) setSlideToken(d.token);
      })
      .catch(() => {});
  }, []);

  // Smooth scroll when landing directly on axoora.ai/#waitlist
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash === '#waitlist') {
      const el = document.getElementById('waitlist');
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 150);
      }
    }
  }, []);

  const toggleProduct = (product: string) => {
    setSelectedProducts((prev) =>
      prev.includes(product) ? prev.filter((p) => p !== product) : [...prev, product]
    );
    setFieldErrors((prev) => ({ ...prev, products: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const nextErrors: typeof fieldErrors = {};
    const trimmedName = fullName.trim();
    if (trimmedName.length < 2 || trimmedName.length > 120) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    const phoneRes = normalizePhoneInput(phoneCountry, phoneLocal);
    if (phoneRes.error || !phoneRes.e164) {
      nextErrors.phone = phoneRes.error;
    }

    let whatsappE164 = phoneRes.e164 || '';
    if (!sameAsPhone) {
      const waRes = normalizePhoneInput(waCountry, waLocal);
      if (waRes.error || !waRes.e164) {
        nextErrors.whatsapp = waRes.error;
      } else {
        whatsappE164 = waRes.e164;
      }
    }

    if (selectedProducts.length === 0) {
      nextErrors.products = 'Please select at least 1 product of interest.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    if (!slideVerified) {
      setErrorMsg('Please slide the verification bar to continue.');
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    // Persist UTM query params & referring URL
    const utmParams: Record<string, string> = {};
    let sourceUrl = '';
    if (typeof window !== 'undefined') {
      sourceUrl = window.location.href;
      const params = new URLSearchParams(window.location.search);
      ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].forEach((k) => {
        const val = params.get(k);
        if (val) utmParams[k] = val;
      });
    }

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: trimmedName,
          email: email.trim().toLowerCase(),
          phone_e164: phoneRes.e164,
          whatsapp_e164: whatsappE164,
          same_as_phone: sameAsPhone,
          products_of_interest: selectedProducts,
          source_url: sourceUrl,
          privacy_notice_version: '2026-12',
          utm_params: utmParams,
          slide_verified: true,
          slide_token: slideToken,
          elapsed_ms: Date.now() - mountedAtRef.current,
          website: honeypot,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not complete registration. Please try again.');
        setSubmitting(false);
        return;
      }

      setSubmitted(true);
      trackWaitlistEvent('waitlist_submit_success', {
        products: selectedProducts,
        same_as_phone: sameAsPhone,
      });
    } catch {
      setErrorMsg('Network error. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const phonePlaceholder =
    COUNTRY_CODES.find((c) => c.code === phoneCountry)?.placeholder || '801 234 5678';
  const waPlaceholder =
    COUNTRY_CODES.find((c) => c.code === waCountry)?.placeholder || '801 234 5678';

  return (
    <section
      id="waitlist"
      aria-labelledby="waitlist-heading"
      className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-16 pt-16 pb-20 scroll-mt-24 font-['DM_Sans',sans-serif]"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="max-w-[580px] mx-auto bg-white dark:bg-slate-900 border border-[#dde3ea] dark:border-slate-800 rounded-[28px] p-6 sm:p-10 shadow-[0_24px_60px_rgba(2,15,46,0.07)]"
      >
        <AnimatePresence mode="wait">
        {/* Confirmation / Success State */}
        {submitted ? (
          <motion.div
            key="waitlist-success"
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            aria-live="polite"
            className="flex flex-col items-start gap-5 py-2"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#e6f4ea] text-[#137333] flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>

            <div>
              <h2
                id="waitlist-heading"
                className="text-[24px] sm:text-[28px] font-bold tracking-tight text-[#161c22] dark:text-white leading-tight"
              >
                Early Access to Our Next Release
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#161c22] dark:text-slate-100 font-medium">
                Registration confirmed. You will receive a priority notification via WhatsApp and SMS when AXOORA&apos;s latest release goes live.
              </p>
            </div>

            {/* Live MVP Cross-Link retained on Confirmation Screen (Auto-detected store) */}
            <div className="w-full pt-5 border-t border-[#edf1f7] dark:border-slate-800 flex flex-col gap-3.5">
              <p className="text-[13.5px] text-[#4c5866] dark:text-slate-300 leading-relaxed">
                Want to try AXOORA today? Download our live MVP directly for your device.
              </p>
              <a
                href={smartStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWaitlistEvent('waitlist_mvp_badge_click', { store: smartStoreName })}
                className="block w-full sm:max-w-[260px]"
              >
                {isApple ? (
                  <AppleAppStoreBadge isLight={false} className="w-full justify-center py-2.5" />
                ) : (
                  <GooglePlayBadge isLight={false} className="w-full justify-center py-2.5" />
                )}
              </a>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="waitlist-form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-5"
          >
            {/* Hidden Honeypot */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="waitlist-website">Website</label>
              <input
                id="waitlist-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            {/* Exact Spec Headline & Sub-headline */}
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ebf5ff] text-[#043e97] text-[11px] font-bold uppercase tracking-wider mb-3">
                <Sparkles className="w-3 h-3" />
                Priority Early Access
              </span>
              <h2
                id="waitlist-heading"
                className="text-[26px] sm:text-[32px] font-bold tracking-tight text-[#161c22] dark:text-white leading-[1.12]"
              >
                Early Access to Our Next Release
              </h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#4c5866] dark:text-slate-300">
                Register for priority notification as AXOORA&apos;s next-generation banking suite launches.
              </p>
            </div>

            {/* 1. Full Name */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="waitlist-full-name"
                className="text-[13px] font-bold text-[#161c22] dark:text-white"
              >
                Full Name <span className="text-[#0976da]">*</span>
              </label>
              <input
                id="waitlist-full-name"
                type="text"
                required
                minLength={2}
                maxLength={120}
                autoComplete="name"
                placeholder="e.g. Amina Abdullahi"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  setFieldErrors((prev) => ({ ...prev, fullName: undefined }));
                }}
                className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#f7f9fb] dark:bg-slate-800 border border-[#cbd5e1] dark:border-slate-700 focus:border-[#0976da] focus:bg-white text-[15px] text-[#161c22] dark:text-white placeholder-[#8492a6] outline-none transition"
              />
              {fieldErrors.fullName && (
                <p className="text-xs font-medium text-[#c5221f]">{fieldErrors.fullName}</p>
              )}
            </div>

            {/* Optional Email for automated confirmation template */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="waitlist-email"
                  className="text-[13px] font-bold text-[#161c22] dark:text-white"
                >
                  Email Address
                </label>
                <span className="text-[11px] text-[#6c7a89]">Optional · for email confirmation</span>
              </div>
              <input
                id="waitlist-email"
                type="email"
                autoComplete="email"
                placeholder="e.g. amina@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#f7f9fb] dark:bg-slate-800 border border-[#cbd5e1] dark:border-slate-700 focus:border-[#0976da] focus:bg-white text-[15px] text-[#161c22] dark:text-white placeholder-[#8492a6] outline-none transition"
              />
            </div>

            {/* 2. Phone Number (E.164, default +234) */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="waitlist-phone"
                  className="text-[13px] font-bold text-[#161c22] dark:text-white"
                >
                  Phone Number <span className="text-[#0976da]">*</span>
                </label>
                <span className="text-[11px] font-mono text-[#6c7a89]">E.164</span>
              </div>
              <div className="flex items-stretch gap-2">
                <select
                  aria-label="Phone country code"
                  value={phoneCountry}
                  onChange={(e) => setPhoneCountry(e.target.value)}
                  className="min-h-[46px] px-2.5 rounded-xl bg-[#f7f9fb] dark:bg-slate-800 border border-[#cbd5e1] dark:border-slate-700 focus:border-[#0976da] text-[14px] font-semibold text-[#161c22] dark:text-white outline-none cursor-pointer shrink-0"
                >
                  {COUNTRY_CODES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label}
                    </option>
                  ))}
                </select>
                <input
                  id="waitlist-phone"
                  type="tel"
                  inputMode="tel"
                  required
                  autoComplete="tel-national"
                  placeholder={phonePlaceholder}
                  value={phoneLocal}
                  onChange={(e) => {
                    setPhoneLocal(e.target.value);
                    setFieldErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  className="flex-1 min-w-0 min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#f7f9fb] dark:bg-slate-800 border border-[#cbd5e1] dark:border-slate-700 focus:border-[#0976da] focus:bg-white text-[15px] text-[#161c22] dark:text-white placeholder-[#8492a6] outline-none transition"
                />
              </div>
              {fieldErrors.phone && (
                <p className="text-xs font-medium text-[#c5221f]">{fieldErrors.phone}</p>
              )}
            </div>

            {/* 3. WhatsApp Number Toggle (ON by default) */}
            <div className="p-3.5 rounded-2xl bg-[#f7f9fb] dark:bg-slate-800/70 border border-[#dde3ea] dark:border-slate-700 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-3">
                <div className="flex flex-col">
                  <span className="text-[13.5px] font-bold text-[#161c22] dark:text-white">
                    Same as phone number
                  </span>
                  <span className="text-[11.5px] text-[#4c5866] dark:text-slate-300">
                    WhatsApp number · Toggle OFF to enter a separate number
                  </span>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={sameAsPhone}
                  aria-label="Same as phone number"
                  onClick={() => {
                    setSameAsPhone((prev) => !prev);
                    setFieldErrors((prev) => ({ ...prev, whatsapp: undefined }));
                  }}
                  className="min-w-[52px] min-h-[44px] flex items-center justify-end cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0976da] rounded-xl"
                >
                  <span
                    className={`w-12 h-7 rounded-full p-1 transition-colors flex items-center ${
                      sameAsPhone ? 'bg-[#043e97] justify-end' : 'bg-[#cbd5e1] justify-start'
                    }`}
                  >
                    <span className="w-5 h-5 rounded-full bg-white shadow-xs block" />
                  </span>
                </button>
              </div>

              <AnimatePresence initial={false}>
              {!sameAsPhone && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="overflow-hidden"
                >
                <div className="pt-2 border-t border-[#dde3ea] dark:border-slate-700 flex flex-col gap-1.5">
                  <label
                    htmlFor="waitlist-whatsapp"
                    className="text-[12.5px] font-bold text-[#161c22] dark:text-white"
                  >
                    WhatsApp Number <span className="text-[#0976da]">*</span>
                  </label>
                  <div className="flex items-stretch gap-2">
                    <select
                      aria-label="WhatsApp country code"
                      value={waCountry}
                      onChange={(e) => setWaCountry(e.target.value)}
                      className="min-h-[44px] px-2.5 rounded-xl bg-white dark:bg-slate-900 border border-[#cbd5e1] dark:border-slate-700 focus:border-[#0976da] text-[14px] font-semibold text-[#161c22] dark:text-white outline-none cursor-pointer shrink-0"
                    >
                      {COUNTRY_CODES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                    <input
                      id="waitlist-whatsapp"
                      type="tel"
                      inputMode="tel"
                      required
                      placeholder={waPlaceholder}
                      value={waLocal}
                      onChange={(e) => {
                        setWaLocal(e.target.value);
                        setFieldErrors((prev) => ({ ...prev, whatsapp: undefined }));
                      }}
                      className="flex-1 min-w-0 min-h-[44px] px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-[#cbd5e1] dark:border-slate-700 focus:border-[#0976da] text-[15px] text-[#161c22] dark:text-white placeholder-[#8492a6] outline-none transition"
                    />
                  </div>
                  {fieldErrors.whatsapp && (
                    <p className="text-xs font-medium text-[#c5221f]">{fieldErrors.whatsapp}</p>
                  )}
                </div>
                </motion.div>
              )}
              </AnimatePresence>
            </div>

            {/* 4. Products of Interest (Multi-select, min 1, exact 5 options) */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-bold text-[#161c22] dark:text-white">
                  Products of Interest <span className="text-[#0976da]">*</span>
                </span>
                <span className="text-[11.5px] text-[#6c7a89]">Select 1 or more</span>
              </div>

              <div className="flex flex-wrap gap-2" role="group" aria-label="Products of Interest">
                {waitlistProducts.map((product) => {
                  const active = selectedProducts.includes(product);
                  return (
                    <button
                      key={product}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleProduct(product)}
                      className={`min-h-[44px] px-3.5 py-2 rounded-full text-[13px] font-semibold transition-all cursor-pointer inline-flex items-center gap-1.5 border focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0976da] ${
                        active
                          ? 'bg-[#ebf5ff] border-[#043e97] text-[#043e97] font-bold shadow-2xs'
                          : 'bg-white dark:bg-slate-800 border-[#cbd5e1] dark:border-slate-700 text-[#334155] dark:text-slate-200 hover:border-[#0976da]'
                      }`}
                    >
                      {active && <Check className="w-3.5 h-3.5 stroke-[2.5] shrink-0" />}
                      <span>{product}</span>
                    </button>
                  );
                })}
              </div>
              {fieldErrors.products && (
                <p className="text-xs font-medium text-[#c5221f]">{fieldErrors.products}</p>
              )}
            </div>

            {/* Slide to Verify (Touch/Mouse/Keyboard, No SMS OTP) */}
            <div className="pt-1">
              <SlideToVerify verified={slideVerified} onVerify={() => setSlideVerified(true)} />
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="px-3.5 py-2.5 rounded-xl bg-[#fce8e6] border border-[#f5c2c7] text-[#a50e0e] text-xs font-semibold"
              >
                {errorMsg}
              </div>
            )}

            {/* Submit CTA */}
            <button
              type="submit"
              disabled={!slideVerified || submitting}
              className={`w-full min-h-[48px] px-5 py-3 rounded-xl text-[15px] font-bold transition-all flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0976da] ${
                slideVerified && !submitting
                  ? 'bg-[#043e97] hover:bg-[#0976da] text-white cursor-pointer shadow-md'
                  : 'bg-[#cbd5e1] text-[#64748b] cursor-not-allowed'
              }`}
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Joining Waitlist...</span>
                </>
              ) : (
                <span>Join the Waitlist</span>
              )}
            </button>

            {/* Footer Note */}
            <p className="text-center text-[12px] text-[#4c5866] dark:text-slate-300">
              Priority launch updates delivered via WhatsApp and SMS.
            </p>

            {/* Data Protection & NDPC Trust Strip */}
            <div className="p-3 rounded-xl bg-[#f7f9fb] dark:bg-slate-800/60 border border-[#edf1f7] dark:border-slate-700 flex items-center gap-3">
              <div className="bg-white px-2 py-1 rounded-lg border border-[#dde3ea] shrink-0">
                <img
                  src="/images/regulatory/ndpc-logo.jpg"
                  alt="Nigeria Data Protection Commission (NDPC)"
                  className="h-[19px] w-auto object-contain grayscale opacity-80"
                />
              </div>
              <p className="text-[11.5px] leading-snug text-[#4c5866] dark:text-slate-300">
                <strong className="text-[#161c22] dark:text-white">NDPC Compliant</strong> · Protected under the Nigeria Data Protection Act (NDPA). Used solely for AXOORA launch updates.{' '}
                <Link
                  href="/privacy"
                  className="text-[#0976da] font-semibold underline underline-offset-2 hover:text-[#043e97]"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>

            {/* Live MVP Cross-Link (Auto-detected store) */}
            <div className="pt-4 border-t border-[#edf1f7] dark:border-slate-800 flex flex-col items-center gap-3">
              <p className="text-center text-[12.5px] text-[#4c5866] dark:text-slate-300 leading-relaxed">
                Want to try AXOORA today? Download our live MVP directly for your device.
              </p>
              <a
                href={smartStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWaitlistEvent('waitlist_mvp_badge_click', { store: smartStoreName })}
                className="block w-full sm:max-w-[260px]"
              >
                {isApple ? (
                  <AppleAppStoreBadge isLight={false} className="w-full justify-center py-2.5" />
                ) : (
                  <GooglePlayBadge isLight={false} className="w-full justify-center py-2.5" />
                )}
              </a>
            </div>
          </motion.form>
        )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};
