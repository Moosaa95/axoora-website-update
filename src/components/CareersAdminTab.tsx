'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  Briefcase,
  Plus,
  RefreshCw,
  Search,
  Edit3,
  Trash2,
  ExternalLink,
  MapPin,
  Clock,
  CheckCircle2,
  PauseCircle,
  X,
  Save,
  Loader2,
} from 'lucide-react';
import { API_BASE_URL } from '../lib/api';
import { useCms } from '../context/CmsContext';
import { DEFAULT_SITE_SETTINGS } from '../store/slices/contentSlice';

export interface CareerJobRecord {
  id: string;
  title: string;
  department: string;
  location: string;
  employment_type: string;
  description: string;
  requirements: string;
  apply_email: string;
  apply_url: string;
  is_active: boolean;
  order: number;
  created_at?: string | null;
  updated_at?: string | null;
}

const DEPARTMENT_SUGGESTIONS = [
  'Core Platform',
  'Engineering',
  'Agency Banking',
  'Customer Support',
  'Compliance & Risk',
  'Product & Design',
  'Growth & Marketing',
  'Finance & Operations',
];

const EMPLOYMENT_TYPES = ['Full-time', 'Part-time', 'Contract', 'Hybrid', 'Remote', 'Internship'];

interface CareersAdminTabProps {
  onShowToast?: (msg: string) => void;
}

const EMPTY_JOB_DRAFT = {
  title: '',
  department: 'Core Platform',
  location: 'Abuja (Maitama) / Hybrid',
  employment_type: 'Full-time',
  description: '',
  requirements: '',
  apply_email: 'careers@axoora.ai',
  apply_url: '',
  is_active: true,
  order: 0,
};

