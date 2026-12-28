'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  Mail,
  Plus,
  Sparkles,
  Trash2,
  CheckCircle2,
  Send,
  Eye,
  FilePlus2,
  RefreshCw,
} from 'lucide-react';
import { API_BASE_URL } from '../lib/api';

interface EmailTemplateItem {
  id: string;
  name: string;
  slug: string;
  trigger: 'waitlist_signup' | 'newsletter_welcome' | 'launch_announcement' | 'custom';
  subject: string;
  body: string;
  is_active: boolean;
  is_default_for_trigger: boolean;
  updated_at?: string | null;
}

const TRIGGER_LABELS: Record<string, string> = {
  waitlist_signup: 'Waitlist Signup Confirmation',
  newsletter_welcome: 'Newsletter Welcome',
  launch_announcement: 'Launch Announcement / Broadcast',
  custom: 'Custom / Unassigned',
};

const STARTER_PRESETS: Array<{
  label: string;
  name: string;
  trigger: EmailTemplateItem['trigger'];
  subject: string;
  body: string;
}> = [
  {
    label: 'Waitlist Confirmation',
    name: 'Waitlist Confirmation Email',
    trigger: 'waitlist_signup',
    subject: "You're on the AXOORA Early Access Waitlist!",
    body:
      "Hello {{full_name}},\n\nRegistration confirmed! Thank you for joining the AXOORA Early Access Waitlist.\n\nProducts you selected: {{products_of_interest}}\nPriority contact: {{whatsapp_e164}}\n\nYou will receive a priority notification via WhatsApp, SMS, and email when AXOORA's next-generation banking suite goes live.\n\nWarm regards,\nThe AXOORA Team",
  },
  {
    label: 'Newsletter Welcome',
    name: 'Newsletter Welcome Email',
    trigger: 'newsletter_welcome',
    subject: 'Welcome to the AXOORA Newsletter',
    body:
      "Hello {{full_name}},\n\nWelcome to the AXOORA Newsletter! Expect crisp updates on new releases, Sharia-compliant business finance, and smarter money habits.\n\nProtected under the Nigeria Data Protection Act (NDPA).\n\nWarm regards,\nAXOORA Financial Technologies Limited",
  },
  {
    label: 'Launch Broadcast',
    name: 'Next Release Launch Broadcast',
    trigger: 'launch_announcement',
    subject: 'AXOORA Next-Generation Banking Suite is Live!',
    body:
      "Hello {{full_name}},\n\nThe wait is over — AXOORA's latest release is live! As an early-access member interested in {{products_of_interest}}, you can jump in right now via the Apple App Store or Google Play.\n\nWarm regards,\nThe AXOORA Team",
  },
  {
    label: 'SME & Solar Follow-Up',
    name: 'Business & Solar Financing Follow-Up',
    trigger: 'custom',
    subject: 'Sharia-Compliant SME & Solar Financing with AXOORA Business',
    body:
      "Hello {{full_name}},\n\nThank you for your interest in {{products_of_interest}}. AXOORA Business structures SME working capital and solar/hybrid energy asset financing through the right Sharia-compliant investment vehicle with strictly zero compound interest.\n\nReply to this email or message +234 813 807 6729 on WhatsApp anytime.\n\nWarm regards,\nAXOORA Business Team",
  },
];

const MERGE_VARS = [
  '{{full_name}}',
  '{{products_of_interest}}',
  '{{phone_e164}}',
  '{{whatsapp_e164}}',
  '{{email}}',
];

function renderPreview(raw: string): string {
  return raw
    .replace(/\{\{full_name\}\}/g, 'Amina Abdullahi')
    .replace(/\{\{products_of_interest\}\}/g, 'Personal & Lifestyle Banking, Business Banking')
    .replace(/\{\{phone_e164\}\}/g, '+2348012345678')
    .replace(/\{\{whatsapp_e164\}\}/g, '+2348012345678')
    .replace(/\{\{email\}\}/g, 'amina@example.com');
}

