'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Clock, User, ArrowRight, X, Search } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useCms } from '../context/CmsContext';
import { JournalArticle } from '../types';
import { NewsletterSignupBar } from './NewsletterSignupBar';

export const JournalView: React.FC = () => {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const { articles } = useCms();

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(null);

  const categories = ['All', ...Array.from(new Set(articles.map((a) => a.category).filter(Boolean)))];

  const filteredArticles = articles.filter((a) => {
    const matchesCat = selectedCategory === 'All' || a.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.summary.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <div
      className={`w-full min-h-screen font-['DM_Sans',sans-serif] transition-colors duration-200 ${
        isLight ? 'bg-[#f7f9fb] text-[#161c22]' : 'bg-[#020F2E] text-[#F2F5F9]'
      }`}
    >
      {/* Hero Banner */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-2 pb-10">
        <div className="bg-[#043e97] rounded-[28px] overflow-hidden py-14 sm:py-20 px-6 sm:px-12 text-white shadow-[0_20px_50px_rgba(2,15,46,0.1)] flex flex-col items-center text-center">
          <span className="text-[13px] font-bold text-[#d6ebff] uppercase tracking-wider mb-3 flex items-center gap-1.5">
            <BookOpen className="w-4 h-4" />
            Axoora Blog &amp; Journal
          </span>
          <h1 className="text-[40px] sm:text-[58px] lg:text-[68px] font-bold leading-[1.03] tracking-[-0.04em] text-white! max-w-3xl">
            Stories, Product Updates &amp; Financial Insights.
          </h1>
          <p className="mt-4 text-[17px] sm:text-[19px] text-[#d6ebff] max-w-2xl leading-relaxed">
            Deep dives on AI-powered banking, Sharia-compliant SME finance, payments infrastructure, and everyday money tips across Nigeria.
          </p>

          {/* Search input */}
          <div className="mt-7 w-full max-w-md relative">
            <Search className="w-4 h-4 text-[#4c5866] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full min-h-[46px] pl-11 pr-4 py-2.5 rounded-full bg-white text-[#161c22] placeholder:text-[#6c7a89] text-sm font-medium outline-none shadow-md"
            />
          </div>
        </div>
      </section>

      {/* Category Filter Pills */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-16 pb-6">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[38px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold transition cursor-pointer border ${
                selectedCategory === cat
                  ? 'bg-[#043e97] text-white border-[#043e97] shadow-xs'
                  : 'bg-white dark:bg-slate-900 text-[#4c5866] dark:text-slate-300 border-[#dde3ea] dark:border-slate-800 hover:border-[#0976da]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Articles Grid */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-16 pb-16">
        {filteredArticles.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 border border-[#dde3ea] dark:border-slate-800 rounded-[24px] p-10 text-center text-[#4c5866] dark:text-slate-300">
            No articles found matching your filter.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                onClick={() => setActiveArticle(article)}
                className="bg-white dark:bg-slate-900 border border-[#dde3ea] dark:border-slate-800 rounded-[22px] p-7 shadow-xs hover:shadow-md hover:border-[#0976da]/60 transition-all flex flex-col justify-between gap-5 cursor-pointer group"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-[#ebf5ff] dark:bg-blue-950/60 text-[#043e97] dark:text-blue-300 text-[11px] font-bold">
                      {article.category}
                    </span>
                    <span className="text-[11px] text-[#6c7a89] flex items-center gap-1 font-medium">
                      <Clock className="w-3 h-3" />
                      {article.readTime}
                    </span>
                  </div>

                  <h2 className="text-[20px] font-bold text-[#161c22] dark:text-white leading-snug group-hover:text-[#043e97] dark:group-hover:text-[#53a8f5] transition-colors">
                    {article.title}
                  </h2>

                  <p className="text-[14.5px] leading-relaxed text-[#4c5866] dark:text-slate-300 line-clamp-3">
                    {article.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#edf1f7] dark:border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-[#6c7a89] flex items-center gap-1.5 font-medium">
                    <User className="w-3.5 h-3.5" />
                    {article.author} · {article.date}
                  </span>
                  <span className="text-[#043e97] dark:text-[#53a8f5] font-bold inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    Read <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Newsletter Signup Box */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-16 pb-20">
        <NewsletterSignupBar source="blog_page" variant={isLight ? 'light' : 'dark'} />
      </section>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <div
            onClick={() => setActiveArticle(null)}
            className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-white dark:bg-slate-900 border border-[#dde3ea] dark:border-slate-800 rounded-[28px] p-6 sm:p-9 shadow-2xl relative text-left"
            >
              <button
                type="button"
                aria-label="Close article"
                onClick={() => setActiveArticle(null)}
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#f7f9fb] hover:bg-[#edf1f7] text-[#4c5866] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <span className="px-3 py-1 rounded-full bg-[#ebf5ff] text-[#043e97] text-xs font-bold">
                {activeArticle.category}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#161c22] dark:text-white mt-4 leading-tight">
                {activeArticle.title}
              </h2>
              <p className="text-xs text-[#6c7a89] mt-2 font-medium">
                {activeArticle.author} · {activeArticle.date} · {activeArticle.readTime}
              </p>

              <div className="mt-6 pt-6 border-t border-[#edf1f7] dark:border-slate-800 space-y-4 text-[15.5px] leading-[1.75] text-[#334155] dark:text-slate-200 whitespace-pre-line">
                <p className="font-medium text-[#161c22] dark:text-white">
                  {activeArticle.summary}
                </p>
                {activeArticle.content && <p>{activeArticle.content}</p>}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
