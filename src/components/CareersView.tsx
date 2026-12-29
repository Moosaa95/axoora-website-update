'use client';

import React, { useState, useEffect } from 'react';
import { Briefcase, MapPin, Clock, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';
import { API_BASE_URL } from '../lib/api';
import { useCms } from '../context/CmsContext';
import type { CareerJobRecord } from './CareersAdminTab';

const FALLBACK_ROLES: CareerJobRecord[] = [
  {
    id: 'eng-01',
    title: 'Senior Mobile & Fullstack Engineer',
    location: 'Abuja (Cappador Mall) / Hybrid',
    department: 'Core Platform',
    employment_type: 'Full-time',
    description:
      'Help build resilient payment handshakes and WhatsApp AI conversational banking tools. You should care deeply about offline resilience, low-latency NIP clearing, and clear, readable TypeScript.',
    requirements: '',
    apply_email: COMPANY_INFO.careersEmail,
    apply_url: '',
    is_active: true,
    order: 1,
  },
  {
    id: 'ops-02',
    title: 'Agent Network Operations Specialist',
    location: 'Abuja & Northern Commercial Corridors',
    department: 'Agency Banking',
    employment_type: 'Full-time',
    description:
      'Support field POS agents and aggregators. Responsible for rapid terminal deployment, dispute investigation within 60 seconds, and ensuring agents have liquidity float when their shops open.',
    requirements: '',
    apply_email: COMPANY_INFO.careersEmail,
    apply_url: '',
    is_active: true,
    order: 2,
  },
  {
    id: 'cx-03',
    title: 'Customer Experience Lead (WhatsApp Banking Desk)',
    location: 'Abuja (Maitama)',
    department: 'Customer Support',
    employment_type: 'Full-time',
    description:
      'Lead our high-touch banking support across WhatsApp and phone channels. Fluent in English, Pidgin, and Hausa or Yoruba. At Axoora, your problem has a name — you will never pass customers around.',
    requirements: '',
    apply_email: COMPANY_INFO.careersEmail,
    apply_url: '',
    is_active: true,
    order: 3,
  },
];

export const CareersView: React.FC = () => {
  const { hero } = useCms();
  const [roles, setRoles] = useState<CareerJobRecord[]>(FALLBACK_ROLES);
  const [loading, setLoading] = useState(true);
  const [departmentFilter, setDepartmentFilter] = useState<string>('All');
  const [expandedRoleId, setExpandedRoleId] = useState<string | null>(null);

  const whatsappBase = (hero.siteSettings?.whatsappUrl || 'https://wa.me/2348138076729').replace(/\/$/, '');

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE_URL}/api/v1/content/careers/?active=true`, { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data || !Array.isArray(data.results)) return;
        setRoles(data.results);
      })
      .catch(() => {
        // Keep fallback roles if backend is unreachable
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const departments = ['All', ...Array.from(new Set(roles.map((r) => r.department).filter(Boolean)))];
  const visibleRoles =
    departmentFilter === 'All'
      ? roles
      : roles.filter((r) => r.department === departmentFilter);

  return (
    <div className="w-full bg-[#020F2E] text-[#F2F5F9] font-sans selection:bg-[#0D95FE]/30 selection:text-[#F2F5F9]">
      <section className="relative px-4 sm:px-8 pt-16 pb-20 border-b border-[#14294F] bg-[#020F2E]">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-6">
          <div className="inline-flex items-center gap-2 py-1 px-3.5 rounded-full bg-[#0A1B3D] border border-[#14294F]">
            <span className="h-2 w-2 rounded-full bg-[#00DF8F]"></span>
            <span className="font-mono text-xs text-[#00DF8F] uppercase tracking-wider font-semibold">
              JOIN OUR HOUSE
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-[#F2F5F9] leading-tight">
            {hero.siteSettings?.careersHeadline || 'Careers at Axoora'}
          </h1>

          <p className="text-lg text-[#A8BBD6] leading-relaxed max-w-2xl">
            {hero.siteSettings?.careersIntro ||
              "We're building the next generation of AI-powered personal, business, and agency banking for Nigeria and Africa. Join a high-trust team of builders, operators, and problem solvers creating financial tools people rely on every day."}
          </p>
        </div>
      </section>

      <section className="px-4 sm:px-8 py-16 max-w-4xl mx-auto flex flex-col gap-10">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-2xl font-bold text-[#F2F5F9]">Open Positions</h2>
            <span className="text-xs font-mono text-[#00DF8F]">
              {loading ? 'Loading openings...' : `${visibleRoles.length} Active Opening${visibleRoles.length === 1 ? '' : 's'}`}
            </span>
          </div>

          {/* Department filter pills */}
          {departments.length > 2 && (
            <div className="flex flex-wrap gap-2">
              {departments.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setDepartmentFilter(dept)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer border ${
                    departmentFilter === dept
                      ? 'bg-[#0D95FE] text-[#00325b] border-[#0D95FE] font-bold'
                      : 'bg-[#0A1B3D] text-[#A8BBD6] border-[#14294F] hover:border-[#0D95FE]/60'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          )}

          {visibleRoles.length === 0 ? (
            <div className="p-8 rounded-3xl bg-[#0A1B3D] border-2 border-[#14294F] text-center flex flex-col items-center gap-3">
              <Briefcase className="w-7 h-7 text-[#0D95FE]" />
              <h3 className="text-lg font-bold text-[#F2F5F9]">No open roles listed right now</h3>
              <p className="text-sm text-[#A8BBD6] max-w-md">
                We are always glad to meet exceptional builders and operators. Send your note directly to{' '}
                <a href={`mailto:${COMPANY_INFO.careersEmail}`} className="text-[#0D95FE] underline">
                  {COMPANY_INFO.careersEmail}
                </a>
                .
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {visibleRoles.map((role) => {
                const reqLines = (role.requirements || '')
                  .split('\n')
                  .map((l) => l.trim().replace(/^[-•*]\s*/, ''))
                  .filter(Boolean);
                const isExpanded = expandedRoleId === role.id;
                const applyEmail = role.apply_email || COMPANY_INFO.careersEmail;

                return (
                  <div
                    key={role.id}
                    className="p-7 rounded-3xl bg-[#0A1B3D] border-2 border-[#14294F] flex flex-col gap-5"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
                      <div className="flex flex-col gap-2 max-w-xl">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#0D95FE]">
                          <span>{role.department}</span>
                          <span className="inline-flex items-center gap-1 text-[#A8BBD6]">
                            <MapPin className="w-3 h-3" /> {role.location}
                          </span>
                          {role.employment_type && (
                            <span className="inline-flex items-center gap-1 text-[#00DF8F]">
                              <Clock className="w-3 h-3" /> {role.employment_type}
                            </span>
                          )}
                        </div>
                        <h3 className="text-xl font-bold text-[#F2F5F9]">{role.title}</h3>
                        <p className="text-xs sm:text-sm text-[#A8BBD6] leading-relaxed whitespace-pre-line">
                          {role.description}
                        </p>

                        {reqLines.length > 0 && (
                          <button
                            type="button"
                            onClick={() => setExpandedRoleId(isExpanded ? null : role.id)}
                            className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#0D95FE] hover:text-[#00DF8F] w-fit cursor-pointer"
                          >
                            <span>{isExpanded ? 'Hide requirements' : 'View requirements'}</span>
                            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                          </button>
                        )}
                      </div>

                      <div className="flex flex-col sm:flex-row items-center gap-2 shrink-0">
                        {role.apply_url ? (
                          <a
                            href={role.apply_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-[#0D95FE] text-[#00325b] hover:bg-[#00DF8F] hover:text-[#003825] font-bold text-xs text-center transition-all inline-flex items-center justify-center gap-1.5"
                          >
                            <span>Apply Now</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          <a
                            href={`mailto:${applyEmail}?subject=Application for ${encodeURIComponent(role.title)}`}
                            className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-[#0D95FE] text-[#00325b] hover:bg-[#00DF8F] hover:text-[#003825] font-bold text-xs text-center transition-all"
                          >
                            Apply by Email
                          </a>
                        )}
                        <a
                          href={`${whatsappBase}?text=Hello%20Axoora%20Team%2C%20I%20am%20applying%20for%20the%20role%20of%20${encodeURIComponent(role.title)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full sm:w-auto px-4 py-2.5 rounded-full bg-[#14294F] hover:bg-[#1E3A6B] text-xs font-semibold text-[#00DF8F] text-center transition-colors flex items-center justify-center gap-1"
                        >
                          <span className="material-symbols-outlined text-[15px]">chat</span>
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>

                    {isExpanded && reqLines.length > 0 && (
                      <div className="pt-4 border-t border-[#14294F]">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-[#00DF8F] mb-2">
                          What We Look For
                        </h4>
                        <ul className="space-y-1.5 text-xs sm:text-sm text-[#A8BBD6] list-disc pl-5">
                          {reqLines.map((line, i) => (
                            <li key={i}>{line}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Speculative Letter Note */}
        <div className="p-8 rounded-3xl bg-[#01091C] border-2 border-[#14294F] flex flex-col gap-3">
          <h3 className="text-lg font-bold text-[#F2F5F9]">Don&apos;t see your role listed today?</h3>
          <p className="text-sm text-[#A8BBD6] leading-relaxed">
            We&apos;re always glad to hear from sharp builders, operators, and thinkers who care about solving real financial friction across Africa. Send a short note and your CV or portfolio to{' '}
            <a href={`mailto:${COMPANY_INFO.careersEmail}`} className="text-[#0D95FE] underline font-medium">
              {COMPANY_INFO.careersEmail}
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
};
