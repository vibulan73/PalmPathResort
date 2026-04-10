import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: NextRequest) {
  const { email } = await req.json();

  if (!email) {
    return NextResponse.json({ ok: false, error: 'Email is required' }, { status: 400 });
  }

  const transporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: Number(process.env.MAIL_PORT),
    secure: false,
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS,
    },
  });

  const html = `
    <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; color: #1a1a2e;">
      <div style="background: #1a1a2e; padding: 32px; text-align: center;">
        <h1 style="color: #C9A84C; margin: 0; font-size: 24px; letter-spacing: 4px;">PALM PATH RESORT</h1>
        <p style="color: #ffffff80; font-size: 11px; letter-spacing: 3px; margin: 6px 0 0;">RESORT &amp; SPA</p>
      </div>

      <div style="padding: 40px 32px; background: #fff;">
        <h2 style="color: #1a1a2e; margin-top: 0;">Welcome to Our Newsletter</h2>
        <p style="color: #555; line-height: 1.7;">
          Thank you for subscribing to the Palm Path Resort newsletter. You're now part of our exclusive circle.
        </p>
        <p style="color: #555; line-height: 1.7;">
          Expect to hear from us with:
        </p>
        <ul style="color: #555; line-height: 2;">
          <li>Exclusive seasonal offers and early-bird rates</li>
          <li>Resort news and new experiences</li>
          <li>Dining and spa promotions</li>
          <li>Special event invitations</li>
        </ul>

        <div style="background: #f9f7f2; border-left: 3px solid #C9A84C; padding: 16px 20px; margin: 28px 0; border-radius: 0 8px 8px 0;">
          <p style="margin: 0; color: #888; font-size: 13px;">
            You're subscribed as <strong style="color: #1a1a2e;">${email}</strong>.<br/>
            To unsubscribe, simply reply to this email.
          </p>
        </div>

        <p style="color: #555; margin-top: 28px;">Warm regards,<br/><strong>Palm Path Resort</strong></p>
      </div>

      <div style="background: #1a1a2e; padding: 20px 32px; text-align: center;">
        <p style="color: #ffffff40; font-size: 11px; margin: 0;">
          © ${new Date().getFullYear()} Palm Path Resort · Amman Kovil Road, Jaffna, Sri Lanka
        </p>
      </div>
    </div>
  `;

  // Send welcome email to subscriber
  await transporter.sendMail({
    from: process.env.MAIL_FROM,
    to: email,
    subject: 'Welcome to Palm Path Resort Newsletter',
    html,
  });

  // Notify resort of new subscriber
  await transporter.sendMail({
    from: process.env.MAIL_FROM,
    to: process.env.MAIL_USER,
    subject: `New Newsletter Subscriber: ${email}`,
    html: `<p style="font-family: sans-serif;">New subscriber: <strong>${email}</strong></p>`,
  });

  return NextResponse.json({ ok: true });
}
