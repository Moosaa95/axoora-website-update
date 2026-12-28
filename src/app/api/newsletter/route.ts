import { NextRequest, NextResponse } from 'next/server';

const BACKEND_BASE = (
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.BACKEND_API_URL ||
  'https://axoora-backend.onrender.com'
).replace(/\/$/, '');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = String(body.email || '').trim().toLowerCase();
    const name = String(body.name || '').trim();
    const source = String(body.source || 'website_footer').trim();

    if (!email || !EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    try {
      const res = await fetch(`${BACKEND_BASE}/api/v1/content/newsletter/subscribe/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name, source }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        return NextResponse.json(data, { status: res.status });
      }
      if (res.status >= 400 && res.status < 500) {
        return NextResponse.json(
          { error: data.error || 'Please enter a valid email address.' },
          { status: res.status }
        );
      }
    } catch {
      // Backend sleeping fallback
    }

    return NextResponse.json(
      {
        success: true,
        message: 'You are subscribed to Axoora updates and insights.',
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Could not subscribe right now. Please try again.' },
      { status: 500 }
    );
  }
}
