'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Loader2, Mail, ArrowRight } from 'lucide-react';

interface NewsletterSignupBarProps {
  source?: string;
  variant?: 'dark' | 'light';
}

export const NewsletterSignupBar: React.FC<NewsletterSignupBarProps> = ({
  source = 'website_footer',
  variant = 'dark',
}) => {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed, source }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Could not subscribe right now.');
        return;
      }
      setSubscribed(true);
      setEmail('');
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const isDark = variant === 'dark';

  return (
    <div
      className={`w-full rounded-2xl p-5 sm:p-6 border flex flex-col lg:flex-row lg:items-center justify-between gap-5 ${
        isDark
          ? 'bg-white/[0.04] border-white/15 text-white'
          : 'bg-white border-[#dde3ea] text-[#161c22] shadow-xs'
      }`}
    >
      <div className="max-w-lg">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#53a8f5]">
          <Mail className="w-3.5 h-3.5" />
          <span>Axoora Newsletter</span>
        </div>
        <h3
          className={`text-lg sm:text-xl font-bold mt-1 ${
            isDark ? 'text-white' : 'text-[#161c22]'
          }`}
        >
          Product releases, Sharia-compliant finance insights &amp; updates.
        </h3>
        <p className={`text-xs sm:text-[13px] mt-1 ${isDark ? 'text-slate-300' : 'text-[#4c5866]'}`}>
          No spam. Protected under the NDPA.{' '}
          <Link
            href="/privacy"
            className="underline underline-offset-2 hover:text-[#53a8f5]"
          >
            Privacy Policy
          </Link>
          .
        </p>
      </div>

      {subscribed ? (
        <div
          aria-live="polite"
          className={`px-4 py-3 rounded-xl flex items-center gap-2.5 text-sm font-semibold ${
            isDark
              ? 'bg-emerald-500/15 border border-emerald-400/30 text-emerald-200'
              : 'bg-[#e6f4ea] border border-[#b7e1c4] text-[#137333]'
          }`}
        >
          <CheckCircle2 className="w-4.5 h-4.5 shrink-0" />
          <span>Subscribed! You&apos;ll receive Axoora updates in your inbox.</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="w-full lg:w-auto flex flex-col gap-1.5">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <label htmlFor={`newsletter-email-${source}`} className="sr-only">
              Email address
            </label>
            <input
              id={`newsletter-email-${source}`}
              type="email"
              required
              autoComplete="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError(null);
              }}
              className={`min-h-[44px] sm:w-[260px] px-3.5 py-2 rounded-xl text-sm outline-none border transition ${
                isDark
                  ? 'bg-white/10 border-white/20 text-white placeholder:text-slate-300 focus:border-[#53a8f5]'
                  : 'bg-[#f7f9fb] border-[#cbd5e1] text-[#161c22] placeholder:text-[#8492a6] focus:border-[#0976da] focus:bg-white'
              }`}
            />
            <button
              type="submit"
              disabled={submitting}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0976da] hover:bg-[#043e97] text-white text-sm font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shrink-0 disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Subscribing...</span>
                </>
              ) : (
                <>
                  <span>Subscribe</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
          {error && (
            <p className={`text-xs font-medium ${isDark ? 'text-rose-300' : 'text-[#c5221f]'}`}>
              {error}
            </p>
          )}
        </form>
      )}
    </div>
  );
};
