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
): Promise<{ text: string | null; model?: string; error?: string }> {
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (!apiKey) return { text: null, error: 'no_gemini_key' };

  const candidateModels = Array.from(
    new Set(
      [
        process.env.GEMINI_MODEL,
        'gemini-2.5-flash',
        'gemini-2.5-flash-lite',
        'gemini-2.0-flash',
      ].filter((m): m is string => Boolean(m))
    )
  );

  const contents = [
    ...history.slice(-8).map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    })),
    { role: 'user', parts: [{ text: userMessage }] },
  ];

  let lastError = 'unknown_gemini_error';

  for (const model of candidateModels) {
    try {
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
              maxOutputTokens: 360,
            },
          }),
        }
      );

      if (!response.ok) {
        const errBody = await response.text().catch(() => '');
        lastError = `${model}:http_${response.status}:${errBody.slice(0, 140)}`;
        continue;
      }

      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || null;
      if (text) {
        return { text, model };
      }
      lastError = `${model}:empty_candidate`;
    } catch (e) {
      lastError = `${model}:fetch_error:${e instanceof Error ? e.message : 'network'}`;
    }
  }

  return { text: null, error: lastError };
}

async function callGroq(
  systemPrompt: string,
  history: ChatHistoryTurn[],
  userMessage: string
): Promise<{ text: string | null; model?: string; error?: string }> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return { text: null, error: 'no_groq_key' };

  const messages = [
    { role: 'system', content: systemPrompt },
    ...history.slice(-8).map((m) => ({
      role: m.role === 'assistant' ? 'assistant' : 'user',
      content: m.content,
    })),
    { role: 'user', content: userMessage },
  ];

  // Start with explicit override + reliable current Groq free-tier chat models
  const candidates = new Set<string>(
    [
      process.env.GROQ_MODEL,
      'llama-3.1-8b-instant',
      'meta-llama/llama-4-scout-17b-16e-instruct',
      'openai/gpt-oss-20b',
      'qwen/qwen3-32b',
      'llama-3.3-70b-versatile',
    ].filter((m): m is string => Boolean(m))
  );

  // Also auto-discover active text models on this exact Groq account
  try {
    const modelsRes = await fetch('https://api.groq.com/openai/v1/models', {
      headers: { Authorization: `Bearer ${apiKey}` },
    });
    if (modelsRes.ok) {
      const modelsData = await modelsRes.json();
      const list: { id?: string; active?: boolean }[] = Array.isArray(modelsData?.data)
        ? modelsData.data
        : [];
      for (const m of list) {
        const id = m?.id || '';
        if (
          id &&
          m.active !== false &&
          !id.includes('whisper') &&
          !id.includes('tts') &&
          !id.includes('guard') &&
          !id.includes('safeguard') &&
          !id.includes('prompt-guard')
        ) {
          candidates.add(id);
        }
      }
    }
  } catch {
    // Proceed with default candidate list
  }

  let lastError = 'groq:no_working_model';

  for (const model of Array.from(candidates)) {
    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          messages,
          temperature: 0.35,
          max_tokens: 360,
        }),
      });

      if (!response.ok) {
        const errBody = await response.text().catch(() => '');
        lastError = `groq(${model}):http_${response.status}:${errBody.slice(0, 120)}`;
        if (response.status === 401 || response.status === 402) {
          break;
        }
        continue;
      }

      const data = await response.json();
      const text = data?.choices?.[0]?.message?.content?.trim() || null;
      if (text) return { text, model };
      lastError = `groq(${model}):empty_response`;
    } catch (e) {
      lastError = `groq(${model}):fetch_error:${e instanceof Error ? e.message : 'network'}`;
    }
  }

  return { text: null, error: lastError };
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

    const debugReasons: string[] = [];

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
        debugReasons.push('openai_empty_or_failed');
      } catch {
        debugReasons.push('openai_exception');
      }
    }

    // 2. Try Google Gemini if GEMINI_API_KEY or GOOGLE_API_KEY is configured
    if (process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY) {
      const gemini = await callGemini(systemPrompt, history, message);
      if (gemini.text) {
        return NextResponse.json({
          reply: gemini.text,
          suggestedActions: actions,
          isEscalationTrigger: isEscalation || detectEscalationIntent(message),
          provider: 'gemini',
          model: gemini.model,
        });
      }
      if (gemini.error) debugReasons.push(gemini.error);
    }

    // 3. Try Groq (free tier Llama 3.3 70B) if GROQ_API_KEY is configured
    if (process.env.GROQ_API_KEY) {
      const groq = await callGroq(systemPrompt, history, message);
      if (groq.text) {
        return NextResponse.json({
          reply: groq.text,
          suggestedActions: actions,
          isEscalationTrigger: isEscalation || detectEscalationIntent(message),
          provider: 'groq',
          model: groq.model,
        });
      }
      if (groq.error) debugReasons.push(groq.error);
    }

    if (!process.env.OPENAI_API_KEY && !process.env.GEMINI_API_KEY && !process.env.GOOGLE_API_KEY && !process.env.GROQ_API_KEY) {
      debugReasons.push('no_llm_api_key_in_env');
    }

    // 3. Built-in Axoora Knowledge Engine (always works with zero keys)
    const kb = answerFromKnowledgeBase(message, ticketCode, body.faqs, body.siteSettings);
    return NextResponse.json({
      reply: kb.reply,
      suggestedActions: kb.suggestedActions,
      isEscalationTrigger: kb.isEscalationTrigger,
      provider: 'knowledge_base',
      fallbackReason: debugReasons.join(' | ') || undefined,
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
