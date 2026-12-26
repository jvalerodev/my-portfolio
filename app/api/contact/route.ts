import { NextResponse } from 'next/server';
import transporter from '@/helpers/nodemailer/transporter';
import { escapeHtml, sanitizeHeader } from '@/helpers/security/escapeHtml';
import contactSchema, { type ContactFormValues } from '@/helpers/yup/contactSchema';

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isHoneypotTriggered(payload: Record<string, unknown>): boolean {
  const website = payload.website;
  return typeof website === 'string' && website.trim().length > 0;
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, msg: 'Invalid request body.' }, { status: 400 });
  }

  if (!isPlainObject(body)) {
    return NextResponse.json({ success: false, msg: 'Invalid request body.' }, { status: 400 });
  }

  if (isHoneypotTriggered(body)) {
    return NextResponse.json({
      success: true,
      msg: 'Email sent successfully.'
    });
  }

  let data: ContactFormValues;

  try {
    data = await contactSchema.validate(body, { stripUnknown: true });
  } catch {
    return NextResponse.json(
      { success: false, msg: 'Please check all required fields.' },
      { status: 400 }
    );
  }

  const safeName = escapeHtml(data.name);
  const safeEmailHtml = escapeHtml(data.email);
  const safeEmailHeader = sanitizeHeader(data.email);
  const safeSubject = sanitizeHeader(data.subject);

  if (!safeSubject || !safeEmailHeader) {
    return NextResponse.json(
      { success: false, msg: 'Please check all required fields.' },
      { status: 400 }
    );
  }

  const recipient = sanitizeHeader(process.env.EMAIL_USER ?? '');

  if (!recipient) {
    console.error('Contact route misconfiguration: EMAIL_USER is not set.');
    return NextResponse.json({ success: false, msg: 'Error sending email.' }, { status: 500 });
  }

  const safeMsgHtml = escapeHtml(data.msg).replace(/\r\n|\r|\n/g, '<br />');

  try {
    await transporter.sendMail({
      from: `"Jesús Valero Portfolio" <${recipient}>`,
      replyTo: safeEmailHeader,
      to: recipient,
      subject: `[Portfolio] ${safeSubject}`,
      text: `${data.msg}\n\n---\nName: ${data.name}\nEmail: ${data.email}`,
      html: `
        <div style="font-family: sans-serif; line-height: 1.6; color: #1c1a17;">
          <p>${safeMsgHtml}</p>
          <hr style="border: none; border-top: 1px solid #ddd5c5; margin: 20px 0;" />
          <p style="margin: 0 0 6px; font-weight: bold;">Contact Info</p>
          <ul style="padding-left: 18px; margin: 0;">
            <li><strong>Name:</strong> ${safeName}</li>
            <li><strong>Email:</strong> ${safeEmailHtml}</li>
          </ul>
        </div>
      `
    });

    return NextResponse.json({
      success: true,
      msg: 'Email sent successfully.'
    });
  } catch (error) {
    console.error('Contact route error:', error);
    return NextResponse.json({ success: false, msg: 'Error sending email.' }, { status: 502 });
  }
}
