import { COMPANY_INFO, FAQ_LIST } from '../data/mockData';

export interface KnowledgeFaq {
  question: string;
  answer: string;
  category?: string;
}

export interface ChatActionButton {
  label: string;
  action: 'open_url' | 'open_app' | 'open_apply' | 'open_waitlist' | 'escalate_human' | 'show_escalation_form' | 'continue_ai' | 'quick_reply';
  url?: string;
  interest?: 'personal' | 'business' | 'pos-agent' | 'aggregator';
  text?: string;
  primary?: boolean;
}

export interface KnowledgeSiteContext {
  appStoreUrl?: string;
  googlePlayUrl?: string;
  whatsappNumber?: string;
  whatsappUrl?: string;
  supportEmail?: string;
  officeAddress?: string;
  transferFees?: { band: string; cost: string }[];
  everydayFees?: { what: string; cost: string }[];
}

const DEFAULT_LINKS = {
  appStoreUrl: 'https://apps.apple.com/ng/app/axoora-ai/id6772727620',
  googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.axoora.ai',
  whatsappNumber: '+234 813 807 6729',
  whatsappUrl: 'https://wa.me/2348138076729',
  supportEmail: 'support@axoora.ai',
  officeAddress: 'Suite 08, Block C, Cappador Mall, 85 Aguiyi Ironsi Street, Maitama, Abuja',
};

export function buildAxooraSystemPrompt(
  faqs?: KnowledgeFaq[],
  site?: KnowledgeSiteContext
): string {
  const activeFaqs = faqs && faqs.length > 0 ? faqs : FAQ_LIST;
  const links = { ...DEFAULT_LINKS, ...site };

  const faqBlock = activeFaqs
    .map((f, i) => `Q${i + 1}: ${f.question}\nA${i + 1}: ${f.answer}`)
    .join('\n\n');

  const transferFeesBlock =
    site?.transferFees && site.transferFees.length > 0
      ? site.transferFees.map((r) => `- ${r.band}: ${r.cost}`).join('\n')
      : [
          '- Axoora to Axoora: Free (₦0)',
          '- Other Nigerian banks — ₦5,000 and below: ₦10.75',
          '- Other Nigerian banks — ₦5,001 to ₦50,000: ₦26.88',
          '- Other Nigerian banks — Above ₦50,000: ₦53.75',
          '- Electronic Money Transfer Levy (₦10,000+): ₦50.00 (statutory)',
        ].join('\n');

  return `You are AXOORA AI, the official conversational financial assistant for Axoora Financial Technologies Limited in Nigeria.

TONE & STYLE:
- Warm, clear, concise, trustworthy, and helpful.
- Reply in clear Nigerian English by default. If the user writes in Nigerian Pidgin, respond naturally in friendly Pidgin.
- Keep answers crisp (2–4 short sentences or neat bullet points). Never waffle or fabricate facts.

STRICT COMPLIANCE & SAFETY RULES:
- NEVER ask for a customer's PIN, password, OTP, full card number, or CVV.
- NEVER invent fees, interest rates, or launch months not listed below.
- NEVER discuss internal fundraising, investors, term sheets, revenue targets, or personal executive email addresses.
- Banking services are provided in partnership with Rubies Microfinance Bank Limited (CBN-licensed, NDIC-insured).
- Verified public registrations: CAC RC 9375796, SCUML SC 151515497, NDPC NDPC/DCP/14747, FCT Money Lenders Licences MLK/W22/157/2026 & MLK/W22/107/2026.
- Vision: Building Africa's most trusted, Sharia-friendly digital bank for everyday people and businesses.
- Leadership: Founder & CEO Engr. Khalil Sagir Koki, CTO Salim Yakub Alhassan, Head of Finance Bamidele Olanrewaju Osunrinade, Chief Legal & Compliance Pamela Ojiego, Product Manager Emmanuel Adindu, Operations & Admin Alice Olumide.
- For Business / Islamic Finance: ALWAYS refer to the financing structure as a "Sharia-compliant investment vehicle" matched to each transaction, with strictly ZERO compound interest. Do NOT call it "Murabaha" or "Morabaha".
- Do NOT promise specific launch months for Coming Soon features — simply say "Coming Soon".

AXOORA PRODUCT ECOSYSTEM:
1. Personal & Axoora Lifestyle (Available Now):
   - Instant Naira transfers with live bank health checks, bill payments (airtime, data, electricity, cable TV), savings & automations, Pay Circles (group savings / Ajo), Naira & USD cards, global eSIM (190+ countries), and Axoora Lifestyle (flight, ride, event, and hotel bookings).
2. Axoora Business & Sharia-Compliant Financing (Coming Soon):
   - Dedicated business accounts, SME working capital, and asset financing (including solar panels, hybrid energy systems, business equipment, and inventory) structured via the right Sharia-compliant investment vehicle per transaction — zero compound interest.
3. POS & Aggregator Network (Coming Soon):
   - Next-generation POS for merchants and field agents with an aggregator fleet system. Daily POS transaction activity builds verified cashflow data that helps inform inventory financing, with a roadmap toward biometric/fingerprint payments.

OFFICIAL FEES:
${transferFeesBlock}

OFFICIAL LINKS & CONTACTS:
- Android (Google Play): ${links.googlePlayUrl}
- iOS (Apple TestFlight): ${links.appStoreUrl}
- WhatsApp Support / Banking: ${links.whatsappNumber} (${links.whatsappUrl})
- Support Email: ${links.supportEmail}
- Office Address: ${links.officeAddress}

OFFICIAL FAQ KNOWLEDGE BASE:
${faqBlock}

If a user reports a failed transfer, missing money, account lock, or asks for a human agent, acknowledge warmly and tell them they can tap "Talk to Human Agent" or reach our Maitama desk on WhatsApp (${links.whatsappNumber}) or ${links.supportEmail}.`;
}

