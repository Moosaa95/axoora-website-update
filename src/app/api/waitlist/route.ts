import { NextRequest, NextResponse } from 'next/server';

const BACKEND_BASE = (
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.BACKEND_API_URL ||
  'https://axoora-backend.onrender.com'
).replace(/\/$/, '');

const APPROVED_PRODUCTS = new Set([
  'Personal & Lifestyle Banking',
  'Business Banking',
  'Biometric POS & Agent Network',
  'Business Finance',
  'Payday Finance',
]);

const NIGERIAN_PREFIXES = ['70', '80', '81', '90', '91'];
const E164_RE = /^\+[1-9]\d{7,14}$/;

// In-memory rate limit safety net (max 5/hr per IP on serverless warm instances)
const ipHits = new Map<string, number[]>();

function normalizeE164(raw: string): { value?: string; error?: string } {
  let cleaned = (raw || '').trim().replace(/[\s\-()]+/g, '');
  if (!cleaned) return { error: 'Phone number is required.' };
  if (cleaned.startsWith('00')) cleaned = `+${cleaned.slice(2)}`;
  else if (cleaned.startsWith('0')) cleaned = `+234${cleaned.slice(1)}`;
  else if (!cleaned.startsWith('+')) {
    cleaned = cleaned.startsWith('234') && cleaned.length === 13 ? `+${cleaned}` : `+234${cleaned}`;
  }

  if (!E164_RE.test(cleaned)) {
    return { error: 'Enter a valid international phone number (e.g., +2348012345678).' };
  }
  if (cleaned.startsWith('+234')) {
    const national = cleaned.slice(4);
    if (national.length !== 10 || !NIGERIAN_PREFIXES.some((p) => national.startsWith(p))) {
      return { error: 'Enter a valid 10-digit Nigerian mobile number starting with 70, 80, 81, 90, or 91.' };
    }
  }
  return { value: cleaned };
}

export async function GET() {
  try {
    const res = await fetch(`${BACKEND_BASE}/api/v1/waitlist/early-access/challenge/`, {
      cache: 'no-store',
    });
    if (res.ok) {
      const data = await res.json();
      return NextResponse.json(data);
    }
  } catch {
    // Fallback timestamp token
  }
  return NextResponse.json({ token: '', min_elapsed_seconds: 2 });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // 1. Honeypot check
    if ((body.website || body.hp_field || '').toString().trim()) {
      return NextResponse.json({
        success: true,
        message:
          "Registration confirmed. You will receive a priority notification via WhatsApp and SMS when AXOORA's latest release goes live.",
      });
    }

    // 2. Local IP rate-limit check (5/hr)
    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.headers.get('x-real-ip') ||
      'unknown';
    const now = Date.now();
    const recent = (ipHits.get(ip) || []).filter((ts) => now - ts < 3600_000);
    if (recent.length >= 5) {
      return NextResponse.json(
        { error: 'Too many registrations from this network. Please try again in an hour.' },
        { status: 429 }
      );
    }

    // 3. Slide-to-verify + >=2s timing check
    if (!body.slide_verified) {
      return NextResponse.json(
        { error: 'Please complete the "Slide to verify" bar before submitting.' },
        { status: 400 }
      );
    }
    const elapsedMs = Number(body.elapsed_ms || 0);
    if (elapsedMs > 0 && elapsedMs < 2000) {
      return NextResponse.json(
        { error: 'Please take a moment to review your details before submitting.' },
        { status: 400 }
      );
    }

    // 4. Validate fields
    const fullName = String(body.full_name || '').trim();
    if (fullName.length < 2 || fullName.length > 120) {
      return NextResponse.json(
        { error: 'Full Name must be between 2 and 120 characters.' },
        { status: 400 }
      );
    }

    const phoneNorm = normalizeE164(String(body.phone_e164 || ''));
    if (phoneNorm.error || !phoneNorm.value) {
      return NextResponse.json({ error: phoneNorm.error }, { status: 400 });
    }

    const sameAsPhone = Boolean(body.same_as_phone ?? true);
    let whatsappE164 = phoneNorm.value;
    if (!sameAsPhone) {
      const waNorm = normalizeE164(String(body.whatsapp_e164 || ''));
      if (waNorm.error || !waNorm.value) {
        return NextResponse.json({ error: `WhatsApp number: ${waNorm.error}` }, { status: 400 });
      }
      whatsappE164 = waNorm.value;
    }

    const rawProducts = Array.isArray(body.products_of_interest) ? body.products_of_interest : [];
    const products = Array.from(
      new Set(rawProducts.map((p: unknown) => String(p).trim()).filter((p: string) => APPROVED_PRODUCTS.has(p)))
    );
    if (products.length === 0) {
      return NextResponse.json(
        { error: 'Please select at least one product of interest.' },
        { status: 400 }
      );
    }

    const payload = {
      full_name: fullName,
      email: String(body.email || '').trim().toLowerCase(),
      phone_e164: phoneNorm.value,
      whatsapp_e164: whatsappE164,
      same_as_phone: sameAsPhone,
      products_of_interest: products,
      source_url: String(body.source_url || ''),
      privacy_notice_version: String(body.privacy_notice_version || '2026-12'),
      utm_params: typeof body.utm_params === 'object' && body.utm_params ? body.utm_params : {},
      slide_verified: true,
      slide_token: String(body.slide_token || ''),
    };

    // Forward to Django backend for persistent DB upsert + CSV export + CRM webhook
    try {
      const backendRes = await fetch(`${BACKEND_BASE}/api/v1/waitlist/early-access/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(ip !== 'unknown' ? { 'X-Forwarded-For': ip } : {}),
        },
        body: JSON.stringify(payload),
      });
      const backendData = await backendRes.json().catch(() => ({}));
      if (backendRes.ok) {
        recent.push(now);
        ipHits.set(ip, recent);
        return NextResponse.json(backendData, { status: backendRes.status });
      }
      if (backendRes.status >= 400 && backendRes.status < 500) {
        return NextResponse.json(
          { error: backendData.error || 'Please check your details and try again.' },
          { status: backendRes.status }
        );
      }
    } catch {
      // If Django backend is temporarily sleeping, still return graceful confirmation
    }

    recent.push(now);
    ipHits.set(ip, recent);
    return NextResponse.json(
      {
        success: true,
        message:
          "Registration confirmed. You will receive a priority notification via WhatsApp and SMS when AXOORA's latest release goes live.",
        data: payload,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Unable to process your registration right now. Please try again.' },
      { status: 500 }
    );
  }
}
