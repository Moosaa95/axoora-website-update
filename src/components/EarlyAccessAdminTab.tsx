'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Download, RefreshCw, Search, Users } from 'lucide-react';
import { API_BASE_URL } from '../lib/api';
import { EARLY_ACCESS_PRODUCTS } from './EarlyAccessWaitlistSection';

interface EarlyAccessEntry {
  id: string;
  full_name: string;
  phone_e164: string;
  whatsapp_e164: string;
  same_as_phone: boolean;
  products_of_interest: string[];
  privacy_notice_version: string;
  source_url: string;
  utm_params?: Record<string, string>;
  created_at?: string | null;
  updated_at?: string | null;
}

interface EarlyAccessAdminTabProps {
  onShowToast?: (msg: string) => void;
}

export const EarlyAccessAdminTab: React.FC<EarlyAccessAdminTabProps> = ({ onShowToast }) => {
  const [entries, setEntries] = useState<EarlyAccessEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [productFilter, setProductFilter] = useState<string>('');
  const [search, setSearch] = useState<string>('');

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
          {EARLY_ACCESS_PRODUCTS.map((prod) => (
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
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edf1f7]">
              {entries.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-[#6c7a89]">
                    {loading
                      ? 'Loading waitlist registrations...'
                      : 'No Early Access registrations match your filter yet.'}
                  </td>
                </tr>
              ) : (
                entries.map((entry) => (
                  <tr key={entry.id} className="hover:bg-[#f7f9fb]/70">
                    <td className="px-4 py-3 font-bold text-[#161c22]">{entry.full_name}</td>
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
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
