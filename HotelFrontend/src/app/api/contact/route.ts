import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: NextRequest) {
  const { name, email, phone, subject, message } = await req.json();

  if (!name || !email || !message) {
    return NextResponse.json({ ok: false, error: 'Missing required fields' }, { status: 400 });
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

  // --- Notify resort ---
  await transporter.sendMail({
    from: process.env.MAIL_FROM,
    to: process.env.MAIL_USER,
    subject: `New Contact Message: ${subject || 'General Enquiry'} — ${name}`,
    html: `
      <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; color: #1a1a2e;">
        <div style="background: #1a1a2e; padding: 24px 32px;">
          <h1 style="color: #C9A84C; margin: 0; font-size: 20px; letter-spacing: 3px;">PALM PATH RESORT</h1>
          <p style="color: #ffffff60; font-size: 11px; margin: 4px 0 0; letter-spacing: 2px;">NEW CONTACT MESSAGE</p>
        </div>
        <div style="padding: 32px; background: #fff; border: 1px solid #eee;">
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr><td style="padding: 8px 0; color: #888; width: 120px;">Name</td><td style="padding: 8px 0; font-weight: bold; color: #1a1a2e;">${name}</td></tr>
            <tr><td style="padding: 8px 0; color: #888;">Email</td><td style="padding: 8px 0; color: #1a1a2e;"><a href="mailto:${email}" style="color: #C9A84C;">${email}</a></td></tr>
            ${phone ? `<tr><td style="padding: 8px 0; color: #888;">Phone</td><td style="padding: 8px 0; color: #1a1a2e;">${phone}</td></tr>` : ''}
            ${subject ? `<tr><td style="padding: 8px 0; color: #888;">Subject</td><td style="padding: 8px 0; color: #1a1a2e;">${subject}</td></tr>` : ''}
          </table>
          <div style="margin-top: 20px; padding: 16px 20px; background: #f9f7f2; border-left: 3px solid #C9A84C; border-radius: 0 8px 8px 0;">
            <p style="margin: 0; color: #555; line-height: 1.7; white-space: pre-wrap;">${message}</p>
          </div>
          <p style="margin-top: 20px; font-size: 12px; color: #aaa;">Reply directly to this email to respond to ${name}.</p>
        </div>
      </div>
    `,
    replyTo: email,
  });

  // --- Confirm to visitor ---
  await transporter.sendMail({
    from: process.env.MAIL_FROM,
    to: email,
    subject: `We received your message — Palm Path Resort`,
    html: `
      <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; color: #1a1a2e;">
        <div style="background: #1a1a2e; padding: 32px; text-align: center;">
          <h1 style="color: #C9A84C; margin: 0; font-size: 24px; letter-spacing: 4px;">PALM PATH RESORT</h1>
          <p style="color: #ffffff80; font-size: 11px; letter-spacing: 3px; margin: 6px 0 0;">RESORT &amp; SPA</p>
        </div>
        <div style="padding: 40px 32px; background: #fff;">
          <h2 style="color: #1a1a2e; margin-top: 0;">Thank You, ${name}</h2>
          <p style="color: #555; line-height: 1.7;">
            We have received your message and will get back to you within 24 hours.
          </p>
          <div style="background: #f9f7f2; border-left: 3px solid #C9A84C; padding: 16px 20px; margin: 24px 0; border-radius: 0 8px 8px 0;">
            <p style="margin: 0 0 6px; font-size: 13px; color: #888; text-transform: uppercase; letter-spacing: 1px;">Your message</p>
            <p style="margin: 0; color: #555; line-height: 1.7; white-space: pre-wrap;">${message}</p>
          </div>
          <p style="color: #555; line-height: 1.7;">
            In the meantime, feel free to reach us directly:
          </p>
          <p style="color: #555; line-height: 2; font-size: 14px;">
            📞 <strong>+94 76 025 0674</strong><br/>
            ✉️ <a href="mailto:vibulan73@gmail.com" style="color: #C9A84C;">vibulan73@gmail.com</a>
          </p>
          <p style="color: #555; margin-top: 28px;">Warm regards,<br/><strong>Palm Path Resort — Guest Relations</strong></p>
        </div>
        <div style="background: #1a1a2e; padding: 20px 32px; text-align: center;">
          <p style="color: #ffffff40; font-size: 11px; margin: 0;">
            © ${new Date().getFullYear()} Palm Path Resort · Amman Kovil Road, Jaffna, Sri Lanka
          </p>
        </div>
      </div>
    `,
  });

  return NextResponse.json({ ok: true });
}