export const CareersAdminTab: React.FC<CareersAdminTabProps> = ({ onShowToast }) => {
  const { hero, updateHero } = useCms();
  const [jobs, setJobs] = useState<CareerJobRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'paused'>('all');

  // Editable Careers Hero Copy
  const [careersHeadline, setCareersHeadline] = useState(
    hero.siteSettings?.careersHeadline || DEFAULT_SITE_SETTINGS.careersHeadline || 'Careers at Axoora'
  );
  const [careersIntro, setCareersIntro] = useState(
    hero.siteSettings?.careersIntro ||
      DEFAULT_SITE_SETTINGS.careersIntro ||
      "We're building the next generation of AI-powered personal, business, and agency banking for Nigeria and Africa. Join a high-trust team of builders, operators, and problem solvers creating financial tools people rely on every day."
  );

  useEffect(() => {
    if (hero.siteSettings?.careersHeadline) setCareersHeadline(hero.siteSettings.careersHeadline);
    if (hero.siteSettings?.careersIntro) setCareersIntro(hero.siteSettings.careersIntro);
  }, [hero.siteSettings?.careersHeadline, hero.siteSettings?.careersIntro]);

  const handleSaveCareersCopy = () => {
    const mergedSettings = {
      ...DEFAULT_SITE_SETTINGS,
      ...(hero.siteSettings || {}),
      careersHeadline: careersHeadline.trim() || 'Careers at Axoora',
      careersIntro: careersIntro.trim(),
    };
    updateHero({ siteSettings: mergedSettings });
    onShowToast?.('Careers page headline & intro saved live!');
  };

  const [modalOpen, setModalOpen] = useState(false);
  const [editingJobId, setEditingJobId] = useState<string | null>(null);
  const [draft, setDraft] = useState(EMPTY_JOB_DRAFT);
  const [saving, setSaving] = useState(false);

  const loadJobs = useCallback(async (retry = true) => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/v1/content/careers/`, {
        credentials: 'include',
        cache: 'no-store',
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setJobs(Array.isArray(data.results) ? data.results : []);
    } catch {
      if (retry) {
        // Render dev backend may be waking from sleep; retry once after 3s
        setTimeout(() => loadJobs(false), 3000);
        return;
      }
      onShowToast?.('Could not reach backend to load career openings. Click Refresh once server wakes.');
    } finally {
      setLoading(false);
    }
  }, [onShowToast]);

  useEffect(() => {
    loadJobs();
  }, [loadJobs]);

  const openCreateModal = () => {
    setEditingJobId(null);
    setDraft({ ...EMPTY_JOB_DRAFT, order: jobs.length + 1 });
    setModalOpen(true);
  };

  const openEditModal = (job: CareerJobRecord) => {
    setEditingJobId(job.id);
    setDraft({
      title: job.title,
      department: job.department,
      location: job.location,
      employment_type: job.employment_type || 'Full-time',
      description: job.description,
      requirements: job.requirements || '',
      apply_email: job.apply_email || 'careers@axoora.ai',
      apply_url: job.apply_url || '',
      is_active: job.is_active,
      order: job.order ?? 0,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.title.trim() || !draft.description.trim()) {
      onShowToast?.('Job title and description are required.');
      return;
    }
    setSaving(true);
    try {
      const url = editingJobId
        ? `${API_BASE_URL}/api/v1/content/careers/${editingJobId}/`
        : `${API_BASE_URL}/api/v1/content/careers/`;
      const method = editingJobId ? 'PATCH' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(draft),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        onShowToast?.(data.error || 'Could not save job opening.');
        return;
      }
      onShowToast?.(editingJobId ? 'Job opening updated!' : 'New job opening published!');
      setModalOpen(false);
      await loadJobs();
    } catch {
      onShowToast?.('Network error saving job opening.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (job: CareerJobRecord) => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/v1/content/careers/${job.id}/`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ is_active: !job.is_active }),
      });
      if (!res.ok) throw new Error('Toggle failed');
      setJobs((prev) =>
        prev.map((item) => (item.id === job.id ? { ...item, is_active: !item.is_active } : item))
      );
      onShowToast?.(job.is_active ? `Paused "${job.title}"` : `Re-opened "${job.title}"`);
    } catch {
      onShowToast?.('Could not update job status.');
    }
  };

  const handleDelete = async (job: CareerJobRecord) => {
    if (!window.confirm(`Delete "${job.title}" from Careers? This cannot be undone.`)) return;
    try {
      const res = await fetch(`${API_BASE_URL}/api/v1/content/careers/${job.id}/`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Delete failed');
      setJobs((prev) => prev.filter((item) => item.id !== job.id));
      onShowToast?.(`Removed "${job.title}"`);
    } catch {
      onShowToast?.('Could not delete job opening.');
    }
  };

  const activeCount = jobs.filter((j) => j.is_active).length;
  const pausedCount = jobs.length - activeCount;

  const filteredJobs = jobs.filter((job) => {
    if (statusFilter === 'active' && !job.is_active) return false;
    if (statusFilter === 'paused' && job.is_active) return false;
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      const hay = `${job.title} ${job.department} ${job.location} ${job.employment_type} ${job.description}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white border border-[#dde3ea] rounded-2xl p-6 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#0976da] flex items-center gap-1.5">
            <Briefcase className="w-3.5 h-3.5" />
            Careers &amp; Hiring CMS
          </span>
          <h2 className="text-xl font-bold text-[#161c22] mt-0.5">
            Job Openings ({activeCount} Open · {pausedCount} Paused)
          </h2>
          <p className="text-xs text-[#4c5866] mt-0.5">
            Add, edit, pause, or remove roles displayed live on <code className="font-mono text-[#043e97]">/careers</code>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href="/careers"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] text-xs font-semibold text-[#4c5866] hover:text-[#161c22] flex items-center gap-1.5"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View /careers</span>
          </a>

          <button
            type="button"
            onClick={() => loadJobs(false)}
            className="px-3.5 py-2 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] text-xs font-semibold text-[#4c5866] hover:text-[#161c22] flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>

          <button
            type="button"
            onClick={openCreateModal}
            className="px-4 py-2 rounded-xl bg-[#043e97] hover:bg-[#0976da] text-white text-xs font-bold flex items-center gap-1.5 transition shadow-xs cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add New Job</span>
          </button>
        </div>
      </div>

      {/* Editable Careers Page Intro Copy */}
      <div className="bg-white border border-[#dde3ea] rounded-2xl p-5 shadow-2xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0976da]">
              Careers Page Intro Copy
            </span>
            <p className="text-xs text-[#4c5866]">
              Edit the headline and introductory paragraph shown at the top of <code className="font-mono text-[#043e97]">/careers</code>.
            </p>
          </div>
          <button
            type="button"
            onClick={handleSaveCareersCopy}
            className="px-3.5 py-1.5 rounded-xl bg-[#043e97] hover:bg-[#0976da] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs shrink-0 self-start sm:self-auto"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Copy</span>
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label className="block text-[11px] font-bold text-[#161c22] mb-1">Page Headline</label>
            <input
              type="text"
              value={careersHeadline}
              onChange={(e) => setCareersHeadline(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] focus:border-[#0976da] text-xs text-[#161c22] outline-none"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-[11px] font-bold text-[#161c22] mb-1">Intro Paragraph</label>
            <textarea
              rows={2}
              value={careersIntro}
              onChange={(e) => setCareersIntro(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] focus:border-[#0976da] text-xs text-[#161c22] outline-none leading-relaxed"
            />
          </div>
        </div>
      </div>

      {/* Search & Status Filters */}
      <div className="bg-white border border-[#dde3ea] rounded-2xl p-4 shadow-2xs flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#8492a6] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by job title, department, or location..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] focus:border-[#0976da] text-sm text-[#161c22] outline-none"
          />
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {(['all', 'active', 'paused'] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition cursor-pointer border capitalize ${
                statusFilter === st
                  ? 'bg-[#043e97] text-white border-[#043e97]'
                  : 'bg-[#f7f9fb] text-[#4c5866] border-[#dde3ea] hover:text-[#161c22]'
              }`}
            >
              {st === 'all' ? `All (${jobs.length})` : st === 'active' ? `Open (${activeCount})` : `Paused (${pausedCount})`}
            </button>
          ))}
        </div>
      </div>

      {/* Jobs List */}
      <div className="space-y-3">
        {loading && jobs.length === 0 ? (
          <div className="bg-white border border-[#dde3ea] rounded-2xl p-8 text-center text-xs text-[#6c7a89]">
            Loading job openings...
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className="bg-white border border-[#dde3ea] rounded-2xl p-10 text-center space-y-3">
            <p className="text-sm font-semibold text-[#161c22]">No job openings match your filter.</p>
            <button
              type="button"
              onClick={openCreateModal}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#043e97] text-white text-xs font-bold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Create First Job Opening</span>
            </button>
          </div>
        ) : (
          filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white border border-[#dde3ea] rounded-2xl p-5 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:border-[#0976da]/40 transition"
            >
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                      job.is_active
                        ? 'bg-[#e6f4ea] text-[#137333]'
                        : 'bg-[#f1f5f9] text-[#64748b]'
                    }`}
                  >
                    {job.is_active ? (
                      <>
                        <CheckCircle2 className="w-3 h-3" /> Open
                      </>
                    ) : (
                      <>
                        <PauseCircle className="w-3 h-3" /> Paused
                      </>
                    )}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#ebf5ff] text-[#043e97] text-[11px] font-bold">
                    {job.department}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-[#4c5866]">
                    <MapPin className="w-3 h-3" /> {job.location}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-[#4c5866]">
                    <Clock className="w-3 h-3" /> {job.employment_type}
                  </span>
                </div>

                <h3 className="text-base font-bold text-[#161c22]">{job.title}</h3>
                <p className="text-xs text-[#4c5866] line-clamp-2 max-w-3xl leading-relaxed">
                  {job.description}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleToggleActive(job)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                    job.is_active
                      ? 'bg-[#f7f9fb] border-[#dde3ea] text-[#4c5866] hover:text-[#161c22]'
                      : 'bg-[#e6f4ea] border-[#b7dfc4] text-[#137333]'
                  }`}
                >
                  {job.is_active ? 'Pause' : 'Publish'}
                </button>
                <button
                  type="button"
                  onClick={() => openEditModal(job)}
                  className="px-3 py-1.5 rounded-xl bg-[#ebf5ff] hover:bg-[#043e97] text-[#043e97] hover:text-white text-xs font-bold flex items-center gap-1 transition cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(job)}
                  className="p-2 rounded-xl bg-[#fce8e6] hover:bg-[#c5221f] text-[#c5221f] hover:text-white transition cursor-pointer"
                  aria-label={`Delete ${job.title}`}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-white border border-[#dde3ea] rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-[#f7f9fb] border-b border-[#dde3ea] flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-[#161c22]">
                  {editingJobId ? 'Edit Job Opening' : 'Create New Job Opening'}
                </h3>
                <p className="text-xs text-[#4c5866]">
                  Changes appear immediately on the public /careers page when status is Open.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-[#e2e8f0] text-[#4c5866] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              <div>
                <label className="block text-xs font-bold text-[#161c22] mb-1">
                  Job Title <span className="text-[#0976da]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={draft.title}
                  onChange={(e) => setDraft((p) => ({ ...p, title: e.target.value }))}
                  placeholder="e.g. Senior Backend Engineer (Django / Go)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] focus:border-[#0976da] text-sm text-[#161c22] outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#161c22] mb-1">Department / Team</label>
                  <input
                    type="text"
                    list="axoora-departments"
                    value={draft.department}
                    onChange={(e) => setDraft((p) => ({ ...p, department: e.target.value }))}
                    placeholder="Core Platform"
                    className="w-full px-3 py-2 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] focus:border-[#0976da] text-xs text-[#161c22] outline-none"
                  />
                  <datalist id="axoora-departments">
                    {DEPARTMENT_SUGGESTIONS.map((d) => (
                      <option key={d} value={d} />
                    ))}
                  </datalist>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#161c22] mb-1">Location</label>
                  <input
                    type="text"
                    value={draft.location}
                    onChange={(e) => setDraft((p) => ({ ...p, location: e.target.value }))}
                    placeholder="Abuja (Maitama) / Hybrid"
                    className="w-full px-3 py-2 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] focus:border-[#0976da] text-xs text-[#161c22] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#161c22] mb-1">Employment Type</label>
                  <select
                    value={draft.employment_type}
                    onChange={(e) => setDraft((p) => ({ ...p, employment_type: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] focus:border-[#0976da] text-xs text-[#161c22] outline-none"
                  >
                    {EMPLOYMENT_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#161c22] mb-1">
                  Role Description <span className="text-[#0976da]">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  value={draft.description}
                  onChange={(e) => setDraft((p) => ({ ...p, description: e.target.value }))}
                  placeholder="Describe what this person will own and build at Axoora..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] focus:border-[#0976da] text-xs text-[#161c22] outline-none leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#161c22] mb-1">
                  Key Requirements (optional · one per line)
                </label>
                <textarea
                  rows={3}
                  value={draft.requirements}
                  onChange={(e) => setDraft((p) => ({ ...p, requirements: e.target.value }))}
                  placeholder={'3+ years experience in Nigerian fintech or payments\nStrong TypeScript or Python skills'}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] focus:border-[#0976da] text-xs text-[#161c22] outline-none leading-relaxed"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#161c22] mb-1">Application Email</label>
                  <input
                    type="email"
                    value={draft.apply_email}
                    onChange={(e) => setDraft((p) => ({ ...p, apply_email: e.target.value }))}
                    placeholder="careers@axoora.ai"
                    className="w-full px-3 py-2 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] focus:border-[#0976da] text-xs text-[#161c22] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#161c22] mb-1">
                    External Apply Link (optional)
                  </label>
                  <input
                    type="url"
                    value={draft.apply_url}
                    onChange={(e) => setDraft((p) => ({ ...p, apply_url: e.target.value }))}
                    placeholder="https://forms.gle/... or Ashby / Lever link"
                    className="w-full px-3 py-2 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] focus:border-[#0976da] text-xs text-[#161c22] outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#edf1f7]">
                <label className="inline-flex items-center gap-2 text-xs font-bold text-[#161c22] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draft.is_active}
                    onChange={(e) => setDraft((p) => ({ ...p, is_active: e.target.checked }))}
                    className="w-4 h-4 accent-[#043e97] rounded"
                  />
                  <span>Publish immediately on /careers</span>
                </label>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] text-xs font-semibold text-[#4c5866] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-5 py-2 rounded-xl bg-[#043e97] hover:bg-[#0976da] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                    <span>{saving ? 'Saving...' : editingJobId ? 'Save Changes' : 'Publish Role'}</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
