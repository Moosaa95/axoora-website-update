'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plane,
  Car,
  Ticket,
  Hotel,
  CheckCircle2,
  ShieldCheck,
  MapPin,
  Calendar,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useNavigation } from '../context/NavigationContext';
import { useCms } from '../context/CmsContext';
import { StoreButtons, CheckBullet, PhoneFrame, PhoneStatusBar } from './home/shared';

const LifestyleBookingPhone: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const items = [
    {
      id: 'flight',
      badge: 'Flight Booking',
      title: 'Lagos (LOS) → Abuja (ABV)',
      subtitle: 'Air Peace · Direct · 08:30 AM',
      price: '₦98,500.00',
      status: 'E-Ticket Issued',
      Icon: Plane,
    },
    {
      id: 'ride',
      badge: 'Ride Booking',
      title: 'Victoria Island → Ikeja Airport',
      subtitle: 'Comfort Sedan · 4 mins away',
      price: '₦12,400.00',
      status: 'Driver Confirmed',
      Icon: Car,
    },
    {
      id: 'event',
      badge: 'Event Booking',
      title: 'Lagos Tech & Music Festival',
      subtitle: 'Landmark Centre · 2 VIP Passes',
      price: '₦45,000.00',
      status: 'QR Passes Ready',
      Icon: Ticket,
    },
    {
      id: 'hotel',
      badge: 'Hotel Booking',
      title: 'Transcorp Hilton, Abuja',
      subtitle: '2 Nights · Deluxe King Room',
      price: '₦310,000.00',
      status: 'Reservation Confirmed',
      Icon: Hotel,
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [items.length]);

  const current = items[activeIndex];
  const CurrentIcon = current.Icon;

  return (
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      className="relative will-change-transform"
    >
      <div className="absolute -inset-4 bg-gradient-to-tr from-blue-400/20 via-sky-300/10 to-transparent rounded-[52px] blur-xl -z-10 pointer-events-none" />

      <PhoneFrame width={315} height={530} radius={44} className="shadow-[0_25px_60px_rgba(2,15,46,0.35)]">
        <div className="h-full flex flex-col justify-between p-5 bg-white text-[#161c22] select-none font-sans overflow-hidden">
          <div>
            <PhoneStatusBar />

            <div className="mt-3 pb-2 border-b border-[#edf1f7] flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#0976da] block">
                  Axoora Lifestyle
                </span>
                <h4 className="text-[15px] font-bold text-[#161c22]">Book &amp; Go</h4>
              </div>
              <span className="text-[9.5px] font-bold px-2 py-0.5 rounded-full bg-[#ebf5ff] text-[#043e97]">
                Same Wallet
              </span>
            </div>

            {/* 4 Lifestyle Service Pills */}
            <div className="grid grid-cols-4 gap-2 mt-3.5">
              {items.map((item, idx) => {
                const Icon = item.Icon;
                const active = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`flex flex-col items-center gap-1 p-2 rounded-xl transition cursor-pointer ${
                      active
                        ? 'bg-[#043e97] text-white shadow-xs'
                        : 'bg-[#f4f7fa] text-[#4c5866] hover:bg-[#e8f2fc]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-[8.5px] font-bold">
                      {item.id === 'flight'
                        ? 'Flights'
                        : item.id === 'ride'
                        ? 'Rides'
                        : item.id === 'event'
                        ? 'Events'
                        : 'Hotels'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Animated Active Booking Card */}
            <div className="mt-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="bg-[#f7f9fb] border border-[#dde3ea] rounded-2xl p-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#0976da]">
                      <CurrentIcon className="w-3.5 h-3.5" />
                      {current.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[9.5px] font-bold text-[#137333] bg-[#e6f4ea] px-2 py-0.5 rounded-full">
                      <CheckCircle2 className="w-2.5 h-2.5" />
                      {current.status}
                    </span>
                  </div>

                  <div className="text-[14px] font-bold text-[#161c22] leading-snug">
                    {current.title}
                  </div>
                  <div className="text-[10.5px] text-[#6c7a89] mt-1 flex items-center gap-1">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span>{current.subtitle}</span>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-[#edf1f7] flex items-center justify-between">
                    <span className="text-[10px] text-[#6c7a89]">Paid from Naira Wallet</span>
                    <span className="text-[13px] font-bold text-[#161c22]">{current.price}</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="pt-2 border-t border-[#edf1f7] flex items-center justify-between text-[9.5px] text-[#6c7a89]">
            <span className="flex items-center gap-1 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0976da]" />
              Instant Refund Protection
            </span>
            <span className="flex items-center gap-1 font-bold text-[#043e97]">
              <Calendar className="w-3 h-3" />
              Instant Receipt
            </span>
          </div>
        </div>
      </PhoneFrame>
    </motion.div>
  );
};

export const LifestyleProductView: React.FC = () => {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const { openWhatsApp, openDownloadApp } = useNavigation();
  const { hero } = useCms();
  const lifestyleHero = hero.pageHeroes?.lifestyle;

  const offerings = [
    {
      Icon: Plane,
      title: 'Flight Booking',
      body: 'Search and book local and international flights in seconds. Instant e-tickets delivered straight to your app and WhatsApp.',
      tag: 'Domestic & Global',
    },
    {
      Icon: Car,
      title: 'Ride Booking',
      body: 'Request reliable city rides and airport pickups paid directly from your Axoora balance—no failed card prompts at drop-off.',
      tag: 'City & Airport',
    },
    {
      Icon: Ticket,
      title: 'Event Booking',
      body: 'Grab concert, conference, cinema, and festival passes with instant QR tickets stored securely in your wallet.',
      tag: 'Instant QR Passes',
    },
    {
      Icon: Hotel,
      title: 'Hotel Booking',
      body: 'Reserve verified hotels across Lagos, Abuja, Port Harcourt, and abroad with upfront Naira pricing and instant confirmation.',
      tag: 'Verified Stays',
    },
  ];

  return (
    <div
      className={`w-full min-h-screen font-['DM_Sans',sans-serif] transition-colors duration-200 ${
        isLight ? 'bg-[#f7f9fb] text-[#161c22]' : 'bg-[#020F2E] text-[#F2F5F9]'
      }`}
    >
      {/* ═══════════════════════════════════════════════════════════
          SECTION 1: HERO · Lifestyle
          ═══════════════════════════════════════════════════════════ */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-2 pb-12">
        <div className="bg-[#043e97] rounded-[28px] overflow-hidden px-6 sm:px-12 lg:px-16 pt-12 sm:pt-14 lg:pt-0 text-white grid grid-cols-1 lg:grid-cols-[minmax(0,557px)_1fr] gap-10 lg:min-h-[580px] shadow-[0_20px_50px_rgba(2,15,46,0.1)]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="flex flex-col justify-center lg:pt-[52px] lg:pb-[48px]"
          >
            <span className="text-[13px] font-bold leading-[17px] tracking-[0.04em] text-[#d6ebff] block">
              {lifestyleHero?.tag || 'Axoora Lifestyle'}
            </span>

            <h1 className="mt-[20px] text-[44px] sm:text-[56px] lg:text-[64px] leading-[1.04] tracking-[-0.04em] font-bold text-white!">
              {lifestyleHero?.headline || 'Flights, Rides, Events & Hotels. One Wallet.'}
            </h1>

            <p className="mt-5 text-[18px] leading-[1.6] text-[#d6ebff] max-w-[540px]">
              {lifestyleHero?.subheadline ||
                'Book flights, hail rides, grab event tickets, and reserve hotels without switching apps or typing card details twice.'}
            </p>

            <StoreButtons
              tone="onBlueAlt"
              onApp={openDownloadApp ?? (() => {})}
              onWhatsApp={openWhatsApp}
              className="mt-[30px]"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="flex items-end justify-center pt-4 lg:pt-[50px] lg:ml-3"
          >
            <LifestyleBookingPhone />
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 2: The 4 Lifestyle Pillars
          ═══════════════════════════════════════════════════════════ */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-16 pt-6 pb-12">
        <h2 className="text-[34px] sm:text-[40px] font-bold tracking-tight text-[#161c22] dark:text-white mb-8">
          Everything You Book, Built Right In
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {offerings.map(({ Icon, title, body, tag }) => (
            <div
              key={title}
              className="bg-white dark:bg-slate-900 border border-[#dde3ea] dark:border-slate-800 rounded-[20px] p-8 sm:p-10 shadow-xs flex flex-col justify-between min-h-[230px]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-[#ebf5ff] dark:bg-blue-950/60 text-[#0976da] dark:text-blue-400 flex items-center justify-center">
                    <Icon className="w-6 h-6 stroke-[1.8]" />
                  </div>
                  <span className="text-xs font-bold text-[#0976da] bg-[#ebf5ff] dark:bg-blue-950/50 px-3 py-1 rounded-full">
                    {tag}
                  </span>
                </div>
                <h3 className="text-[24px] font-bold text-[#161c22] dark:text-white mt-5 mb-2">
                  {title}
                </h3>
                <p className="text-[15.5px] leading-relaxed text-[#4c5866] dark:text-slate-300">
                  {body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 3: Booking Protection
          ═══════════════════════════════════════════════════════════ */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-16 pt-6 pb-12">
        <div className="bg-white dark:bg-slate-900 border border-[#dde3ea] dark:border-slate-800 rounded-[24px] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0976da] block mb-2">
              Protected Checkout
            </span>
            <h2 className="text-[32px] sm:text-[40px] font-bold tracking-tight text-[#161c22] dark:text-white leading-[1.1] mb-4">
              If a Booking Fails, You Know Immediately.
            </h2>
            <p className="text-[16px] leading-[1.65] text-[#4c5866] dark:text-slate-300">
              No waiting 7 business days wondering if your airline or hotel ticket went through. Every Lifestyle booking tells you whether you were charged and tracks automatic refunds right in your transaction feed.
            </p>
          </div>
          <div className="lg:col-span-5">
            <ul className="flex flex-col gap-3.5">
              {[
                'Pay directly from your Axoora balance—no card declines',
                'Instant e-tickets, ride receipts, and QR event passes',
                'Automatic reversal tracking if a partner times out',
              ].map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-center gap-3 text-[15px] font-medium text-[#161c22] dark:text-white"
                >
                  <CheckBullet />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 4: CLOSING CTA
          ═══════════════════════════════════════════════════════════ */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-16 pt-4 pb-20">
        <div className="bg-[#043e97] rounded-[28px] text-white px-6 py-16 sm:py-20 flex flex-col items-center text-center shadow-lg">
          <h2 className="text-[38px] sm:text-[52px] font-bold leading-tight tracking-tight text-white!">
            Move, Stay &amp; Experience More.
          </h2>
          <p className="text-base sm:text-lg text-[#d6ebff] mt-4 max-w-md">
            Flights, rides, events, and hotels—all inside Axoora Lifestyle.
          </p>

          <StoreButtons
            tone="onBlueAlt"
            onApp={openDownloadApp ?? (() => {})}
            onWhatsApp={openWhatsApp}
            className="mt-8 justify-center"
          />
        </div>
      </section>
    </div>
  );
};
