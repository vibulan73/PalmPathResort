import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: NextRequest) {
  const { name, email, phone, roomName, checkIn, checkOut, nights, guests, total, specialRequests } = await req.json();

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
        <h2 style="color: #1a1a2e; margin-top: 0;">Booking Request Received</h2>
        <p style="color: #555; line-height: 1.7;">Dear <strong>${name}</strong>,</p>
        <p style="color: #555; line-height: 1.7;">
          Thank you for choosing Palm Path Resort. We have received your booking request and our team will contact you shortly to confirm your reservation.
        </p>

        <div style="background: #f9f7f2; border-left: 3px solid #C9A84C; padding: 20px 24px; margin: 28px 0; border-radius: 0 8px 8px 0;">
          <h3 style="margin: 0 0 16px; color: #1a1a2e; font-size: 15px; letter-spacing: 1px; text-transform: uppercase;">Booking Summary</h3>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr><td style="padding: 5px 0; color: #888;">Room</td><td style="padding: 5px 0; font-weight: bold; color: #1a1a2e;">${roomName}</td></tr>
            <tr><td style="padding: 5px 0; color: #888;">Check-In</td><td style="padding: 5px 0; color: #1a1a2e;">${checkIn}</td></tr>
            <tr><td style="padding: 5px 0; color: #888;">Check-Out</td><td style="padding: 5px 0; color: #1a1a2e;">${checkOut}</td></tr>
            <tr><td style="padding: 5px 0; color: #888;">Duration</td><td style="padding: 5px 0; color: #1a1a2e;">${nights} night${nights !== 1 ? 's' : ''}</td></tr>
            <tr><td style="padding: 5px 0; color: #888;">Guests</td><td style="padding: 5px 0; color: #1a1a2e;">${guests}</td></tr>
            ${specialRequests ? `<tr><td style="padding: 5px 0; color: #888; vertical-align: top;">Special Requests</td><td style="padding: 5px 0; color: #1a1a2e;">${specialRequests}</td></tr>` : ''}
            <tr style="border-top: 1px solid #e5e0d6;">
              <td style="padding: 12px 0 5px; color: #1a1a2e; font-weight: bold;">Estimated Total</td>
              <td style="padding: 12px 0 5px; color: #C9A84C; font-weight: bold; font-size: 18px;">$${total.toLocaleString()}</td>
            </tr>
          </table>
        </div>

        <p style="color: #555; line-height: 1.7;">
          We will reach out to <strong>${email}</strong>${phone ? ` or <strong>${phone}</strong>` : ''} within 24 hours to finalise your booking.
        </p>
        <p style="color: #555; line-height: 1.7;">We look forward to welcoming you to Palm Path Resort.</p>
        <p style="color: #555; margin-top: 28px;">Warm regards,<br/><strong>Palm Path Resort — Reservations Team</strong></p>
      </div>

      <div style="background: #1a1a2e; padding: 20px 32px; text-align: center;">
        <p style="color: #ffffff40; font-size: 11px; margin: 0;">
          © ${new Date().getFullYear()} Palm Path Resort · Amman Kovil Road, Jaffna, Sri Lanka
        </p>
      </div>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: process.env.MAIL_FROM,
      to: email,
      subject: `Booking Request Received — ${roomName} · ${checkIn} to ${checkOut}`,
      html,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Mail error:', err);
    return NextResponse.json({ ok: false, error: 'Failed to send email' }, { status: 500 });
  }
}
