'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COMPANY_INFO } from '../data/mockData';
import { useCms } from '../context/CmsContext';
import { answerFromKnowledgeBase } from '../lib/axooraKnowledge';
import { getSmartAppStoreUrl, openSmartAppStore } from '../lib/appStore';
import {
  sendChatMessage,
  escalateChatToHuman,
  getChatHistory,
  updateChatSession,
  sendChatInactivityEvent,
  submitChatFeedback,
  type ChatTranscriptMessageApi,
} from '../lib/api';

interface SuggestedAction {
  label: string;
  action: string;
  url?: string;
  text?: string;
  interest?: string;
  primary?: boolean;
}

interface Message {
  id: string;
  sender: 'bot' | 'user' | 'agent' | 'system';
  text: string;
  time: string;
  suggestedActions?: SuggestedAction[];
  isEscalationTrigger?: boolean;
  feedback?: 'up' | 'down';
}

interface LiveChatBubbleProps {
  onOpenWaitlist?: (interest?: 'personal' | 'business' | 'pos-agent') => void;
  onOpenWhatsApp?: () => void;
}

export const LiveChatBubble: React.FC<LiveChatBubbleProps> = ({
  onOpenWaitlist,
  onOpenWhatsApp,
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const { faqs: cmsFaqs, hero: cmsHero } = useCms();

  // Allow footer "Ask Axoora AI" button to open the chat drawer directly
  useEffect(() => {
    const openHandler = () => {
      setIsDismissed(false);
      setIsOpen(true);
    };
    window.addEventListener('axoora:open-ai-chat', openHandler);
    return () => window.removeEventListener('axoora:open-ai-chat', openHandler);
  }, []);

  const formatChatTime = (raw?: string): string => {
    if (raw) {
      const m24 = raw.trim().match(/^(\d{1,2}):(\d{2})$/);
      if (m24) {
        const h = parseInt(m24[1], 10);
        const mins = m24[2];
        const ampm = h >= 12 ? 'PM' : 'AM';
        const h12 = h % 12 === 0 ? 12 : h % 12;
        return `${h12}:${mins} ${ampm}`;
      }
      return raw;
    }
    return new Date().toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  const renderMarkdownText = (text: string) => {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        return (
          <strong key={i} className="font-bold">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <React.Fragment key={i}>{part}</React.Fragment>;
    });
  };
  const [isDismissed, setIsDismissed] = useState<boolean>(false);
  const [inputValue, setInputValue] = useState<string>('');
  const [rated, setRated] = useState<'good' | 'bad' | null>(null);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Session & Escalation State
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [ticketCode, setTicketCode] = useState<string>('AX-LIVE');
  const [isEscalated, setIsEscalated] = useState<boolean>(false);
  const [showEscalationModal, setShowEscalationModal] = useState<boolean>(false);
  const [escalateName, setEscalateName] = useState<string>('');
  const [escalatePhone, setEscalatePhone] = useState<string>('');
  const [isSubmittingEscalation, setIsSubmittingEscalation] = useState<boolean>(false);

  // Inactivity Warning & Auto-Disconnect State (when speaking with human agent)
  const [inactivityWarning, setInactivityWarning] = useState<boolean>(false);
  const [countdownSeconds, setCountdownSeconds] = useState<number>(45);
  const [isDisconnected, setIsDisconnected] = useState<boolean>(false);
  const inactivityTimerRef = useRef<NodeJS.Timeout | null>(null);
  const countdownIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const hasWarnedRef = useRef<boolean>(false);

  const WELCOME_MESSAGE: Message = {
    id: 'welcome-1',
    sender: 'bot',
    text: 'Hi, I am Axoora AI. Ask me about transfers, fees, Axoora Lifestyle bookings, Business Financing, or POS & Aggregator — or switch to Live Support below anytime to speak with a human officer.',
    time: 'Just now',
    suggestedActions: [
      { label: 'Bank Transfer Fees', action: 'quick_reply', text: 'What are the bank transfer fees?', primary: true },
      { label: 'Business & Islamic Finance', action: 'quick_reply', text: 'Tell me about Business Financing and POS' },
      { label: 'Lifestyle Bookings', action: 'quick_reply', text: 'How do flight, ride, event and hotel bookings work?' },
      { label: 'Switch to Live Support Officer', action: 'escalate_human' },
    ],
  };

  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);

  const mapBackendMessages = useCallback((apiMsgs: ChatTranscriptMessageApi[]): Message[] => {
    const mapped: Message[] = apiMsgs.map((m) => ({
      id: m.id,
      sender: m.sender === 'user' ? 'user' : m.sender === 'agent' ? 'agent' : m.sender === 'system' ? 'system' : 'bot',
      text: m.text,
      time: m.time || 'Just now',
      suggestedActions: m.suggested_actions,
      isEscalationTrigger: m.is_escalation_trigger,
    }));
    return [WELCOME_MESSAGE, ...mapped];
  }, []);

  const syncSessionHistory = useCallback(
    async (sid: string) => {
      try {
        const session = await getChatHistory(sid);
        if (session?.ticket_code) setTicketCode(session.ticket_code);
        setIsEscalated(session.status === 'escalated' || session.status === 'human_active');
        if (session.status === 'closed') {
          setIsDisconnected(true);
          setInactivityWarning(false);
        } else if (session.status === 'human_active' || session.status === 'escalated' || session.status === 'ai_active') {
          setIsDisconnected(false);
        }
        if (Array.isArray(session.messages) && session.messages.length > 0) {
          setMessages((prev) => {
            if (prev.length - 1 === session.messages.length && prev[prev.length - 1]?.id === session.messages[session.messages.length - 1]?.id) {
              return prev;
            }
            return mapBackendMessages(session.messages);
          });
        }
      } catch {
        // Ignore transient network errors
      }
    },
    [mapBackendMessages]
  );

  // Load existing session from storage and hydrate transcript
  useEffect(() => {
    try {
      const stored = sessionStorage.getItem('axoora_chat_session');
      if (stored) {
        setSessionId(stored);
        syncSessionHistory(stored);
      }
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [syncSessionHistory]);

  // Poll for live human officer replies while chat is open
  useEffect(() => {
    if (!isOpen || !sessionId) return;
    const interval = setInterval(() => {
      syncSessionHistory(sessionId);
    }, 4000);
    return () => clearInterval(interval);
  }, [isOpen, sessionId, syncSessionHistory]);

  const resetInactivityTimer = useCallback(() => {
    if (inactivityTimerRef.current) clearTimeout(inactivityTimerRef.current);
    if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current);
    setInactivityWarning(false);
    hasWarnedRef.current = false;
    setCountdownSeconds(45);
  }, []);

  const handleResetChat = () => {
    try {
      sessionStorage.removeItem('axoora_chat_session');
    } catch {}
    resetInactivityTimer();
    setIsDisconnected(false);
    setSessionId(null);
    setTicketCode('AX-LIVE');
    setIsEscalated(false);
    setShowEscalationModal(false);
    setRated(null);
    setMessages([WELCOME_MESSAGE]);
  };

  // Customer Inactivity Monitor: Active when connected to a human agent
  useEffect(() => {
    if (!isOpen || !sessionId || !isEscalated || isDisconnected) {
      if (inactivityTimerRef.current) clearTimeout(inactivityTimerRef.current);
      if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current);
      return;
    }

    const lastMsg = messages[messages.length - 1];
    // If the customer was the last one to speak, they're waiting on the agent — no penalty!
    if (!lastMsg || lastMsg.sender === 'user') {
      if (inactivityTimerRef.current) clearTimeout(inactivityTimerRef.current);
      if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current);
      setInactivityWarning(false);
      hasWarnedRef.current = false;
      return;
    }

    // If human agent replied and we haven't warned yet, start the 60s inactivity grace period
    if (lastMsg.sender === 'agent' && !hasWarnedRef.current && !inactivityWarning) {
      inactivityTimerRef.current = setTimeout(async () => {
        hasWarnedRef.current = true;
        setInactivityWarning(true);
        setCountdownSeconds(45);

        try {
          await sendChatInactivityEvent({ sessionId, action: 'warn' });
        } catch {}

        countdownIntervalRef.current = setInterval(() => {
          setCountdownSeconds((prev) => {
            if (prev <= 1) {
              if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current);
              sendChatInactivityEvent({ sessionId, action: 'disconnect' }).catch(() => {});
              setIsDisconnected(true);
              setInactivityWarning(false);
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
      }, 60000);
    }

    return () => {
      if (inactivityTimerRef.current) clearTimeout(inactivityTimerRef.current);
    };
  }, [isOpen, sessionId, isEscalated, isDisconnected, messages, inactivityWarning]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isTyping, showEscalationModal]);

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || inputValue;
    if (!text.trim()) return;
    resetInactivityTimer();
    const userText = text;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: userText,
      time: now,
    };

    setMessages((prev) => [...prev, newMsg]);
    if (!textToSend) setInputValue('');
    setIsTyping(true);

    // Build recent conversation turns for AI memory (used if backend is unreachable)
    const historyTurns = messages
      .filter((m) => m.sender === 'user' || m.sender === 'bot')
      .slice(-8)
      .map((m) => ({
        role: m.sender === 'user' ? ('user' as const) : ('assistant' as const),
        content: m.text,
      }));

    // 1. Primary: Route through Django backend pluggable AI engine & Live Chat Desk
    //    (saves full transcript in DB, uses Admin AI provider config + live DB FAQs)
    try {
      const res = await sendChatMessage({
        text: userText,
        sessionId: sessionId,
      });

      if (res.session_id) {
        setSessionId(res.session_id);
        try {
          sessionStorage.setItem('axoora_chat_session', res.session_id);
        } catch {}
      }

      if (res.ticket_code) {
        setTicketCode(res.ticket_code);
      }

      if (res.status === 'escalated' || res.status === 'human_active' || res.reply?.is_escalation_trigger) {
        setIsEscalated(true);
      } else {
        setIsEscalated(false);
      }

      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: res.reply.id || (Date.now() + 1).toString(),
          sender: res.reply.sender === 'agent' ? 'agent' : res.reply.sender === 'system' ? 'system' : 'bot',
          text: res.reply.text,
          time: formatChatTime(res.reply.time),
          suggestedActions: res.reply.suggested_actions,
          isEscalationTrigger: res.reply.is_escalation_trigger,
        },
      ]);
      return;
    } catch {
      // Django backend unreachable/sleeping — seamlessly fall back to Vercel /api/chat
    }

    try {
      // 2. Fallback AI route: Next.js /api/chat (OpenAI -> Gemini -> Groq -> Knowledge Engine)
      const apiRes = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userText,
          history: historyTurns,
          faqs: cmsFaqs.map((f) => ({
            question: f.question,
            answer: f.answer,
            category: f.category,
          })),
          siteSettings: cmsHero.siteSettings,
          ticketCode,
        }),
      });

      if (!apiRes.ok) throw new Error('Chat API error');
      const data = await apiRes.json();

      if (data.isEscalationTrigger) {
        setIsEscalated(true);
      }

      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'bot',
          text: data.reply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          suggestedActions: data.suggestedActions,
          isEscalationTrigger: data.isEscalationTrigger,
        },
      ]);
    } catch {
      // Resilient client-side Axoora Knowledge Engine fallback
      const kb = answerFromKnowledgeBase(
        userText,
        ticketCode,
        cmsFaqs.map((f) => ({
          question: f.question,
          answer: f.answer,
          category: f.category,
        })),
        cmsHero.siteSettings
      );
      if (kb.isEscalationTrigger) {
        setIsEscalated(true);
      }
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'bot',
          text: kb.reply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          suggestedActions: kb.suggestedActions,
          isEscalationTrigger: kb.isEscalationTrigger,
        },
      ]);
    }
  };

  const handleActionClick = async (actionItem: SuggestedAction) => {
    if (actionItem.action === 'escalate_human' || actionItem.action === 'show_escalation_form') {
      setShowEscalationModal(true);
      return;
    }

    if (actionItem.action === 'continue_ai') {
      setIsEscalated(false);
      setShowEscalationModal(false);
      if (sessionId) {
        try {
          const res = await updateChatSession(sessionId, { status: 'ai_active' });
          if (res?.data?.messages) {
            setMessages(mapBackendMessages(res.data.messages));
            return;
          }
        } catch {}
      }
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          sender: 'system',
          text: 'Switched back to Axoora AI Concierge. Ask any question below!',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      return;
    }

    if (actionItem.action === 'open_app') {
      openSmartAppStore(cmsHero.siteSettings);
      return;
    }

    if (actionItem.action === 'open_url' && actionItem.url) {
      const opened = window.open(actionItem.url, '_blank', 'noopener,noreferrer');
      if (!opened) {
        window.location.href = actionItem.url;
      }
      return;
    }

    if (actionItem.action === 'open_waitlist') {
      if (onOpenWaitlist) {
        onOpenWaitlist((actionItem.interest as any) || 'personal');
      }
      return;
    }

    if (actionItem.action === 'open_apply') {
      if (onOpenWaitlist) {
        onOpenWaitlist('pos-agent');
      }
      return;
    }

    if (actionItem.action === 'quick_reply' && actionItem.text) {
      handleSend(actionItem.text);
      return;
    }
  };

  const submitHumanEscalation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!escalateName.trim() || !escalatePhone.trim()) return;

    setIsSubmittingEscalation(true);
    const waUrl = `https://wa.me/2348138076729?text=Hello%20Axoora%20Desk!%20I%20am%20${encodeURIComponent(escalateName)}%20(${encodeURIComponent(escalatePhone)}).%20I%20need%20human%20agent%20assistance%20for%20Ticket%20%23${ticketCode}.`;

    try {
      if (sessionId) {
        await escalateChatToHuman({
          sessionId: sessionId,
          customerName: escalateName,
          customerPhone: escalatePhone,
          reason: 'Customer requested human agent escalation from chat modal',
        });
      }
    } catch {
      // Fallback works seamlessly
    }

    setIsSubmittingEscalation(false);
    setIsEscalated(true);
    setShowEscalationModal(false);

    // Add confirmation message to transcript
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        sender: 'system',
        text: `Priority Ticket #${ticketCode} confirmed for ${escalateName}. A live customer officer has been assigned to your case and will message or call you at ${escalatePhone} within 3 minutes.`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedActions: [
          {
            label: '💬 Chat on WhatsApp With Officer Now',
            action: 'open_url',
            url: waUrl,
            primary: true,
          },
        ],
      },
    ]);
  };

  return (
    <>
      {/* Floating Trigger on bottom right: compact circular icon on mobile, pill on desktop */}
      {!isOpen && !isDismissed && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center"
        >
          {/* Compact circular icon on mobile (< sm) so it never overlaps hero controls or cookie banner */}
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Open Axoora AI Chat"
            className="sm:hidden w-12 h-12 rounded-full bg-[#043e97] hover:bg-[#0976da] text-white shadow-xl flex items-center justify-center relative cursor-pointer border-2 border-white/80"
          >
            <span className="text-xs font-extrabold tracking-tight">AI</span>
            <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#00DF8F] border-2 border-white" />
          </button>

          {/* Desktop/Tablet pill */}
          <div className="hidden sm:flex items-center shadow-2xl">
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white text-[#0F172A] border border-[#CBD5E1] shadow-xl hover:shadow-2xl hover:border-[#043e97] transition-all cursor-pointer select-none group"
            >
              <span className="w-6 h-6 rounded-full bg-[#043e97] text-white text-[10px] font-bold flex items-center justify-center">
                AI
              </span>
              <span className="text-xs font-bold text-[#161c22] group-hover:text-[#043e97] transition-colors">
                Ask Axoora AI
              </span>
              <div className="w-2 h-2 rounded-full bg-[#00DF8F] animate-pulse" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsDismissed(true);
              }}
              aria-label="Dismiss Axoora AI button"
              className="ml-1 w-6 h-6 rounded-full bg-white border border-[#dde3ea] text-[#4c5866] hover:text-[#161c22] shadow-sm flex items-center justify-center text-xs transition-colors cursor-pointer"
              title="Dismiss bubble"
            >
              ✕
            </button>
          </div>
        </motion.div>
      )}

      {/* Floating Re-open icon if dismissed */}
      {!isOpen && isDismissed && (
        <button
          onClick={() => {
            setIsDismissed(false);
            setIsOpen(true);
          }}
          className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-[#043e97] hover:bg-[#0976da] text-white shadow-2xl flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
          title="Open Axoora Support"
        >
          <span className="material-symbols-outlined text-[24px]">chat</span>
        </button>
      )}

      {/* Active Chat Modal Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-32px)] sm:w-[395px] h-[560px] rounded-3xl bg-white border border-[#dde3ea] shadow-[0_24px_60px_rgba(2,15,46,0.18)] flex flex-col overflow-hidden text-[#161c22] font-['DM_Sans',sans-serif]"
          >
            {/* Header */}
            <div className="p-4 bg-[#043e97] text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-9 h-9 rounded-full bg-white text-[#043e97] font-bold text-xs flex items-center justify-center shadow-xs">
                    {isEscalated ? 'AO' : 'AI'}
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#00DF8F] border-2 border-[#043e97] animate-pulse" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white! leading-tight flex items-center gap-1.5">
                    <span>Axoora AI</span>
                    {isEscalated && (
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/20 text-white">
                        {ticketCode}
                      </span>
                    )}
                  </h4>
                  <p className="text-[11px] text-[#d6ebff] font-medium leading-tight mt-0.5">
                    {isEscalated ? 'Support · Live Officer Connected' : 'Smart Assistant & Support'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                {messages.length > 1 && (
                  <button
                    onClick={handleResetChat}
                    className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
                    title="Start new conversation"
                  >
                    <span className="material-symbols-outlined text-[16px]">refresh</span>
                  </button>
                )}

                <button
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
                  title="Close Axoora AI"
                >
                  <span className="material-symbols-outlined text-[18px]">close</span>
                </button>
              </div>
            </div>

            {/* Sub-header: Axoora AI + Support underneath */}
            <div className="px-3.5 py-2 bg-[#ebf5ff] border-b border-[#dde3ea] flex items-center justify-between gap-2 text-[11px]">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setShowEscalationModal(false)}
                  className={`px-2.5 py-1 rounded-full font-bold transition cursor-pointer ${
                    !showEscalationModal && !isEscalated
                      ? 'bg-[#043e97] text-white'
                      : 'bg-white text-[#161c22] border border-[#dde3ea] hover:border-[#043e97]'
                  }`}
                >
                  Axoora AI
                </button>
                <button
                  type="button"
                  onClick={() => setShowEscalationModal(true)}
                  className={`px-2.5 py-1 rounded-full font-bold transition cursor-pointer ${
                    showEscalationModal || isEscalated
                      ? 'bg-[#043e97] text-white'
                      : 'bg-white text-[#161c22] border border-[#dde3ea] hover:border-[#043e97]'
                  }`}
                >
                  Support {isEscalated ? '· Live' : ''}
                </button>
              </div>
              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0976da] hover:underline font-bold flex items-center gap-0.5 shrink-0"
              >
                <span>WhatsApp</span>
                <span className="material-symbols-outlined text-[13px]">open_in_new</span>
              </a>
            </div>

            {/* Messages Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-[13px] bg-[#f7f9fb]">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${
                    m.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 shadow-2xs leading-relaxed whitespace-pre-line ${
                      m.sender === 'user'
                        ? 'bg-[#043e97] text-white font-medium rounded-br-sm'
                        : m.sender === 'system'
                        ? 'bg-[#fef7e0] border border-[#f5d08a] text-[#78350f] rounded-bl-sm'
                        : m.sender === 'agent'
                        ? 'bg-[#e6f4ea] border border-[#b7e1c4] text-[#161c22] rounded-bl-sm'
                        : 'bg-white border border-[#dde3ea] text-[#161c22] rounded-bl-sm'
                    }`}
                  >
                    {renderMarkdownText(m.text)}

                    {/* Suggested Action Buttons within message */}
                    {m.suggestedActions && m.suggestedActions.length > 0 && (
                      <div className="mt-2.5 pt-2.5 border-t border-[#edf1f7] flex flex-col gap-1.5">
                        {m.suggestedActions.map((act, idx) => {
                          const resolvedHref =
                            act.action === 'open_app'
                              ? getSmartAppStoreUrl(cmsHero.siteSettings)
                              : act.action === 'open_url' && act.url
                              ? act.url
                              : null;
                          const btnClass = `text-left px-3 py-2 rounded-xl text-[11.5px] font-bold transition-all cursor-pointer flex items-center justify-between ${
                            act.primary
                              ? 'bg-[#043e97] text-white hover:bg-[#0976da]'
                              : 'bg-[#f7f9fb] hover:bg-[#ebf5ff] text-[#161c22] hover:text-[#043e97] border border-[#dde3ea]'
                          }`;

                          if (resolvedHref) {
                            return (
                              <a
                                key={idx}
                                href={resolvedHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={btnClass}
                              >
                                <span>{act.label}</span>
                                <span className="text-[12px]">→</span>
                              </a>
                            );
                          }

                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => handleActionClick(act)}
                              className={btnClass}
                            >
                              <span>{act.label}</span>
                              <span className="text-[12px]">→</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-1 px-1">
                    <span className="text-[10px] text-[#6c7a89] font-medium">
                      {m.time}
                    </span>
                    {m.sender === 'bot' && m.id !== 'welcome' && (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          aria-label="Helpful response"
                          onClick={() => {
                            setMessages((prev) =>
                              prev.map((item) =>
                                item.id === m.id ? { ...item, feedback: 'up' } : item
                              )
                            );
                            submitChatFeedback(m.id, 'up').catch(() => {});
                          }}
                          className={`text-[11px] px-1.5 py-0.5 rounded-md transition cursor-pointer ${
                            m.feedback === 'up'
                              ? 'bg-[#e6f4ea] text-[#137333] font-bold'
                              : 'text-[#8492a6] hover:text-[#161c22] hover:bg-[#edf1f7]'
                          }`}
                        >
                          👍
                        </button>
                        <button
                          type="button"
                          aria-label="Not helpful"
                          onClick={() => {
                            setMessages((prev) =>
                              prev.map((item) =>
                                item.id === m.id ? { ...item, feedback: 'down' } : item
                              )
                            );
                            submitChatFeedback(m.id, 'down').catch(() => {});
                            setShowEscalationModal(true);
                          }}
                          className={`text-[11px] px-1.5 py-0.5 rounded-md transition cursor-pointer ${
                            m.feedback === 'down'
                              ? 'bg-[#fce8e6] text-[#c5221f] font-bold'
                              : 'text-[#8492a6] hover:text-[#161c22] hover:bg-[#edf1f7]'
                          }`}
                        >
                          👎
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex flex-col items-start">
                  <div className="rounded-2xl px-3.5 py-2.5 bg-white border border-[#dde3ea] text-[#4c5866] rounded-bl-sm flex items-center gap-1.5 shadow-2xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0976da] animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0976da] animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0976da] animate-bounce [animation-delay:0.4s]" />
                    <span className="text-[11px] text-[#4c5866] ml-1 font-medium">
                      {isEscalated ? 'Support officer is typing...' : 'Axoora AI is replying...'}
                    </span>
                  </div>
                </div>
              )}

              {/* Human Escalation In-Drawer Card */}
              {showEscalationModal && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-4 rounded-2xl bg-white border-2 border-[#043e97] shadow-md flex flex-col gap-2.5 mt-2"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#161c22]">
                      <span>Connect with Human Agent</span>
                    </div>
                    <button
                      type="button"
                      aria-label="Close escalation form"
                      onClick={() => setShowEscalationModal(false)}
                      className="text-xs text-[#4c5866] hover:text-[#161c22] cursor-pointer font-bold"
                    >
                      ✕
                    </button>
                  </div>
                  <p className="text-[11.5px] text-[#4c5866] leading-snug">
                    Enter your details and an officer from our Abuja desk will join this chat immediately.
                  </p>

                  <form onSubmit={submitHumanEscalation} className="space-y-2">
                    <input
                      type="text"
                      placeholder="Your Full Name"
                      value={escalateName}
                      onChange={(e) => setEscalateName(e.target.value)}
                      required
                      className="w-full bg-[#f7f9fb] border border-[#cbd5e1] focus:border-[#0976da] text-[#161c22] text-xs px-3 py-2 rounded-xl outline-none placeholder-[#8492a6]"
                    />
                    <input
                      type="tel"
                      placeholder="WhatsApp Phone (+234...)"
                      value={escalatePhone}
                      onChange={(e) => setEscalatePhone(e.target.value)}
                      required
                      className="w-full bg-[#f7f9fb] border border-[#cbd5e1] focus:border-[#0976da] text-[#161c22] text-xs px-3 py-2 rounded-xl outline-none placeholder-[#8492a6]"
                    />
                    <button
                      type="submit"
                      disabled={isSubmittingEscalation}
                      className="w-full py-2.5 rounded-xl bg-[#043e97] hover:bg-[#0976da] text-white font-bold text-xs transition-colors cursor-pointer"
                    >
                      {isSubmittingEscalation ? 'Connecting Officer...' : 'Connect Live Officer'}
                    </button>
                  </form>

                  <div className="pt-1.5 border-t border-[#edf1f7] text-center">
                    <a
                      href={`https://wa.me/2348138076729?text=Hello%20Axoora%20Desk!%20I%20want%20to%20speak%20with%20a%20human%20agent.%20Ticket%20%23${ticketCode}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-[#0976da] hover:underline font-bold flex items-center justify-center gap-1"
                    >
                      <span>Or Open WhatsApp Directly</span>
                      <span className="material-symbols-outlined text-[13px]">open_in_new</span>
                    </a>
                  </div>
                </motion.div>
              )}

              {/* Quick Action Chips */}
              <div className="pt-1 flex flex-wrap gap-1.5">
                {[
                  'Transfer Fees',
                  'POS & Aggregator',
                  'Islamic Finance',
                  'Lifestyle Bookings',
                  'Talk to Human',
                ].map((chip) => (
                  <button
                    key={chip}
                    onClick={() => {
                      if (chip.includes('Human')) {
                        setShowEscalationModal(true);
                      } else {
                        handleSend(chip);
                      }
                    }}
                    className="px-3 py-1.5 rounded-full bg-white hover:bg-[#ebf5ff] text-[#161c22] hover:text-[#043e97] border border-[#dde3ea] text-[11px] transition-all cursor-pointer font-semibold shadow-2xs"
                  >
                    {chip}
                  </button>
                ))}
              </div>

              {/* Support Rating Card */}
              {messages.length > 1 && (
                <div className="p-3 rounded-2xl bg-white border border-[#dde3ea] flex flex-col gap-2 mt-2">
                  <span className="text-[11.5px] text-[#4c5866] font-medium">
                    {rated
                      ? 'Thank you for your feedback! Our support team reviews every session.'
                      : 'How is your experience with Axoora Support today?'}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setRated('good')}
                      className={`flex-1 py-1.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                        rated === 'good'
                          ? 'bg-[#e6f4ea] text-[#137333] border-[#b7e1c4]'
                          : 'bg-[#f7f9fb] border-[#dde3ea] text-[#161c22] hover:bg-[#ebf5ff]'
                      }`}
                    >
                      <span>👍</span>
                      <span>Helpful</span>
                    </button>
                    <button
                      onClick={() => {
                        setRated('bad');
                        if (!isEscalated) setShowEscalationModal(true);
                      }}
                      className={`flex-1 py-1.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                        rated === 'bad'
                          ? 'bg-[#fde8e8] text-[#bd2735] border-[#f5b7b7]'
                          : 'bg-[#f7f9fb] border-[#dde3ea] text-[#161c22] hover:bg-[#ebf5ff]'
                      }`}
                    >
                      <span>👎</span>
                      <span>Need Human</span>
                    </button>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Inactivity Warning Banner */}
            <AnimatePresence>
              {inactivityWarning && !isDisconnected && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="mx-3 my-2 p-3 rounded-xl bg-[#fef7e0] border border-[#f5d08a] text-[#78350f] flex flex-col gap-2 shadow-sm"
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="flex items-center gap-1.5 text-[#b06000]">
                      <span className="material-symbols-outlined text-[16px] animate-pulse">timer</span>
                      <span>Inactivity Warning</span>
                    </span>
                    <span className="font-mono text-xs px-2 py-0.5 rounded bg-white text-[#b06000] border border-[#f5d08a] font-bold">
                      {countdownSeconds}s
                    </span>
                  </div>
                  <p className="text-[11px] text-[#78350f] leading-tight">
                    Our support officer is waiting for your reply. Are you still with us?
                  </p>
                  <div className="flex items-center gap-2 pt-0.5">
                    <button
                      onClick={() => handleSend("Yes, I am still here!")}
                      className="px-3 py-1.5 rounded-lg bg-[#043e97] text-white font-bold text-xs hover:bg-[#0976da] transition-colors cursor-pointer"
                    >
                      I&apos;m Still Here
                    </button>
                    <button
                      onClick={resetInactivityTimer}
                      className="px-2.5 py-1.5 rounded-lg bg-white border border-[#f5d08a] text-xs text-[#78350f] font-semibold cursor-pointer"
                    >
                      Dismiss
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Input Bar or Disconnect State */}
            {isDisconnected ? (
              <div className="p-3.5 bg-white border-t border-[#dde3ea] flex flex-col gap-2.5">
                <div className="flex items-center gap-2 text-xs text-[#b06000] font-semibold">
                  <span className="material-symbols-outlined text-[18px]">schedule</span>
                  <span>Chat disconnected due to inactivity.</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleResetChat}
                    className="flex-1 py-2.5 rounded-xl bg-[#043e97] hover:bg-[#0976da] text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[16px]">refresh</span>
                    <span>Start New Chat</span>
                  </button>
                  <a
                    href={`https://wa.me/2348138076729?text=Hello%20Axoora%20Desk!%20I%20am%20following%20up%20on%20my%20chat%20session%20(Ticket%20%23${ticketCode})`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-3.5 rounded-xl bg-[#e6f4ea] hover:bg-[#d1edd9] text-[#137333] font-bold text-xs transition-colors flex items-center gap-1"
                  >
                    <span>WhatsApp</span>
                    <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                  </a>
                </div>
              </div>
            ) : (
              <div className="p-3 bg-white border-t border-[#dde3ea] flex items-center gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => {
                    setInputValue(e.target.value);
                    if (inactivityWarning) resetInactivityTimer();
                  }}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder={isEscalated ? "Type message for human officer..." : "Ask a question or type 'talk to human'..."}
                  className="flex-1 bg-[#f7f9fb] border border-[#cbd5e1] focus:border-[#0976da] text-[#161c22] text-[13px] px-3.5 py-2.5 rounded-xl outline-none placeholder-[#6c7a89]"
                />
                <button
                  onClick={() => handleSend()}
                  className="w-10 h-10 rounded-xl bg-[#043e97] hover:bg-[#0976da] text-white flex items-center justify-center font-bold transition-all cursor-pointer shrink-0 shadow-xs"
                  aria-label="Send message"
                >
                  <span className="material-symbols-outlined text-[18px]">send</span>
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