interface EmailTemplatesAdminTabProps {
  onShowToast?: (msg: string) => void;
}

export const EmailTemplatesAdminTab: React.FC<EmailTemplatesAdminTabProps> = ({
  onShowToast,
}) => {
  const [templates, setTemplates] = useState<EmailTemplateItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Editor state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [trigger, setTrigger] = useState<EmailTemplateItem['trigger']>('waitlist_signup');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [isDefault, setIsDefault] = useState(true);

  // Test email
  const [testEmail, setTestEmail] = useState('');
  const [sendingTest, setSendingTest] = useState(false);

  const selectTemplate = (tpl: EmailTemplateItem) => {
    setEditingId(tpl.id);
    setName(tpl.name);
    setTrigger(tpl.trigger);
    setSubject(tpl.subject);
    setBody(tpl.body);
    setIsActive(tpl.is_active);
    setIsDefault(tpl.is_default_for_trigger);
  };

  const startBlankTemplate = () => {
    setEditingId(null);
    setName('');
    setTrigger('custom');
    setSubject('');
    setBody('');
    setIsActive(true);
    setIsDefault(false);
  };

  const applyPreset = (preset: (typeof STARTER_PRESETS)[number]) => {
    setEditingId(null);
    setName(preset.name);
    setTrigger(preset.trigger);
    setSubject(preset.subject);
    setBody(preset.body);
    setIsActive(true);
    setIsDefault(preset.trigger !== 'custom');
    onShowToast?.(`Loaded "${preset.label}" starter template — customize and save!`);
  };

  const loadTemplates = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/v1/content/email-templates/`, {
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Failed');
      const data = await res.json();
      const list: EmailTemplateItem[] = Array.isArray(data.results) ? data.results : [];
      setTemplates(list);
      if (list.length > 0 && !editingId) {
        selectTemplate(list[0]);
      }
    } catch {
      onShowToast?.('Could not load email templates from backend.');
    } finally {
      setLoading(false);
    }
  }, [editingId, onShowToast]);

  useEffect(() => {
    loadTemplates();
  }, [loadTemplates]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !subject.trim() || !body.trim()) {
      onShowToast?.('Please fill in template name, subject, and body.');
      return;
    }
    setSaving(true);
    try {
      const url = editingId
        ? `${API_BASE_URL}/api/v1/content/email-templates/${editingId}/`
        : `${API_BASE_URL}/api/v1/content/email-templates/`;
      const method = editingId ? 'PATCH' : 'POST';
      const res = await fetch(url, {
        method,
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          trigger,
          subject: subject.trim(),
          body: body.trim(),
          is_active: isActive,
          is_default_for_trigger: isDefault,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        onShowToast?.(data.error || 'Could not save template.');
        return;
      }
      onShowToast?.(
        editingId
          ? `Saved "${data.data.name}" (${TRIGGER_LABELS[data.data.trigger]}).`
          : `Created "${data.data.name}"!`
      );
      setEditingId(data.data.id);
      await loadTemplates();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (tpl: EmailTemplateItem) => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/v1/content/email-templates/${tpl.id}/`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (res.ok) {
        const remaining = templates.filter((t) => t.id !== tpl.id);
        setTemplates(remaining);
        if (editingId === tpl.id) {
          if (remaining[0]) selectTemplate(remaining[0]);
          else startBlankTemplate();
        }
        onShowToast?.(`Deleted "${tpl.name}".`);
      }
    } catch {
      onShowToast?.('Failed to delete template.');
    }
  };

  const handleSendTest = async () => {
    if (!editingId || !testEmail.trim()) {
      onShowToast?.('Save the template first and enter a test recipient email.');
      return;
    }
    setSendingTest(true);
    try {
      const res = await fetch(
        `${API_BASE_URL}/api/v1/content/email-templates/${editingId}/test-send/`,
        {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ to_email: testEmail.trim() }),
        }
      );
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        onShowToast?.(data.message || `Test email queued for ${testEmail.trim()}.`);
      } else {
        onShowToast?.(data.error || 'Could not queue test email.');
      }
    } finally {
      setSendingTest(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Top Action Bar */}
      <div className="bg-white border border-[#dde3ea] rounded-2xl p-5 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#0976da] flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5" />
            Automated Email Studio
          </span>
          <h2 className="text-xl font-bold text-[#161c22] mt-0.5">
            Email Templates &amp; Trigger Assignment
          </h2>
          <p className="text-xs text-[#4c5866] mt-0.5">
            Pick a starter template or create a blank one, then assign which template fires automatically for Waitlist signups, Newsletter welcomes, or Launch broadcasts.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={startBlankTemplate}
            className="px-3.5 py-2 rounded-xl bg-[#043e97] hover:bg-[#0976da] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer transition"
          >
            <FilePlus2 className="w-3.5 h-3.5" />
            <span>New Blank Template</span>
          </button>
          <button
            type="button"
            onClick={loadTemplates}
            className="px-3 py-2 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] text-xs font-semibold text-[#4c5866] hover:text-[#161c22] flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Quick Starter Presets Strip */}
      <div className="bg-white border border-[#dde3ea] rounded-2xl p-4 shadow-2xs flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#4c5866] flex items-center gap-1 mr-1">
          <Sparkles className="w-3.5 h-3.5 text-[#0976da]" />
          Start From Preset:
        </span>
        {STARTER_PRESETS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => applyPreset(preset)}
            className="px-3 py-1.5 rounded-full bg-[#ebf5ff] hover:bg-[#043e97] text-[#043e97] hover:text-white text-xs font-bold transition cursor-pointer"
          >
            + {preset.label}
          </button>
        ))}
      </div>

      {/* Main Split: Saved Templates List + Editor & Live Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Saved Templates List */}
        <div className="lg:col-span-4 space-y-2.5">
          {templates.map((tpl) => {
            const active = editingId === tpl.id;
            return (
              <div
                key={tpl.id}
                onClick={() => selectTemplate(tpl)}
                className={`p-4 rounded-2xl border transition cursor-pointer flex flex-col gap-2 ${
                  active
                    ? 'bg-[#ebf5ff] border-[#043e97] shadow-xs'
                    : 'bg-white border-[#dde3ea] hover:border-[#0976da]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-bold text-[#161c22] leading-snug">
                    {tpl.name}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(tpl);
                    }}
                    className="p-1 rounded-lg text-[#c5221f] hover:bg-[#fce8e6] cursor-pointer shrink-0"
                    title="Delete template"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded-full bg-white border border-[#dde3ea] text-[#043e97] text-[10px] font-bold">
                    {TRIGGER_LABELS[tpl.trigger] || tpl.trigger}
                  </span>
                  {tpl.is_default_for_trigger && tpl.is_active && (
                    <span className="px-2 py-0.5 rounded-full bg-[#e6f4ea] text-[#137333] text-[10px] font-bold flex items-center gap-0.5">
                      <CheckCircle2 className="w-2.5 h-2.5" />
                      Active Default
                    </span>
                  )}
                </div>

                <p className="text-xs text-[#4c5866] truncate">{tpl.subject}</p>
              </div>
            );
          })}
        </div>

        {/* Editor + Live Preview */}
        <div className="lg:col-span-8 space-y-5">
          <form
            onSubmit={handleSave}
            className="bg-white border border-[#dde3ea] rounded-2xl p-6 shadow-2xs space-y-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#161c22] mb-1">
                  Template Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Waitlist VIP Confirmation"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] focus:border-[#0976da] text-sm text-[#161c22] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#161c22] mb-1">
                  Assign to Trigger Event
                </label>
                <select
                  value={trigger}
                  onChange={(e) => setTrigger(e.target.value as EmailTemplateItem['trigger'])}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] focus:border-[#0976da] text-sm text-[#161c22] outline-none"
                >
                  {Object.entries(TRIGGER_LABELS).map(([val, label]) => (
                    <option key={val} value={val}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#161c22] mb-1">
                Email Subject Line *
              </label>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g., Welcome to AXOORA Early Access, {{full_name}}!"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] focus:border-[#0976da] text-sm text-[#161c22] outline-none"
              />
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <label className="text-xs font-bold text-[#161c22]">Email Body *</label>
                <div className="flex flex-wrap items-center gap-1">
                  {MERGE_VARS.map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setBody((prev) => `${prev}${prev && !prev.endsWith(' ') ? ' ' : ''}${v}`)}
                      className="px-2 py-0.5 rounded-md bg-[#f7f9fb] hover:bg-[#ebf5ff] border border-[#dde3ea] text-[10.5px] font-mono text-[#043e97] cursor-pointer"
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
              <textarea
                rows={7}
                required
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Write your email body here. Click any {{variable}} chip above to personalize..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] focus:border-[#0976da] text-sm text-[#161c22] outline-none resize-y font-sans"
              />
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-1">
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#161c22] cursor-pointer">
                <input
                  type="checkbox"
                  checked={isDefault}
                  onChange={(e) => setIsDefault(e.target.checked)}
                  className="rounded border-[#cbd5e1] text-[#043e97]"
                />
                <span>Use as Active Default for &ldquo;{TRIGGER_LABELS[trigger]}&rdquo;</span>
              </label>

              <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#161c22] cursor-pointer">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="rounded border-[#cbd5e1] text-[#043e97]"
                />
                <span>Active</span>
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#edf1f7]">
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2.5 rounded-xl bg-[#043e97] hover:bg-[#0976da] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer transition disabled:opacity-60"
              >
                <Plus className="w-4 h-4" />
                <span>{saving ? 'Saving...' : editingId ? 'Save Template Changes' : 'Create Template'}</span>
              </button>

              {editingId && (
                <div className="flex items-center gap-2">
                  <input
                    type="email"
                    value={testEmail}
                    onChange={(e) => setTestEmail(e.target.value)}
                    placeholder="Send test to email..."
                    className="px-3 py-2 rounded-xl bg-[#f7f9fb] border border-[#dde3ea] text-xs text-[#161c22] outline-none w-48"
                  />
                  <button
                    type="button"
                    disabled={sendingTest}
                    onClick={handleSendTest}
                    className="px-3.5 py-2 rounded-xl bg-[#ebf5ff] hover:bg-[#043e97] text-[#043e97] hover:text-white text-xs font-bold flex items-center gap-1 cursor-pointer transition"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{sendingTest ? 'Sending...' : 'Send Test'}</span>
                  </button>
                </div>
              )}
            </div>
          </form>

          {/* Live Branded Email Preview */}
          <div className="bg-white border border-[#dde3ea] rounded-2xl overflow-hidden shadow-2xs">
            <div className="px-5 py-3 bg-[#f7f9fb] border-b border-[#dde3ea] flex items-center gap-2 text-xs font-bold text-[#4c5866]">
              <Eye className="w-3.5 h-3.5 text-[#0976da]" />
              <span>Live Branded Email Preview</span>
            </div>
            <div className="p-5 bg-[#f7f9fb]">
              <div className="max-w-lg mx-auto bg-white border border-[#dde3ea] rounded-2xl overflow-hidden shadow-xs">
                <div className="bg-[#043e97] px-6 py-4 text-white">
                  <div className="text-base font-extrabold tracking-tight">AXOORA</div>
                  <div className="text-xs text-[#d6ebff] mt-0.5">
                    {renderPreview(subject || '(Subject line preview)')}
                  </div>
                </div>
                <div className="p-6 text-sm text-[#334155] leading-relaxed whitespace-pre-line">
                  {renderPreview(body || '(Your email message preview will appear here...)')}
                </div>
                <div className="px-6 py-3 bg-[#f7f9fb] border-t border-[#edf1f7] text-[10.5px] text-[#6c7a89]">
                  AXOORA Financial Technologies Limited · Suite 08, Block C, Cappador Mall, Maitama, Abuja · NDPC Compliant
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
