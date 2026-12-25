import { NextRequest, NextResponse } from 'next/server';
import {
  answerFromKnowledgeBase,
  buildAxooraSystemPrompt,
  detectEscalationIntent,
  suggestActionsForMessage,
  KnowledgeFaq,
  KnowledgeSiteContext,
} from '../../../lib/axooraKnowledge';

interface ChatHistoryTurn {
  role: 'user' | 'assistant';
  content: string;
}

interface ChatRequestBody {
  message?: string;
  history?: ChatHistoryTurn[];
  faqs?: KnowledgeFaq[];
  siteSettings?: KnowledgeSiteContext;
  ticketCode?: string;
}

async function callOpenAI(
  systemPrompt: string,
  history: ChatHistoryTurn[],
  userMessage: string
): Promise<string | null> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;

  const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';
  const messages = [
    { role: 'system', content: systemPrompt },
    ...history.slice(-8).map((m) => ({
      role: m.role === 'assistant' ? 'assistant' : 'user',
      content: m.content,
    })),
    { role: 'user', content: userMessage },
  ];

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: 0.35,
      max_tokens: 320,
    }),
  });

  if (!response.ok) return null;
  const data = await response.json();
  return data?.choices?.[0]?.message?.content?.trim() || null;
}

async function callGemini(
  systemPrompt: string,
  history: ChatHistoryTurn[],
  userMessage: string
): Promise<string | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const model = process.env.GEMINI_MODEL || 'gemini-2.0-flash';
  const contents = [
    ...history.slice(-8).map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    })),
    { role: 'user', parts: [{ text: userMessage }] },
  ];

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: {
          temperature: 0.35,
          maxOutputTokens: 320,
        },
      }),
    }
  );

  if (!response.ok) return null;
  const data = await response.json();
  return data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || null;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ChatRequestBody;
    const message = (body.message || '').trim();

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    const ticketCode = body.ticketCode || 'AXR-WEB';
    const history = Array.isArray(body.history) ? body.history : [];
    const systemPrompt = buildAxooraSystemPrompt(body.faqs, body.siteSettings);
    const { actions, isEscalation } = suggestActionsForMessage(
      message,
      ticketCode,
      body.siteSettings
    );

    // 1. Try OpenAI if OPENAI_API_KEY is configured
    if (process.env.OPENAI_API_KEY) {
      try {
        const aiText = await callOpenAI(systemPrompt, history, message);
        if (aiText) {
          return NextResponse.json({
            reply: aiText,
            suggestedActions: actions,
            isEscalationTrigger: isEscalation || detectEscalationIntent(message),
            provider: 'openai',
          });
        }
      } catch {
        // Fall through to next provider
      }
    }

    // 2. Try Google Gemini if GEMINI_API_KEY is configured
    if (process.env.GEMINI_API_KEY) {
      try {
        const aiText = await callGemini(systemPrompt, history, message);
        if (aiText) {
          return NextResponse.json({
            reply: aiText,
            suggestedActions: actions,
            isEscalationTrigger: isEscalation || detectEscalationIntent(message),
            provider: 'gemini',
          });
        }
      } catch {
        // Fall through to local knowledge base
      }
    }

    // 3. Built-in Axoora Knowledge Engine (always works with zero keys)
    const kb = answerFromKnowledgeBase(message, ticketCode, body.faqs, body.siteSettings);
    return NextResponse.json({
      reply: kb.reply,
      suggestedActions: kb.suggestedActions,
      isEscalationTrigger: kb.isEscalationTrigger,
      provider: 'knowledge_base',
    });
  } catch {
    return NextResponse.json(
      {
        reply:
          'We are having a brief connection hiccup. You can reach our support desk immediately on WhatsApp (08138076729) or email Support@axoora.ai.',
        suggestedActions: [
          {
            label: 'Open WhatsApp (08138076729)',
            action: 'open_url',
            url: 'https://wa.me/2348138076729',
            primary: true,
          },
        ],
        isEscalationTrigger: false,
        provider: 'fallback',
      },
      { status: 200 }
    );
  }
}
