'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  BookOpen,
  Mail,
  Plus,
  Trash2,
  Download,
  RefreshCw,
  Edit3,
  Search,
} from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { API_BASE_URL } from '../lib/api';
import { contentApi } from '../lib/teamApi';
import { JournalArticle } from '../types';

interface NewsletterSub {
  id: string;
  email: string;
  name: string;
  source: string;
  is_active: boolean;
  created_at?: string | null;
}

interface BlogNewsletterAdminTabProps {
  onShowToast?: (msg: string) => void;
}

const BLOG_CATEGORIES = ['Engineering', 'Business', 'Technology', 'Guides', 'Product Updates'];

export const BlogNewsletterAdminTab: React.FC<BlogNewsletterAdminTabProps> = ({
  onShowToast,
}) => {
  const { articles, addArticle, updateArticle, deleteArticle } = useCms();
  const [subTab, setSubTab] = useState<'blog' | 'newsletter'>('blog');

  // Blog form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Product Updates');
  const [author, setAuthor] = useState('Axoora Editorial');
  const [readTime, setReadTime] = useState('4 min read');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [savingBlog, setSavingBlog] = useState(false);

  // Newsletter state
  const [subscribers, setSubscribers] = useState<NewsletterSub[]>([]);
  const [loadingSubs, setLoadingSubs] = useState(false);
  const [subSearch, setSubSearch] = useState('');

  const loadSubscribers = useCallback(async () => {
    setLoadingSubs(true);
    try {
      const q = subSearch.trim() ? `?search=${encodeURIComponent(subSearch.trim())}` : '';
      const res = await fetch(`${API_BASE_URL}/api/v1/content/newsletter/${q}`, {
        credentials: 'include',
      });
      if (res.ok) {
        const data = await res.json();
        setSubscribers(Array.isArray(data.results) ? data.results : []);
      }
    } catch {
      // Backend offline
    } finally {
      setLoadingSubs(false);
    }
  }, [subSearch]);

  useEffect(() => {
    if (subTab === 'newsletter') {
      loadSubscribers();
    }
  }, [subTab, loadSubscribers]);

  const resetBlogForm = () => {
    setEditingId(null);
    setTitle('');
    setCategory('Product Updates');
    setAuthor('Axoora Editorial');
    setReadTime('4 min read');
    setSummary('');
    setContent('');
  };

  const handleEditBlog = (art: JournalArticle) => {
    setEditingId(art.id);
    setTitle(art.title);
    setCategory(art.category || 'Product Updates');
    setAuthor(art.author || 'Axoora Editorial');
    setReadTime(art.readTime || '4 min read');
    setSummary(art.summary || '');
    setContent(art.content || '');
  };

  const handleSaveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) return;
    setSavingBlog(true);

    const todayLabel = new Date().toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric',
    });

    try {
      if (editingId) {
        updateArticle(editingId, {
          title: title.trim(),
          category,
          author: author.trim() || 'Axoora Editorial',
          readTime: readTime.trim() || '4 min read',
          summary: summary.trim(),
          content: content.trim(),
        });
        await contentApi
          .updateArticle(editingId, {
            title: title.trim(),
            category,
            author: author.trim() || 'Axoora Editorial',
            read_time: readTime.trim() || '4 min read',
            summary: summary.trim(),
            content: content.trim(),
          })
          .catch(() => {});
        onShowToast?.(`Updated blog post "${title.trim()}".`);
      } else {
        const createdRes = await contentApi
          .createArticle({
            title: title.trim(),
            category,
            author: author.trim() || 'Axoora Editorial',
            read_time: readTime.trim() || '4 min read',
            published_date: todayLabel,
            summary: summary.trim(),
            content: content.trim(),
            is_published: true,
          })
          .catch(() => null);

        addArticle({
          id: createdRes?.data?.slug || createdRes?.data?.id || `art-${Date.now()}`,
          title: title.trim(),
          category,
          author: author.trim() || 'Axoora Editorial',
          readTime: readTime.trim() || '4 min read',
          date: todayLabel,
          summary: summary.trim(),
          content: content.trim(),
        });
        onShowToast?.(`Published blog post "${title.trim()}" to /journal!`);
      }
      resetBlogForm();
    } finally {
      setSavingBlog(false);
    }
  };

  const handleDeleteBlog = async (art: JournalArticle) => {
    deleteArticle(art.id);
    await contentApi.deleteArticle(art.id).catch(() => {});
    onShowToast?.(`Deleted blog post "${art.title}".`);
  };

  const handleToggleSubscriber = async (sub: NewsletterSub) => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/v1/content/newsletter/${sub.id}/`, {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is_active: !sub.is_active }),
      });
      if (res.ok) {
        const d = await res.json();
        setSubscribers((prev) => prev.map((s) => (s.id === sub.id ? d.data : s)));
        onShowToast?.(d.data.is_active ? 'Subscriber reactivated.' : 'Subscriber paused.');
      }
    } catch {
      onShowToast?.('Failed to update subscriber.');
    }
  };

  const handleDeleteSubscriber = async (sub: NewsletterSub) => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/v1/content/newsletter/${sub.id}/`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (res.ok) {
        setSubscribers((prev) => prev.filter((s) => s.id !== sub.id));
        onShowToast?.(`Removed ${sub.email}.`);
      }
    } catch {
      onShowToast?.('Failed to remove subscriber.');
    }
  };

  return (
    <div className="space-y-5">
      {/* Sub-tab Switcher */}
      <div className="bg-white border border-[#dde3ea] rounded-2xl p-4 shadow-2xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSubTab('blog')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition cursor-pointer ${
              subTab === 'blog'
                ? 'bg-[#043e97] text-white shadow-xs'
                : 'bg-[#f7f9fb] text-[#4c5866] hover:text-[#161c22]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Blog Posts ({articles.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('newsletter')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition cursor-pointer ${
              subTab === 'newsletter'
                ? 'bg-[#043e97] text-white shadow-xs'
                : 'bg-[#f7f9fb] text-[#4c5866] hover:text-[#161c22]'
            }`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Newsletter Subscribers ({subscribers.length})</span>
          </button>
        </div>

        {subTab === 'newsletter' && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={loadSubscribers}
              className="px-3 py-2 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] text-xs font-semibold text-[#4c5866] hover:text-[#161c22] flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingSubs ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <a
              href={`${API_BASE_URL}/api/v1/content/newsletter/export-csv/`}
              download="axoora-newsletter-subscribers.csv"
              className="px-4 py-2 rounded-xl bg-[#043e97] hover:bg-[#0976da] text-white text-xs font-bold flex items-center gap-1.5 transition"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </a>
          </div>
        )}
      </div>

      {subTab === 'blog' ? (
        <div className="space-y-5">
          {/* Publish / Edit Blog Form */}
          <form
            onSubmit={handleSaveBlog}
            className="bg-white border border-[#dde3ea] rounded-2xl p-6 shadow-2xs space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#161c22]">
                {editingId ? 'Edit Blog Post' : 'Publish New Blog Post'}
              </h3>
              {editingId && (
                <button
                  type="button"
                  onClick={resetBlogForm}
                  className="text-xs font-semibold text-[#4c5866] hover:text-[#161c22] cursor-pointer"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-[#161c22] mb-1">Article Title *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., How Axoora Lifestyle Makes Travel & Event Payments Effortless"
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
                  {BLOG_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#161c22] mb-1">Author</label>
                <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] text-sm text-[#161c22] outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#161c22] mb-1">Read Time</label>
                <input
                  type="text"
                  value={readTime}
                  onChange={(e) => setReadTime(e.target.value)}
                  placeholder="4 min read"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] text-sm text-[#161c22] outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#161c22] mb-1">Short Summary *</label>
              <textarea
                rows={2}
                required
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="1–2 sentence preview shown on the /journal blog card..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] focus:border-[#0976da] text-sm text-[#161c22] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#161c22] mb-1">Full Article Body</label>
              <textarea
                rows={5}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write the full blog post content here..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] focus:border-[#0976da] text-sm text-[#161c22] outline-none resize-y"
              />
            </div>

            <button
              type="submit"
              disabled={savingBlog}
              className="px-5 py-2.5 rounded-xl bg-[#043e97] hover:bg-[#0976da] text-white text-xs font-bold flex items-center gap-2 transition cursor-pointer disabled:opacity-60"
            >
              <Plus className="w-4 h-4" />
              <span>{savingBlog ? 'Saving...' : editingId ? 'Update Blog Post' : 'Publish to Blog (/journal)'}</span>
            </button>
          </form>

          {/* Published Articles List */}
          <div className="bg-white border border-[#dde3ea] rounded-2xl p-6 shadow-2xs space-y-3">
            <h3 className="text-base font-bold text-[#161c22]">
              Live Blog Articles ({articles.length})
            </h3>
            <div className="space-y-3">
              {articles.map((art) => (
                <div
                  key={art.id}
                  className="p-4 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                >
                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-[#161c22]">{art.title}</span>
                      <span className="px-2 py-0.5 rounded-full bg-[#ebf5ff] text-[#043e97] text-[10px] font-bold">
                        {art.category}
                      </span>
                    </div>
                    <p className="text-xs text-[#4c5866] line-clamp-2">{art.summary}</p>
                    <p className="text-[11px] text-[#6c7a89]">
                      {art.author} · {art.date} · {art.readTime}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleEditBlog(art)}
                      className="px-2.5 py-1.5 rounded-lg bg-white border border-[#dde3ea] text-[#043e97] hover:bg-[#ebf5ff] text-xs font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteBlog(art)}
                      className="p-1.5 rounded-lg bg-white border border-[#dde3ea] text-[#c5221f] hover:bg-[#fce8e6] cursor-pointer"
                      title="Delete post"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-white border border-[#dde3ea] rounded-2xl p-4 shadow-2xs relative">
            <Search className="w-4 h-4 text-[#8492a6] absolute left-7 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={subSearch}
              onChange={(e) => setSubSearch(e.target.value)}
              placeholder="Search subscribers by email or source..."
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] focus:border-[#0976da] text-sm text-[#161c22] outline-none"
            />
          </div>

          <div className="bg-white border border-[#dde3ea] rounded-2xl overflow-hidden shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#f7f9fb] border-b border-[#dde3ea] text-[#4c5866] uppercase tracking-wider text-[10.5px]">
                  <tr>
                    <th className="px-4 py-3 font-bold">Email</th>
                    <th className="px-4 py-3 font-bold">Source</th>
                    <th className="px-4 py-3 font-bold">Status</th>
                    <th className="px-4 py-3 font-bold">Subscribed</th>
                    <th className="px-4 py-3 font-bold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#edf1f7]">
                  {subscribers.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-4 py-8 text-center text-[#6c7a89]">
                        {loadingSubs
                          ? 'Loading newsletter subscribers...'
                          : 'No newsletter subscribers yet.'}
                      </td>
                    </tr>
                  ) : (
                    subscribers.map((sub) => (
                      <tr key={sub.id} className="hover:bg-[#f7f9fb]/70">
                        <td className="px-4 py-3 font-bold text-[#161c22]">{sub.email}</td>
                        <td className="px-4 py-3 text-[#4c5866]">{sub.source}</td>
                        <td className="px-4 py-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10.5px] font-bold ${
                              sub.is_active
                                ? 'bg-[#e6f4ea] text-[#137333]'
                                : 'bg-[#f1f5f9] text-[#64748b]'
                            }`}
                          >
                            {sub.is_active ? 'Active' : 'Paused'}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-[#6c7a89]">
                          {sub.created_at ? new Date(sub.created_at).toLocaleDateString() : '—'}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleToggleSubscriber(sub)}
                              className="px-2.5 py-1 rounded-lg bg-[#f7f9fb] border border-[#dde3ea] text-[#161c22] hover:border-[#0976da] text-[11px] font-semibold cursor-pointer"
                            >
                              {sub.is_active ? 'Pause' : 'Activate'}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteSubscriber(sub)}
                              className="p-1.5 rounded-lg bg-white border border-[#dde3ea] text-[#c5221f] hover:bg-[#fce8e6] cursor-pointer"
                              title="Remove subscriber"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
