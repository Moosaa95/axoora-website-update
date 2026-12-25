'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { BookOpen, Plus, Trash2, CheckCircle2, AlertTriangle, Sparkles, RefreshCw } from 'lucide-react';
import {
  getKnowledgeDocuments,
  createKnowledgeDocument,
  updateKnowledgeDocument,
  deleteKnowledgeDocument,
  teachAIAnswer,
  getNeedsTrainingFeedback,
  type KnowledgeDocumentApi,
  type NeedsTrainingItemApi,
} from '../lib/api';

interface AIKnowledgeTrainingPanelProps {
  onShowToast?: (msg: string) => void;
}

const CATEGORIES = [
  { value: 'general', label: 'General' },
  { value: 'products', label: 'Products & Features' },
  { value: 'fees', label: 'Fees & Limits' },
  { value: 'security', label: 'Security & Compliance' },
  { value: 'business', label: 'Business & Financing' },
  { value: 'pos', label: 'POS & Aggregator' },
];

export const AIKnowledgeTrainingPanel: React.FC<AIKnowledgeTrainingPanelProps> = ({
  onShowToast,
}) => {
  const [docs, setDocs] = useState<KnowledgeDocumentApi[]>([]);
  const [needsTraining, setNeedsTraining] = useState<NeedsTrainingItemApi[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // New Knowledge Document form
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('general');
  const [content, setContent] = useState('');

  // Inline Teach AI state for a thumbs-down question
  const [teachingId, setTeachingId] = useState<string | null>(null);
  const [teachAnswer, setTeachAnswer] = useState('');

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [docsRes, fbRes] = await Promise.all([
        getKnowledgeDocuments(),
        getNeedsTrainingFeedback(),
      ]);
      setDocs(docsRes.results || []);
      setNeedsTraining(fbRes.results || []);
    } catch {
      // Backend offline
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleAddDoc = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    setSaving(true);
    try {
      const res = await createKnowledgeDocument({
        title: title.trim(),
        category,
        content: content.trim(),
      });
      if (res?.data) {
        setDocs((prev) => [res.data, ...prev]);
        setTitle('');
        setContent('');
        onShowToast?.(`Added "${res.data.title}" — Axoora AI now knows this live!`);
      }
    } catch {
      onShowToast?.('Could not save knowledge document.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (doc: KnowledgeDocumentApi) => {
    try {
      const res = await updateKnowledgeDocument(doc.id, { is_active: !doc.is_active });
      if (res?.data) {
        setDocs((prev) => prev.map((d) => (d.id === doc.id ? res.data : d)));
        onShowToast?.(res.data.is_active ? 'Playbook activated for AI.' : 'Playbook paused.');
      }
    } catch {
      onShowToast?.('Failed to update playbook status.');
    }
  };

  const handleDeleteDoc = async (doc: KnowledgeDocumentApi) => {
    try {
      await deleteKnowledgeDocument(doc.id);
      setDocs((prev) => prev.filter((d) => d.id !== doc.id));
      onShowToast?.(`Deleted "${doc.title}".`);
    } catch {
      onShowToast?.('Failed to delete playbook.');
    }
  };

  const handleTeachFromFeedback = async (item: NeedsTrainingItemApi) => {
    if (!teachAnswer.trim()) return;
    setSaving(true);
    try {
      await teachAIAnswer({
        question: item.question,
        answer: teachAnswer.trim(),
        category: 'general',
      });
      setTeachingId(null);
      setTeachAnswer('');
      onShowToast?.('Saved! Axoora AI will now use this verified answer.');
      await loadAll();
    } catch {
      onShowToast?.('Failed to save training answer.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Add New Knowledge Playbook / Company Update */}
      <form
        onSubmit={handleAddDoc}
        className="bg-white border border-[#dde3ea] rounded-2xl p-6 shadow-2xs space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0976da] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Teach Axoora AI Instantly (Live RAG)
            </span>
            <h3 className="text-base font-bold text-[#161c22] mt-0.5">
              Add Playbook, SOP, or Company Update
            </h3>
            <p className="text-xs text-[#4c5866] mt-0.5">
              Anything added here is automatically indexed and searched by Axoora AI on every customer chat — zero code or retraining required.
            </p>
          </div>
          <button
            type="button"
            onClick={loadAll}
            className="px-3 py-1.5 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] text-xs font-semibold text-[#4c5866] hover:text-[#161c22] flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-[#161c22] mb-1">
              Playbook / Topic Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., How Solar & Hybrid Energy Asset Financing Works"
              required
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] focus:border-[#0976da] text-sm text-[#161c22] outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#161c22] mb-1">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] focus:border-[#0976da] text-sm text-[#161c22] outline-none"
            >
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#161c22] mb-1">
            Verified Knowledge Content (Markdown or Plain Text)
          </label>
          <textarea
            rows={4}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Paste exact facts, troubleshooting steps, eligibility rules, or product updates..."
            required
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] focus:border-[#0976da] text-sm text-[#161c22] outline-none resize-y"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="px-5 py-2.5 rounded-xl bg-[#043e97] hover:bg-[#0976da] text-white text-xs font-bold flex items-center gap-2 transition cursor-pointer disabled:opacity-60"
        >
          <Plus className="w-4 h-4" />
          <span>{saving ? 'Indexing...' : 'Save & Index for Axoora AI'}</span>
        </button>
      </form>

      {/* Needs Training Queue (Thumbs-Down Feedback) */}
      <div className="bg-white border border-[#dde3ea] rounded-2xl p-6 shadow-2xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#b06000] flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5" />
              Needs Training Queue ({needsTraining.length})
            </span>
            <h3 className="text-base font-bold text-[#161c22] mt-0.5">
              Customer Questions Rated 👎
            </h3>
          </div>
        </div>

        {needsTraining.length === 0 ? (
          <div className="p-4 rounded-xl bg-[#f7f9fb] border border-[#edf1f7] text-xs text-[#4c5866] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#137333]" />
            <span>No thumbs-down AI replies right now. Customers are happy with Axoora AI!</span>
          </div>
        ) : (
          <div className="space-y-3">
            {needsTraining.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#161c22]">
                    Q: {item.question}
                  </span>
                  <span className="text-[11px] font-semibold text-[#6c7a89]">
                    Ticket #{item.ticket_code}
                  </span>
                </div>
                <p className="text-xs text-[#4c5866]">
                  <strong>AI replied:</strong> {item.ai_reply}
                </p>

                {teachingId === item.id ? (
                  <div className="pt-2 space-y-2">
                    <textarea
                      rows={3}
                      value={teachAnswer}
                      onChange={(e) => setTeachAnswer(e.target.value)}
                      placeholder="Write the ideal verified answer Axoora AI should give next time..."
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#0976da] text-xs text-[#161c22] outline-none"
                    />
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={saving}
                        onClick={() => handleTeachFromFeedback(item)}
                        className="px-3.5 py-1.5 rounded-lg bg-[#043e97] text-white text-xs font-bold cursor-pointer"
                      >
                        {saving ? 'Saving...' : 'Save & Teach AI'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setTeachingId(null);
                          setTeachAnswer('');
                        }}
                        className="px-3 py-1.5 rounded-lg bg-white border border-[#dde3ea] text-xs font-semibold text-[#4c5866] cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setTeachingId(item.id);
                      setTeachAnswer('');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#ebf5ff] hover:bg-[#043e97] text-[#043e97] hover:text-white text-xs font-bold transition cursor-pointer"
                  >
                    Teach AI Better Answer →
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Indexed Knowledge Playbooks List */}
      <div className="bg-white border border-[#dde3ea] rounded-2xl p-6 shadow-2xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0976da] flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              Active Knowledge Playbooks ({docs.length})
            </span>
            <h3 className="text-base font-bold text-[#161c22] mt-0.5">
              Everything Axoora AI Knows
            </h3>
          </div>
        </div>

        {docs.length === 0 ? (
          <div className="p-4 rounded-xl bg-[#f7f9fb] border border-[#edf1f7] text-xs text-[#4c5866]">
            No custom playbooks added yet. Axoora AI is already reading your 10 official FAQs, live fees, and announcements automatically. Add your first SOP or update above!
          </div>
        ) : (
          <div className="space-y-3">
            {docs.map((doc) => (
              <div
                key={doc.id}
                className="p-4 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] flex flex-col sm:flex-row sm:items-start justify-between gap-3"
              >
                <div className="space-y-1 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-[#161c22]">{doc.title}</span>
                    <span className="px-2 py-0.5 rounded-full bg-[#ebf5ff] text-[#043e97] text-[10px] font-bold uppercase">
                      {doc.category}
                    </span>
                    <span className="text-[10px] font-semibold text-[#6c7a89]">
                      {doc.chunks_count} chunk{doc.chunks_count === 1 ? '' : 's'}
                    </span>
                  </div>
                  <p className="text-xs text-[#4c5866] whitespace-pre-line line-clamp-3">
                    {doc.content}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleToggleActive(doc)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer border ${
                      doc.is_active
                        ? 'bg-[#e6f4ea] text-[#137333] border-[#b7e1c4]'
                        : 'bg-white text-[#64748b] border-[#dde3ea]'
                    }`}
                  >
                    {doc.is_active ? 'Active' : 'Paused'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteDoc(doc)}
                    className="p-1.5 rounded-lg bg-white border border-[#dde3ea] text-[#c5221f] hover:bg-[#fce8e6] transition cursor-pointer"
                    title="Delete playbook"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
