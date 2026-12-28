'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  Download,
  RefreshCw,
  Search,
  Users,
  Eye,
  X,
  ExternalLink,
  Copy,
  Mail,
  Plus,
  RotateCcw,
  Save,
  SlidersHorizontal,
} from 'lucide-react';
import { API_BASE_URL } from '../lib/api';
import { EARLY_ACCESS_PRODUCTS } from './EarlyAccessWaitlistSection';
import { useCms } from '../context/CmsContext';
import { DEFAULT_SITE_SETTINGS } from '../store/slices/contentSlice';

interface EarlyAccessEntry {
  id: string;
  full_name: string;
  email?: string;
  phone_e164: string;
  whatsapp_e164: string;
  same_as_phone: boolean;
  products_of_interest: string[];
  privacy_notice_version: string;
  source_url: string;
  utm_params?: Record<string, string>;
  ip_address?: string;
  created_at?: string | null;
  updated_at?: string | null;
}

interface EarlyAccessAdminTabProps {
  onShowToast?: (msg: string) => void;
}

export const EarlyAccessAdminTab: React.FC<EarlyAccessAdminTabProps> = ({ onShowToast }) => {
  const { hero, updateHero } = useCms();
  const savedProducts: string[] =
    Array.isArray(hero.siteSettings?.waitlistProducts) && hero.siteSettings.waitlistProducts.length > 0
      ? hero.siteSettings.waitlistProducts
      : [...EARLY_ACCESS_PRODUCTS];

  const [entries, setEntries] = useState<EarlyAccessEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [productFilter, setProductFilter] = useState<string>('');
  const [search, setSearch] = useState<string>('');
  const [selectedEntry, setSelectedEntry] = useState<EarlyAccessEntry | null>(null);

  // Admin-configurable Coming Soon waitlist products
  const [draftProducts, setDraftProducts] = useState<string[]>(savedProducts);
  const [newProductName, setNewProductName] = useState('');
  const [savingProducts, setSavingProducts] = useState(false);

  useEffect(() => {
    setDraftProducts(savedProducts);
  }, [hero.siteSettings?.waitlistProducts]);

  const handleAddProduct = () => {
    const trimmed = newProductName.trim().slice(0, 100);
    if (!trimmed) return;
    if (draftProducts.some((p) => p.toLowerCase() === trimmed.toLowerCase())) {
      onShowToast?.('That product is already in the waitlist options.');
      return;
    }
    setDraftProducts((prev) => [...prev, trimmed]);
    setNewProductName('');
  };

  const handleRemoveProduct = (prod: string) => {
    if (draftProducts.length <= 1) {
      onShowToast?.('Keep at least one product on the waitlist.');
      return;
    }
    setDraftProducts((prev) => prev.filter((p) => p !== prod));
  };

  const handleSaveProducts = async () => {
    if (draftProducts.length === 0) return;
    setSavingProducts(true);
    try {
      const mergedSettings = {
        ...DEFAULT_SITE_SETTINGS,
        ...(hero.siteSettings || {}),
        waitlistProducts: draftProducts,
      };
      updateHero({ siteSettings: mergedSettings });
      onShowToast?.('Waitlist products updated and published live!');
    } finally {
      setSavingProducts(false);
    }
  };

  const handleResetProducts = () => {
    setDraftProducts([...EARLY_ACCESS_PRODUCTS]);
  };

  const allFilterProducts = Array.from(
    new Set([
      ...draftProducts,
      ...entries.flatMap((e) => e.products_of_interest || []),
    ])
  );

  const loadEntries = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (productFilter) params.set('product', productFilter);
      if (search.trim()) params.set('search', search.trim());
      const q = params.toString() ? `?${params.toString()}` : '';
      const res = await fetch(`${API_BASE_URL}/api/v1/waitlist/early-access/${q}`, {
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Failed to load');
      const data = await res.json();
      setEntries(Array.isArray(data.results) ? data.results : []);
    } catch {
      onShowToast?.('Could not reach backend to load Early Access waitlist.');
    } finally {
      setLoading(false);
    }
  }, [productFilter, search, onShowToast]);

  useEffect(() => {
    loadEntries();
  }, [loadEntries]);

  const csvExportUrl = `${API_BASE_URL}/api/v1/waitlist/early-access/export-csv/${
    productFilter ? `?product=${encodeURIComponent(productFilter)}` : ''
  }`;

  return (
    <div className="space-y-5">
      {/* Header & One-Click CSV Export */}
      <div className="bg-white border border-[#dde3ea] rounded-2xl p-6 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#0976da] flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5" />
            Spec V1.2 · NDPA Audited Waitlist
          </span>
          <h2 className="text-xl font-bold text-[#161c22] mt-0.5">
            Early Access Waitlist ({entries.length})
          </h2>
          <p className="text-xs text-[#4c5866] mt-0.5">
            Segment leads by product interest and export all E.164 phone/WhatsApp records with one click.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={loadEntries}
            className="px-3.5 py-2 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] text-xs font-semibold text-[#4c5866] hover:text-[#161c22] flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>

          <a
            href={csvExportUrl}
            download="axoora-early-access-waitlist.csv"
            className="px-4 py-2 rounded-xl bg-[#043e97] hover:bg-[#0976da] text-white text-xs font-bold flex items-center gap-1.5 transition shadow-xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>One-Click CSV Export</span>
          </a>
        </div>
      </div>

      {/* Configurable Coming Soon Products on Waitlist */}
      <div className="bg-white border border-[#dde3ea] rounded-2xl p-5 shadow-2xs space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0976da] flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Waitlist Product Options (Coming Soon)
            </span>
            <p className="text-xs text-[#4c5866] mt-0.5">
              Control which upcoming products visitors can select on the public <code className="font-mono text-[#043e97]">/#waitlist</code> form.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleResetProducts}
              className="px-3 py-1.5 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] text-xs font-semibold text-[#4c5866] hover:text-[#161c22] flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Defaults</span>
            </button>
            <button
              type="button"
              onClick={handleSaveProducts}
              disabled={savingProducts}
              className="px-3.5 py-1.5 rounded-xl bg-[#043e97] hover:bg-[#0976da] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs transition"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{savingProducts ? 'Saving...' : 'Save Products'}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {draftProducts.map((prod) => (
            <span
              key={prod}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#ebf5ff] border border-[#043e97]/25 text-xs font-bold text-[#043e97]"
            >
              <span>{prod}</span>
              <button
                type="button"
                onClick={() => handleRemoveProduct(prod)}
                aria-label={`Remove ${prod}`}
                className="w-4 h-4 rounded-full hover:bg-[#043e97] hover:text-white flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={newProductName}
            onChange={(e) => setNewProductName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddProduct();
              }
            }}
            placeholder="Add a Coming Soon product (e.g. Solar & Equipment Financing)..."
            className="flex-1 px-3.5 py-2 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] focus:border-[#0976da] text-xs text-[#161c22] outline-none"
          />
          <button
            type="button"
            onClick={handleAddProduct}
            className="px-3.5 py-2 rounded-xl bg-[#161c22] hover:bg-[#043e97] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Product</span>
          </button>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white border border-[#dde3ea] rounded-2xl p-4 shadow-2xs space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 text-[#8492a6] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by full name, +234 phone, or product..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] focus:border-[#0976da] text-sm text-[#161c22] outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setProductFilter('')}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition cursor-pointer border ${
              productFilter === ''
                ? 'bg-[#043e97] text-white border-[#043e97]'
                : 'bg-[#f7f9fb] text-[#4c5866] border-[#dde3ea] hover:text-[#161c22]'
            }`}
          >
            All Products
          </button>
          {allFilterProducts.map((prod) => (
            <button
              key={prod}
              type="button"
              onClick={() => setProductFilter(prod)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer border ${
                productFilter === prod
                  ? 'bg-[#ebf5ff] text-[#043e97] border-[#043e97] font-bold'
                  : 'bg-white text-[#4c5866] border-[#dde3ea] hover:border-[#0976da]'
              }`}
            >
              {prod}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-[#dde3ea] rounded-2xl overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#f7f9fb] border-b border-[#dde3ea] text-[#4c5866] uppercase tracking-wider text-[10.5px]">
              <tr>
                <th className="px-4 py-3 font-bold">Full Name</th>
                <th className="px-4 py-3 font-bold">Phone (E.164)</th>
                <th className="px-4 py-3 font-bold">WhatsApp</th>
                <th className="px-4 py-3 font-bold">Products of Interest</th>
                <th className="px-4 py-3 font-bold">NDPA Notice</th>
                <th className="px-4 py-3 font-bold">Registered</th>
                <th className="px-4 py-3 font-bold text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edf1f7]">
              {entries.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-[#6c7a89]">
                    {loading
                      ? 'Loading waitlist registrations...'
                      : 'No Early Access registrations match your filter yet.'}
                  </td>
                </tr>
              ) : (
                entries.map((entry) => (
                  <tr
                    key={entry.id}
                    onClick={() => setSelectedEntry(entry)}
                    className="hover:bg-[#f7f9fb] cursor-pointer transition-colors"
                  >
                    <td className="px-4 py-3">
                      <div className="font-bold text-[#161c22]">{entry.full_name}</div>
                      {entry.email && (
                        <div className="text-[11px] text-[#6c7a89]">{entry.email}</div>
                      )}
                    </td>
                    <td className="px-4 py-3 font-mono text-[#161c22]">{entry.phone_e164}</td>
                    <td className="px-4 py-3 font-mono text-[#4c5866]">
                      {entry.whatsapp_e164}
                      {entry.same_as_phone && (
                        <span className="ml-1.5 text-[10px] px-1.5 py-0.5 rounded bg-[#e6f4ea] text-[#137333] font-sans font-bold">
                          Same
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1">
                        {(entry.products_of_interest || []).map((p) => (
                          <span
                            key={p}
                            className="px-2 py-0.5 rounded-full bg-[#ebf5ff] text-[#043e97] text-[10.5px] font-semibold"
                          >
                            {p}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3 font-mono text-[#6c7a89]">
                      {entry.privacy_notice_version}
                    </td>
                    <td className="px-4 py-3 text-[#6c7a89]">
                      {entry.created_at
                        ? new Date(entry.created_at).toLocaleString()
                        : '—'}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedEntry(entry);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-[#ebf5ff] hover:bg-[#043e97] text-[#043e97] hover:text-white text-[11px] font-bold inline-flex items-center gap-1 transition cursor-pointer"
                      >
                        <Eye className="w-3 h-3" />
                        <span>View</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Full Registration Details Modal */}
      {selectedEntry && (
        <div
          onClick={() => setSelectedEntry(null)}
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-white border border-[#dde3ea] rounded-3xl p-6 sm:p-7 shadow-2xl space-y-5 max-h-[88vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#edf1f7]">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0976da]">
                  Full Waitlist Registration Record
                </span>
                <h3 className="text-xl font-bold text-[#161c22] mt-0.5">
                  {selectedEntry.full_name}
                </h3>
                <p className="text-[11px] font-mono text-[#6c7a89] mt-0.5">
                  ID: {selectedEntry.id}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close details"
                onClick={() => setSelectedEntry(null)}
                className="w-8 h-8 rounded-full bg-[#f7f9fb] hover:bg-[#edf1f7] text-[#4c5866] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-[#f7f9fb] border border-[#edf1f7]">
                <span className="text-[10.5px] font-bold uppercase text-[#6c7a89] block">
                  Phone Number (E.164)
                </span>
                <span className="font-mono font-bold text-sm text-[#161c22] mt-1 block">
                  {selectedEntry.phone_e164}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-[#f7f9fb] border border-[#edf1f7]">
                <span className="text-[10.5px] font-bold uppercase text-[#6c7a89] block">
                  WhatsApp Number
                </span>
                <span className="font-mono font-bold text-sm text-[#161c22] mt-1 block">
                  {selectedEntry.whatsapp_e164}
                </span>
                <span className="text-[11px] text-[#4c5866]">
                  {selectedEntry.same_as_phone ? 'Same as phone number' : 'Separate WhatsApp number'}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-[#f7f9fb] border border-[#edf1f7]">
                <span className="text-[10.5px] font-bold uppercase text-[#6c7a89] block">
                  Email Address
                </span>
                <span className="font-semibold text-[#161c22] mt-1 block">
                  {selectedEntry.email || 'Not provided'}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-[#f7f9fb] border border-[#edf1f7]">
                <span className="text-[10.5px] font-bold uppercase text-[#6c7a89] block">
                  NDPA Privacy Notice
                </span>
                <span className="font-mono font-semibold text-[#161c22] mt-1 block">
                  Version {selectedEntry.privacy_notice_version}
                </span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#f7f9fb] border border-[#edf1f7]">
              <span className="text-[10.5px] font-bold uppercase text-[#6c7a89] block mb-2">
                Products of Interest ({selectedEntry.products_of_interest.length})
              </span>
              <div className="flex flex-wrap gap-1.5">
                {selectedEntry.products_of_interest.map((p) => (
                  <span
                    key={p}
                    className="px-2.5 py-1 rounded-full bg-[#ebf5ff] border border-[#043e97]/20 text-[#043e97] text-xs font-bold"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#f7f9fb] border border-[#edf1f7] space-y-1.5 text-xs">
              <div>
                <span className="font-bold text-[#4c5866]">Source URL: </span>
                <span className="text-[#161c22] break-all">{selectedEntry.source_url || '—'}</span>
              </div>
              <div>
                <span className="font-bold text-[#4c5866]">UTM Params: </span>
                <span className="font-mono text-[#161c22]">
                  {selectedEntry.utm_params && Object.keys(selectedEntry.utm_params).length > 0
                    ? JSON.stringify(selectedEntry.utm_params)
                    : 'None'}
                </span>
              </div>
              <div>
                <span className="font-bold text-[#4c5866]">IP Address: </span>
                <span className="font-mono text-[#161c22]">{selectedEntry.ip_address || '—'}</span>
              </div>
              <div>
                <span className="font-bold text-[#4c5866]">Created At (UTC): </span>
                <span className="font-mono text-[#161c22]">{selectedEntry.created_at || '—'}</span>
              </div>
              <div>
                <span className="font-bold text-[#4c5866]">Last Updated (UTC): </span>
                <span className="font-mono text-[#161c22]">{selectedEntry.updated_at || '—'}</span>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#edf1f7]">
              <a
                href={`https://wa.me/${selectedEntry.whatsapp_e164.replace(/\D/g, '')}?text=${encodeURIComponent(
                  `Hello ${selectedEntry.full_name}, thank you for joining the AXOORA Early Access Waitlist!`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-[#00DF8F] hover:bg-[#00c57d] text-[#003825] text-xs font-bold inline-flex items-center gap-1.5"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Message on WhatsApp</span>
              </a>

              {selectedEntry.email && (
                <a
                  href={`mailto:${selectedEntry.email}`}
                  className="px-4 py-2 rounded-xl bg-[#043e97] hover:bg-[#0976da] text-white text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Send Email</span>
                </a>
              )}

              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(selectedEntry.phone_e164);
                  onShowToast?.(`Copied ${selectedEntry.phone_e164}`);
                }}
                className="px-3.5 py-2 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] text-[#161c22] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Phone</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
