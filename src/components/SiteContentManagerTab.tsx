'use client';

import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  Plus,
  Trash2,
  Percent,
  Smartphone,
  Building2,
  Globe,
  Scale,
} from 'lucide-react';
import { useCms, SiteSettingsConfig, FeeRowConfig } from '../context/CmsContext';
import { DEFAULT_SITE_SETTINGS } from '../store/slices/contentSlice';

interface SiteContentManagerTabProps {
  showToast: (msg: string) => void;
}

export const SiteContentManagerTab: React.FC<SiteContentManagerTabProps> = ({ showToast }) => {
  const { hero, updateHero } = useCms();

  const [draft, setDraft] = useState<SiteSettingsConfig>(() => ({
    ...DEFAULT_SITE_SETTINGS,
    ...(hero.siteSettings || {}),
  }));

  useEffect(() => {
    if (hero.siteSettings) {
      setDraft({ ...DEFAULT_SITE_SETTINGS, ...hero.siteSettings });
    }
  }, [hero.siteSettings]);

  const handleSave = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    updateHero({ siteSettings: draft });
    showToast('Website fees, links & contact details published live!');
  };

  const updateFeeRow = (
    listKey: 'bankTransferFees' | 'everydayFees',
    index: number,
    patch: Partial<FeeRowConfig>
  ) => {
    const next = draft[listKey].map((row, idx) => (idx === index ? { ...row, ...patch } : row));
    setDraft({ ...draft, [listKey]: next });
  };

  const addFeeRow = (listKey: 'bankTransferFees' | 'everydayFees') => {
    setDraft({
      ...draft,
      [listKey]: [...draft[listKey], { what: 'New fee item', cost: '₦0' }],
    });
  };

  const removeFeeRow = (listKey: 'bankTransferFees' | 'everydayFees', index: number) => {
    setDraft({
      ...draft,
      [listKey]: draft[listKey].filter((_, idx) => idx !== index),
    });
  };

  return (
    <form onSubmit={handleSave} className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#dde3ea]">
        <div>
          <span className="text-xs font-bold tracking-wider text-[#0976da] uppercase block">
            No-Code Website Controls
          </span>
          <h1 className="text-2xl font-bold text-[#161c22] tracking-tight mt-0.5">
            Website Fees, Links &amp; Contact Settings
          </h1>
          <p className="text-xs text-[#4c5866] mt-1">
            Update bank transfer fees, App Store links, WhatsApp, social handles, office details, and Islamic Finance figures without changing code.
          </p>
        </div>

        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl bg-[#043e97] hover:bg-[#0976da] text-white font-bold text-xs flex items-center gap-2 shadow-xs transition cursor-pointer shrink-0"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Publish Changes Live</span>
        </button>
      </div>

      {/* 1. BANK TRANSFER FEES */}
      <div className="bg-white border border-[#dde3ea] rounded-2xl p-6 shadow-2xs flex flex-col gap-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#edf1f7]">
          <div className="flex items-center gap-2">
            <Percent className="w-4 h-4 text-[#0976da]" />
            <div>
              <h2 className="text-sm font-bold text-[#161c22]">Bank Transfer Fees (/fees)</h2>
              <p className="text-xs text-[#4c5866]">
                Displayed in the Bank Transfer Fees table on the live Fees page.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => addFeeRow('bankTransferFees')}
            className="px-3 py-1.5 rounded-xl bg-[#ebf5ff] hover:bg-[#d6ebff] text-[#043e97] font-bold text-xs inline-flex items-center gap-1 cursor-pointer transition"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Row</span>
          </button>
        </div>

        <div className="flex flex-col gap-2.5">
          {draft.bankTransferFees.map((row, idx) => (
            <div key={idx} className="grid grid-cols-1 sm:grid-cols-[1fr_220px_36px] gap-2.5 items-center">
              <input
                type="text"
                value={row.what}
                onChange={(e) => updateFeeRow('bankTransferFees', idx, { what: e.target.value })}
                className="px-3.5 py-2 rounded-xl border border-[#cbd5e1] text-xs font-medium text-[#161c22] bg-white outline-none focus:border-[#0976da]"
                placeholder="Transfer type..."
              />
              <input
                type="text"
                value={row.cost}
                onChange={(e) => updateFeeRow('bankTransferFees', idx, { cost: e.target.value })}
                className="px-3.5 py-2 rounded-xl border border-[#cbd5e1] text-xs font-bold text-[#161c22] bg-white outline-none focus:border-[#0976da]"
                placeholder="Fee (e.g. ₦10.00 + VAT)"
              />
              <button
                type="button"
                onClick={() => removeFeeRow('bankTransferFees', idx)}
                className="w-9 h-9 rounded-xl border border-[#dde3ea] hover:border-red-300 text-[#4c5866] hover:text-red-600 flex items-center justify-center cursor-pointer transition"
                title="Remove row"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 2. EVERYDAY FEES */}
      <div className="bg-white border border-[#dde3ea] rounded-2xl p-6 shadow-2xs flex flex-col gap-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#edf1f7]">
          <div className="flex items-center gap-2">
            <Percent className="w-4 h-4 text-[#0976da]" />
            <div>
              <h2 className="text-sm font-bold text-[#161c22]">Everyday Fees (/fees)</h2>
              <p className="text-xs text-[#4c5866]">
                Cards, bills, savings, Ajo, and maintenance fees shown on the Fees page.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => addFeeRow('everydayFees')}
            className="px-3 py-1.5 rounded-xl bg-[#ebf5ff] hover:bg-[#d6ebff] text-[#043e97] font-bold text-xs inline-flex items-center gap-1 cursor-pointer transition"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Row</span>
          </button>
        </div>

        <div className="flex flex-col gap-2.5">
          {draft.everydayFees.map((row, idx) => (
            <div key={idx} className="grid grid-cols-1 sm:grid-cols-[1fr_220px_36px] gap-2.5 items-center">
              <input
                type="text"
                value={row.what}
                onChange={(e) => updateFeeRow('everydayFees', idx, { what: e.target.value })}
                className="px-3.5 py-2 rounded-xl border border-[#cbd5e1] text-xs font-medium text-[#161c22] bg-white outline-none focus:border-[#0976da]"
                placeholder="Service item..."
              />
              <input
                type="text"
                value={row.cost}
                onChange={(e) => updateFeeRow('everydayFees', idx, { cost: e.target.value })}
                className="px-3.5 py-2 rounded-xl border border-[#cbd5e1] text-xs font-bold text-[#161c22] bg-white outline-none focus:border-[#0976da]"
                placeholder="Cost (e.g. Free (₦0))"
              />
              <button
                type="button"
                onClick={() => removeFeeRow('everydayFees', idx)}
                className="w-9 h-9 rounded-xl border border-[#dde3ea] hover:border-red-300 text-[#4c5866] hover:text-red-600 flex items-center justify-center cursor-pointer transition"
                title="Remove row"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 3. APP STORE & WHATSAPP LINKS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-[#dde3ea] rounded-2xl p-6 shadow-2xs flex flex-col gap-4">
          <div className="flex items-center gap-2 pb-3 border-b border-[#edf1f7]">
            <Smartphone className="w-4 h-4 text-[#0976da]" />
            <h2 className="text-sm font-bold text-[#161c22]">App Store &amp; WhatsApp Links</h2>
          </div>

          <div className="flex flex-col gap-3">
            <div>
              <label className="text-xs font-bold text-[#161c22] block mb-1">
                Apple App Store URL (iOS)
              </label>
              <input
                type="url"
                value={draft.appStoreUrl}
                onChange={(e) => setDraft({ ...draft, appStoreUrl: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-[#cbd5e1] text-xs text-[#161c22] bg-white outline-none focus:border-[#0976da]"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#161c22] block mb-1">
                Google Play Store URL (Android)
              </label>
              <input
                type="url"
                value={draft.googlePlayUrl}
                onChange={(e) => setDraft({ ...draft, googlePlayUrl: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-[#cbd5e1] text-xs text-[#161c22] bg-white outline-none focus:border-[#0976da]"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#161c22] block mb-1">
                WhatsApp Chat URL
              </label>
              <input
                type="url"
                value={draft.whatsappUrl}
                onChange={(e) => setDraft({ ...draft, whatsappUrl: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-[#cbd5e1] text-xs text-[#161c22] bg-white outline-none focus:border-[#0976da]"
              />
            </div>
          </div>
        </div>

        {/* 4. SOCIAL MEDIA HANDLES */}
        <div className="bg-white border border-[#dde3ea] rounded-2xl p-6 shadow-2xs flex flex-col gap-4">
          <div className="flex items-center gap-2 pb-3 border-b border-[#edf1f7]">
            <Globe className="w-4 h-4 text-[#0976da]" />
            <h2 className="text-sm font-bold text-[#161c22]">Social Media Links (Footer)</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-[#161c22] block mb-1">Instagram URL</label>
              <input
                type="url"
                value={draft.instagramUrl}
                onChange={(e) => setDraft({ ...draft, instagramUrl: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-[#cbd5e1] text-xs text-[#161c22] bg-white outline-none focus:border-[#0976da]"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-[#161c22] block mb-1">X (Twitter) URL</label>
              <input
                type="url"
                value={draft.xUrl}
                onChange={(e) => setDraft({ ...draft, xUrl: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-[#cbd5e1] text-xs text-[#161c22] bg-white outline-none focus:border-[#0976da]"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-[#161c22] block mb-1">Facebook URL</label>
              <input
                type="url"
                value={draft.facebookUrl}
                onChange={(e) => setDraft({ ...draft, facebookUrl: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-[#cbd5e1] text-xs text-[#161c22] bg-white outline-none focus:border-[#0976da]"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-[#161c22] block mb-1">LinkedIn URL</label>
              <input
                type="url"
                value={draft.linkedinUrl}
                onChange={(e) => setDraft({ ...draft, linkedinUrl: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-[#cbd5e1] text-xs text-[#161c22] bg-white outline-none focus:border-[#0976da]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 5. COMPANY CONTACT & ISLAMIC FINANCE SAMPLE */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-[#dde3ea] rounded-2xl p-6 shadow-2xs flex flex-col gap-4">
          <div className="flex items-center gap-2 pb-3 border-b border-[#edf1f7]">
            <Building2 className="w-4 h-4 text-[#0976da]" />
            <h2 className="text-sm font-bold text-[#161c22]">Contact &amp; Office Details (/legal)</h2>
          </div>

          <div className="flex flex-col gap-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-[#161c22] block mb-1">Support Email</label>
                <input
                  type="email"
                  value={draft.supportEmail}
                  onChange={(e) => setDraft({ ...draft, supportEmail: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#cbd5e1] text-xs text-[#161c22] bg-white outline-none focus:border-[#0976da]"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-[#161c22] block mb-1">Support Phone</label>
                <input
                  type="text"
                  value={draft.supportPhone}
                  onChange={(e) => setDraft({ ...draft, supportPhone: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#cbd5e1] text-xs text-[#161c22] bg-white outline-none focus:border-[#0976da]"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-bold text-[#161c22] block mb-1">Headquarters Address</label>
              <input
                type="text"
                value={draft.officeAddress}
                onChange={(e) => setDraft({ ...draft, officeAddress: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-[#cbd5e1] text-xs text-[#161c22] bg-white outline-none focus:border-[#0976da]"
              />
            </div>
          </div>
        </div>

        <div className="bg-white border border-[#dde3ea] rounded-2xl p-6 shadow-2xs flex flex-col gap-4">
          <div className="flex items-center gap-2 pb-3 border-b border-[#edf1f7]">
            <Scale className="w-4 h-4 text-[#0976da]" />
            <h2 className="text-sm font-bold text-[#161c22]">Islamic Finance Sample Offer (/islamic-finance)</h2>
          </div>

          <div className="flex flex-col gap-3">
            <div>
              <label className="text-xs font-bold text-[#161c22] block mb-1">Sample Supplier Invoice Cost</label>
              <input
                type="text"
                value={draft.murabahaSampleAmount}
                onChange={(e) => setDraft({ ...draft, murabahaSampleAmount: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-[#cbd5e1] text-xs text-[#161c22] bg-white outline-none focus:border-[#0976da]"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-[#161c22] block mb-1">Agreed Fixed Markup</label>
                <input
                  type="text"
                  value={draft.murabahaSampleMarkup}
                  onChange={(e) => setDraft({ ...draft, murabahaSampleMarkup: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#cbd5e1] text-xs text-[#161c22] bg-white outline-none focus:border-[#0976da]"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-[#161c22] block mb-1">Repayment Tenor</label>
                <input
                  type="text"
                  value={draft.murabahaSampleTenor}
                  onChange={(e) => setDraft({ ...draft, murabahaSampleTenor: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#cbd5e1] text-xs text-[#161c22] bg-white outline-none focus:border-[#0976da]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};
