import { NextResponse } from 'next/server';
import { getResend, ADMIN_EMAIL } from '@/lib/email';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = String(body?.email || '').trim();
    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
    }

    const resend = getResend();
    if (resend) {
      await resend.emails.send({
        from: 'Startly <no-reply@startly.example>',
        to: [ADMIN_EMAIL],
        subject: '[Newsletter] New subscriber',
        text: `Email: ${email}`,
      });
    } else {
      // Fallback: log only
      console.log('[Startly Newsletter] New subscriber:', email);
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[Startly Newsletter] Error:', err);
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}


