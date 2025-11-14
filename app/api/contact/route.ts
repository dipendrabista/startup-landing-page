import { NextResponse } from 'next/server';
import { getResend, ADMIN_EMAIL } from '@/lib/email';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name || '').trim();
    const email = String(body?.email || '').trim();
    const message = String(body?.message || '').trim();

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }

    const resend = getResend();
    if (resend) {
      await resend.emails.send({
        from: 'Startly <no-reply@startly.example>',
        to: [ADMIN_EMAIL],
        subject: `[Contact] ${name} <${email}>`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      });
    } else {
      console.log('[Startly Contact] New submission:', { name, email, message });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[Startly Contact] Error:', err);
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}


