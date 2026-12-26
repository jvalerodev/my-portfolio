import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { POST } from '../route';
import transporter from '@/helpers/nodemailer/transporter';

vi.mock('@/helpers/nodemailer/transporter', () => ({
  default: {
    sendMail: vi.fn()
  }
}));

const sendMailMock = vi.mocked(transporter.sendMail);

function buildRequest(body: unknown): Request {
  return new Request('http://localhost/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body)
  });
}

describe('POST /api/contact', () => {
  const originalEmailUser = process.env.EMAIL_USER;

  beforeEach(() => {
    vi.clearAllMocks();
    process.env.EMAIL_USER = 'jvalerodev@gmail.com';
    sendMailMock.mockResolvedValue({} as never);
  });

  afterEach(() => {
    process.env.EMAIL_USER = originalEmailUser;
  });

  it('returns 400 on malformed JSON body', async () => {
    const response = await POST(buildRequest('{invalid-json'));
    const json = await response.json();

    expect(response.status).toBe(400);
    expect(json.success).toBe(false);
    expect(sendMailMock).not.toHaveBeenCalled();
  });

  it('returns 400 when required fields are missing or email is invalid', async () => {
    const response = await POST(
      buildRequest({
        name: 'Alex',
        email: 'not-an-email',
        subject: '',
        msg: 'Hello'
      })
    );
    const json = await response.json();

    expect(response.status).toBe(400);
    expect(json.success).toBe(false);
    expect(sendMailMock).not.toHaveBeenCalled();
  });

  it('silently accepts honeypot submissions without sending email', async () => {
    const response = await POST(
      buildRequest({
        name: 'Bot',
        email: 'bot@spam.test',
        subject: 'Buy now',
        msg: 'Spam message',
        website: 'https://spam.example'
      })
    );
    const json = await response.json();

    expect(response.status).toBe(200);
    expect(json.success).toBe(true);
    expect(sendMailMock).not.toHaveBeenCalled();
  });

  it('escapes HTML in body, sanitizes headers, and uses EMAIL_USER as from with replyTo', async () => {
    const response = await POST(
      buildRequest({
        name: '<b>Alex</b> & "Co"',
        email: 'alex@example.com',
        subject: 'Project\r\nBcc: attacker@evil.com',
        msg: '<script>alert(1)</script>\nHello!'
      })
    );
    const json = await response.json();

    expect(response.status).toBe(200);
    expect(json.success).toBe(true);
    expect(sendMailMock).toHaveBeenCalledTimes(1);

    const mailOptions = sendMailMock.mock.calls[0]?.[0];
    expect(mailOptions).toBeDefined();
    expect(mailOptions?.from).toContain('jvalerodev@gmail.com');
    expect(mailOptions?.from).not.toContain('alex@example.com');
    expect(mailOptions?.replyTo).toBe('alex@example.com');
    expect(mailOptions?.to).toBe('jvalerodev@gmail.com');
    expect(mailOptions?.subject).not.toMatch(/[\r\n]/);
    expect(String(mailOptions?.html)).not.toContain('<script>');
    expect(String(mailOptions?.html)).toContain('&lt;script&gt;alert(1)&lt;/script&gt;');
    expect(String(mailOptions?.html)).toContain('&lt;b&gt;Alex&lt;/b&gt; &amp; &quot;Co&quot;');
  });

  it('returns 502 when Nodemailer fails to send', async () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    sendMailMock.mockRejectedValueOnce(new Error('SMTP connection failed'));

    const response = await POST(
      buildRequest({
        name: 'Alex Rivera',
        email: 'alex@example.com',
        subject: 'Hello',
        msg: 'Testing failure path'
      })
    );
    const json = await response.json();

    expect(response.status).toBe(502);
    expect(json.success).toBe(false);
    consoleErrorSpy.mockRestore();
  });
});
