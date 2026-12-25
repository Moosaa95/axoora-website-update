'use client';

import React, { useState, useEffect } from 'react';
import { COMPANY_INFO } from '../data/mockData';
import { useTheme } from '../context/ThemeContext';
import { useCms } from '../context/CmsContext';
import { TermsOfServiceContent } from './legal/TermsOfServiceContent';
import { PrivacyPolicyContent } from './legal/PrivacyPolicyContent';

export type LegalTab =
  | 'terms'
  | 'privacy'
  | 'ndpr'
  | 'lender'
  | 'contact'
  | 'complaints'
  | 'cookies';

interface LegalContactViewProps {
  initialTab?: LegalTab;
}

export const LegalContactView: React.FC<LegalContactViewProps> = ({
  initialTab = 'terms',
}) => {
  const { theme } = useTheme();
  const { hero } = useCms();
  const isLight = theme === 'light';
  const supportEmail = hero.siteSettings?.supportEmail || 'Support@axoora.ai';
  const supportPhone = hero.siteSettings?.supportPhone || '08138076729';
  const officeAddress =
    hero.siteSettings?.officeAddress ||
    'Suite 08 Block C, Cappador Mall. 85 Aguiyi Ironsi Street Maitama. Abuja';
  const [activeTab, setActiveTab] = useState<LegalTab>(initialTab);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const tab = params.get('tab') as LegalTab | null;
    const valid: LegalTab[] = [
      'terms',
      'privacy',
      'ndpr',
      'lender',
      'contact',
      'complaints',
      'cookies',
    ];
    if (tab && valid.includes(tab)) {
      setActiveTab(tab);
    }
  }, []);

  const switchTab = (tab: LegalTab) => {
    setActiveTab(tab);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div
      className={`w-full min-h-screen font-['DM_Sans',sans-serif] transition-colors duration-200 ${
        isLight ? 'bg-[#f7f9fb] text-[#161c22]' : 'bg-[#020F2E] text-[#F2F5F9]'
      }`}
    >
      {/* Hero Banner */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-2 pb-8">
        <div className="bg-[#043e97] rounded-[28px] overflow-hidden py-14 sm:py-16 px-6 sm:px-12 text-white shadow-[0_20px_50px_rgba(2,15,46,0.1)] flex flex-col items-center text-center gap-4">
          <span className="text-[13px] font-bold text-[#d6ebff] uppercase tracking-wider">
            Legal, Governance &amp; Compliance
          </span>

          <h1 className="text-[38px] sm:text-[52px] lg:text-[60px] font-bold leading-[1.04] tracking-[-0.03em] text-white!">
            Legal &amp; Regulatory Centre
          </h1>

          <p className="text-[16px] sm:text-[18px] text-[#d6ebff] max-w-2xl leading-relaxed">
            Axoora Financial Technologies Limited — banking services provided in partnership with CBN-licensed, NDIC-insured Rubies Microfinance Bank Limited.
          </p>

          {/* Tab Switcher */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-3">
            {[
              { id: 'terms', label: 'Terms of Service' },
              { id: 'privacy', label: 'Privacy Policy' },
              { id: 'ndpr', label: 'NDPC License' },
              { id: 'lender', label: 'Lender License' },
              { id: 'contact', label: 'Office & Contact' },
              { id: 'complaints', label: 'How to Complain' },
              { id: 'cookies', label: 'Cookie Policy' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => switchTab(tab.id as LegalTab)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-white text-[#043e97] shadow-sm'
                    : 'bg-white/15 text-white hover:bg-white/25'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-2 pb-20">
        {activeTab === 'terms' && (
          <TermsOfServiceContent onSwitchToPrivacy={() => switchTab('privacy')} />
        )}

        {activeTab === 'privacy' && (
          <PrivacyPolicyContent onSwitchToTerms={() => switchTab('terms')} />
        )}

        {activeTab === 'ndpr' && (
          <div className="bg-white dark:bg-slate-900 border border-[#dde3ea] dark:border-slate-800 rounded-[24px] p-6 sm:p-10 shadow-xs flex flex-col gap-6 text-[15px] text-[#4c5866] dark:text-slate-300 leading-relaxed">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#edf1f7] dark:border-slate-800">
              <div className="flex items-center gap-4 flex-wrap">
                <div className="bg-white px-3 py-2 rounded-xl border border-[#dde3ea] shadow-2xs shrink-0">
                  <img
                    src="/images/regulatory/ndpc-logo.jpg"
                    alt="NDPC - Nigeria Data Protection Commission"
                    className="h-9 w-auto object-contain"
                  />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0976da] block">
                    Data Protection Compliance
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#161c22] dark:text-white mt-0.5">
                    NDPC Data Protection License
                  </h2>
                </div>
              </div>
              <span className="px-3.5 py-1.5 rounded-full bg-[#e6f4ea] text-[#137333] text-xs font-bold">
                NDPC / NDPA 2023 Compliant
              </span>
            </div>

            <p>
              Axoora Financial Technologies Limited (CAC Registration: <strong className="text-[#161c22] dark:text-white">RC 9375796</strong>) holds active NDPC Data Protection certification (<strong className="text-[#161c22] dark:text-white">NDPC/DCP/14747</strong>) and operates in strict compliance with the{' '}
              <strong className="text-[#161c22] dark:text-white">Nigeria Data Protection Act 2023 (NDPA)</strong> administered by the Nigeria Data Protection Commission (NDPC).
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#f7f9fb] dark:bg-slate-800/60 border border-[#dde3ea] dark:border-slate-700">
                <span className="font-bold text-[#161c22] dark:text-white block mb-1.5">
                  Bank-Grade Security &amp; Encryption
                </span>
                <p className="text-sm">
                  All customer identity records (BVN, NIN, KYC documents) are protected with TLS/SSL in transit and AES-256 encryption at rest, governed by strict role-based access controls and multi-factor authentication.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-[#f7f9fb] dark:bg-slate-800/60 border border-[#dde3ea] dark:border-slate-700">
                <span className="font-bold text-[#161c22] dark:text-white block mb-1.5">
                  Data Protection Officer (DPO)
                </span>
                <p className="text-sm">
                  To exercise any data subject right under the NDPA, contact our designated DPO at{' '}
                  <a href={`mailto:${supportEmail}`} className="text-[#0976da] underline">
                    {supportEmail}
                  </a>{' '}
                  or call <strong className="text-[#161c22] dark:text-white">{supportPhone}</strong>.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'lender' && (
          <div className="bg-white dark:bg-slate-900 border border-[#dde3ea] dark:border-slate-800 rounded-[24px] p-6 sm:p-10 shadow-xs flex flex-col gap-6 text-[15px] text-[#4c5866] dark:text-slate-300 leading-relaxed">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#edf1f7] dark:border-slate-800">
              <div className="flex items-center gap-3.5">
                <img
                  src="/images/regulatory/lender.svg"
                  alt="Authorized Lender License Seal"
                  width={48}
                  height={48}
                  className="w-12 h-12 rounded-xl shadow-xs shrink-0"
                />
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0976da] block">
                    Regulated Banking &amp; Financing
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#161c22] dark:text-white mt-0.5">
                    Authorized Lender &amp; MFB Partnership License
                  </h2>
                </div>
              </div>
              <span className="px-3.5 py-1.5 rounded-full bg-[#ebf5ff] text-[#043e97] text-xs font-bold">
                Rubies MFB · CBN Licensed
              </span>
            </div>

            <p>
              Axoora Financial Technologies Limited (<strong className="text-[#161c22] dark:text-white">RC 9375796</strong>) holds active FCT Money Lenders Licences (<strong className="text-[#161c22] dark:text-white">MLK/W22/157/2026 &amp; MLK/W22/107/2026</strong>), SCUML AML/CFT registration (<strong className="text-[#161c22] dark:text-white">SC 151515497</strong>), and delivers regulated deposit-taking and banking services through a strategic partnership with{' '}
              <strong className="text-[#161c22] dark:text-white">Rubies Microfinance Bank Limited</strong>, a Microfinance Bank duly licensed by the Central Bank of Nigeria (CBN) and insured by the Nigeria Deposit Insurance Corporation (NDIC).
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#f7f9fb] dark:bg-slate-800/60 border border-[#dde3ea] dark:border-slate-700">
                <span className="font-bold text-[#161c22] dark:text-white block mb-1.5">
                  Transparent Lending &amp; Cooling-Off Period
                </span>
                <p className="text-sm">
                  All loan terms—including principal, APR, repayment schedule, and fees—are disclosed before acceptance. Customers receive a mandatory 3-working-day cooling-off period in accordance with Section 4.3.6 of the CBN Consumer Protection Regulations.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-[#f7f9fb] dark:bg-slate-800/60 border border-[#dde3ea] dark:border-slate-700">
                <span className="font-bold text-[#161c22] dark:text-white block mb-1.5">
                  Non-Interest Islamic Finance
                </span>
                <p className="text-sm">
                  SME working capital, inventory, and equipment financing (including solar panels and hybrid energy systems) are structured through the appropriate Sharia-compliant investment vehicle for each transaction, with strictly zero compound interest.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'contact' && (
          <div className="bg-white dark:bg-slate-900 border border-[#dde3ea] dark:border-slate-800 rounded-[24px] p-6 sm:p-10 shadow-xs flex flex-col gap-6 text-[15px] text-[#4c5866] dark:text-slate-300">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161c22] dark:text-white pb-4 border-b border-[#edf1f7] dark:border-slate-800">
              Office &amp; Contact Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0976da]">
                  Physical Headquarters
                </span>
                <span className="font-bold text-[#161c22] dark:text-white">
                  Axoora Financial Technologies Limited
                </span>
                <span>{officeAddress}</span>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0976da]">
                  Telephone &amp; Support Desk
                </span>
                <span className="font-bold text-[#161c22] dark:text-white">{supportPhone}</span>
                <span>In-app support, WhatsApp banking &amp; complaints desk</span>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0976da]">
                  Customer Support &amp; DPO
                </span>
                <a href={`mailto:${supportEmail}`} className="text-[#0976da] font-semibold underline">
                  {supportEmail}
                </a>
                <span>Account inquiries, NDPA rights requests &amp; dispute resolution</span>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0976da]">
                  Press &amp; Media
                </span>
                <a
                  href={`mailto:${COMPANY_INFO.pressEmail}`}
                  className="text-[#0976da] font-semibold underline"
                >
                  {COMPANY_INFO.pressEmail}
                </a>
                <span>Editorial inquiries, brand marks, and press releases</span>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[#f7f9fb] dark:bg-slate-800/60 border border-[#dde3ea] dark:border-slate-700 text-xs leading-relaxed">
              <strong className="text-[#161c22] dark:text-white">Regulatory Standing:</strong> Axoora Financial Technologies Limited (CAC: RC 9375796 · SCUML: SC 151515497 · NDPC: NDPC/DCP/14747 · FCT Money Lenders: MLK/W22/157/2026 &amp; MLK/W22/107/2026) delivers banking services in partnership with CBN-licensed, NDIC-insured Rubies Microfinance Bank Limited.
            </div>
          </div>
        )}

        {activeTab === 'complaints' && (
          <div className="bg-white dark:bg-slate-900 border border-[#dde3ea] dark:border-slate-800 rounded-[24px] p-6 sm:p-10 shadow-xs flex flex-col gap-6 text-[15px] text-[#4c5866] dark:text-slate-300 leading-relaxed">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161c22] dark:text-white pb-4 border-b border-[#edf1f7] dark:border-slate-800">
              Complaints &amp; Dispute Resolution
            </h2>
            <p>
              We are committed to resolving complaints promptly and fairly. Submit any complaint via the in-app support feature, email{' '}
              <a href={`mailto:${supportEmail}`} className="text-[#0976da] underline">
                {supportEmail}
              </a>
              , or telephone <strong className="text-[#161c22] dark:text-white">{supportPhone}</strong>.
            </p>
            <div className="flex flex-col gap-4">
              <div className="p-4 rounded-2xl bg-[#f7f9fb] dark:bg-slate-800/60 border border-[#dde3ea] dark:border-slate-700">
                <span className="font-bold text-[#161c22] dark:text-white block mb-1">
                  1. Acknowledgement within 24 Hours
                </span>
                <p className="text-sm">
                  Every complaint receives a unique tracking number, complaints desk contact details, expected resolution timeline, and escalation options within 24 hours.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-[#f7f9fb] dark:bg-slate-800/60 border border-[#dde3ea] dark:border-slate-700">
                <span className="font-bold text-[#161c22] dark:text-white block mb-1">
                  2. CBN-Prescribed Resolution &amp; Escalation
                </span>
                <p className="text-sm">
                  Complaints are investigated within CBN Consumer Protection Regulations timelines. If dissatisfied, you may escalate to the Consumer Protection Department of the Central Bank of Nigeria at{' '}
                  <a href="mailto:cpd@cbn.gov.ng" className="text-[#0976da] underline">
                    cpd@cbn.gov.ng
                  </a>.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'cookies' && (
          <div className="bg-white dark:bg-slate-900 border border-[#dde3ea] dark:border-slate-800 rounded-[24px] p-6 sm:p-10 shadow-xs flex flex-col gap-4 text-[15px] text-[#4c5866] dark:text-slate-300 leading-relaxed">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161c22] dark:text-white pb-4 border-b border-[#edf1f7] dark:border-slate-800">
              Cookies &amp; Tracking
            </h2>
            <p>
              Our mobile application and website may use minimal, strictly necessary cookies and anonymised analytics tools to improve performance and user experience. We do not deploy intrusive cross-site cookie-based tracking. Where optional tracking is used, we inform you and obtain consent in accordance with the NDPA before activation.
            </p>
          </div>
        )}
      </section>
    </div>
  );
};