export function detectEscalationIntent(text: string): boolean {
  const lower = text.toLowerCase();
  const triggers = [
    'human',
    'real person',
    'live agent',
    'support officer',
    'speak to someone',
    'talk to someone',
    'call me',
    'dispute',
    'fraud',
    'unauthorized',
    'unauthorised',
    'stolen',
    'scam',
    'complaint',
    'debited twice',
    'failed transfer',
    'money missing',
    'not reversed',
  ];
  return triggers.some((t) => lower.includes(t));
}

export function suggestActionsForMessage(
  userText: string,
  ticketCode: string,
  site?: KnowledgeSiteContext
): { actions: ChatActionButton[]; isEscalation: boolean } {
  const lower = userText.toLowerCase();
  const links = { ...DEFAULT_LINKS, ...site };

  if (detectEscalationIntent(lower)) {
    return {
      isEscalation: true,
      actions: [
        {
          label: 'Open WhatsApp Support',
          action: 'open_url',
          url: `${links.whatsappUrl}?text=${encodeURIComponent(
            `Hello Axoora Support! I need assistance with Ticket #${ticketCode}.`
          )}`,
          primary: true,
        },
        { label: 'Request Callback', action: 'show_escalation_form' },
      ],
    };
  }

  if (lower.includes('download') || lower.includes('app') || lower.includes('get started') || lower.includes('ios') || lower.includes('android') || lower.includes('install')) {
    return {
      isEscalation: false,
      actions: [
        { label: 'Get the App', action: 'open_app', primary: true },
        { label: 'Talk to Human Agent', action: 'escalate_human' },
      ],
    };
  }

  if (lower.includes('whatsapp') || lower.includes('contact') || lower.includes('address') || lower.includes('email')) {
    return {
      isEscalation: false,
      actions: [
        { label: `WhatsApp (${links.whatsappNumber})`, action: 'open_url', url: links.whatsappUrl, primary: true },
        { label: 'Talk to Human Agent', action: 'escalate_human' },
      ],
    };
  }

  return {
    isEscalation: false,
    actions: [
      { label: 'Get the App', action: 'open_app' },
      { label: 'Talk to Human Agent', action: 'escalate_human' },
    ],
  };
}

/**
 * Smart local Knowledge Engine used whenever no external LLM API key is configured
 * (or as a resilient fallback if an upstream LLM times out).
 */
export function answerFromKnowledgeBase(
  userText: string,
  ticketCode: string,
  faqs?: KnowledgeFaq[],
  site?: KnowledgeSiteContext
): { reply: string; suggestedActions: ChatActionButton[]; isEscalationTrigger: boolean } {
  const lower = userText.toLowerCase();
  const links = { ...DEFAULT_LINKS, ...site };
  const activeFaqs = faqs && faqs.length > 0 ? faqs : FAQ_LIST;
  const { actions, isEscalation } = suggestActionsForMessage(userText, ticketCode, site);

  if (isEscalation) {
    return {
      reply: `I've flagged this for a live human officer (Ticket #${ticketCode}). You can chat directly with our support desk on WhatsApp (${links.whatsappNumber}), email ${links.supportEmail}, or tap Request Callback below.`,
      suggestedActions: actions,
      isEscalationTrigger: true,
    };
  }

  // Specific product intents not solely in FAQs
  if (lower.includes('pos') || lower.includes('aggregator') || lower.includes('terminal')) {
    return {
      reply:
        'Axoora POS & Aggregator Network is Coming Soon! It supports merchants, field agents, and fleet aggregators — and turns daily POS transaction activity into verified data that helps inform inventory financing, with a roadmap toward biometric/fingerprint payments.',
      suggestedActions: actions,
      isEscalationTrigger: false,
    };
  }

  if (
    lower.includes('solar') ||
    lower.includes('hybrid') ||
    lower.includes('islamic') ||
    lower.includes('sharia') ||
    lower.includes('halal') ||
    lower.includes('riba') ||
    lower.includes('interest') ||
    lower.includes('equipment')
  ) {
    return {
      reply:
        'Axoora Business SME & Asset Financing (Coming Soon) covers inventory, business equipment, solar panels, and hybrid energy systems. Every facility is structured through the appropriate Sharia-compliant investment vehicle for the transaction, with strictly zero compound interest.',
      suggestedActions: actions,
      isEscalationTrigger: false,
    };
  }

  if (lower.includes('lifestyle') || lower.includes('flight') || lower.includes('hotel') || lower.includes('ride') || lower.includes('event')) {
    return {
      reply:
        'With Axoora Lifestyle, you can book flights, rides, event tickets, and hotels directly from your wallet — with instant confirmation and clear refund tracking if a booking ever fails.',
      suggestedActions: actions,
      isEscalationTrigger: false,
    };
  }

  if (lower.includes('fee') || lower.includes('charge') || lower.includes('cost') || lower.includes('transfer fee')) {
    return {
      reply:
        'Axoora to Axoora transfers are Free (₦0). Transfers to other Nigerian banks follow CBN tiers (₦10.75 up to ₦5,000; ₦26.88 for ₦5,001–₦50,000; ₦53.75 above ₦50,000, plus statutory ₦50 EMTL on ₦10,000+). Every fee is shown upfront before you confirm.',
      suggestedActions: actions,
      isEscalationTrigger: false,
    };
  }

  if (lower.includes('address') || lower.includes('office') || lower.includes('location') || lower.includes('abuja') || lower.includes('contact')) {
    return {
      reply: `You can reach Axoora at ${links.officeAddress}, email ${links.supportEmail}, or message us on WhatsApp at ${links.whatsappNumber}.`,
      suggestedActions: actions,
      isEscalationTrigger: false,
    };
  }

  // Dedicated Tier / KYC limits handler (so it always returns accurate Tier 1-3 limits)
  if (lower.includes('tier') || lower.includes('limit') || lower.includes('kyc')) {
    return {
      reply:
        'Limits are tier-based depending on your KYC level:\n• Tier 1 (Basic): Daily limit of ₦50,000\n• Tier 2 (Standard — BVN and NIN verified): Daily limit of ₦200,000\n• Tier 3 (Full KYC — including address verification): Daily limit of ₦5,000,000\nYou can upgrade your tier in the app by submitting your government-issued ID, BVN, and proof of address.',
      suggestedActions: actions,
      isEscalationTrigger: false,
    };
  }

  // Merge official 10 FAQs with any non-legacy CMS FAQs
  const mergedFaqs: KnowledgeFaq[] = [
    ...FAQ_LIST,
    ...activeFaqs.filter(
      (f) =>
        !f.answer.includes('911 000 2966') &&
        !FAQ_LIST.some((o) => o.question.toLowerCase() === f.question.toLowerCase())
    ),
  ];

  // Score against FAQs by meaningful token overlap
  const stopWords = new Set([
    'what', 'is', 'the', 'how', 'do', 'i', 'can', 'on', 'with', 'are', 'there', 'any',
    'for', 'my', 'to', 'a', 'an', 'and', 'or', 'in', 'of', 'explain', 'tell', 'about',
    'nigeria', 'nigerian', 'pidgin', 'english', 'axoora', 'please',
  ]);
  const tokens = lower
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !stopWords.has(w));

  let bestFaq: KnowledgeFaq | null = null;
  let bestScore = 0;

  for (const faq of mergedFaqs) {
    const haystack = `${faq.question} ${faq.answer}`.toLowerCase();
    let score = 0;
    for (const token of tokens) {
      if (faq.question.toLowerCase().includes(token)) score += 3;
      else if (haystack.includes(token)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      bestFaq = faq;
    }
  }

  if (bestFaq && bestScore >= 3) {
    return {
      reply: bestFaq.answer,
      suggestedActions: actions,
      isEscalationTrigger: false,
    };
  }

  // Friendly default with quick guidance
  return {
    reply:
      'I can help with AXOORA AI accounts, Tier 1–3 limits, transfers & fees, savings & Pay Circles, bills, global eSIM, Axoora Lifestyle bookings, and our upcoming Business Financing (solar/equipment) & POS network. What would you like to know?',
    suggestedActions: [
      { label: 'How do I get started?', action: 'quick_reply', text: 'How do I get started?' },
      { label: 'Transaction limits', action: 'quick_reply', text: 'What are the transaction limits?' },
      { label: 'Talk to Human Agent', action: 'escalate_human' },
    ],
    isEscalationTrigger: false,
  };
}
