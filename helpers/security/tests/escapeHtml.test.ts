import { describe, expect, it } from 'vitest';
import { escapeHtml, sanitizeHeader } from '../escapeHtml';

describe('escapeHtml', () => {
  it('escapes HTML special characters to prevent injection', () => {
    expect(escapeHtml(`<script>alert("x" & 'y')</script>`)).toBe(
      '&lt;script&gt;alert(&quot;x&quot; &amp; &#39;y&#39;)&lt;/script&gt;'
    );
  });

  it('returns plain strings unchanged', () => {
    expect(escapeHtml('Hello Jesús Valero 2026')).toBe('Hello Jesús Valero 2026');
  });
});

describe('sanitizeHeader', () => {
  it('strips CR and LF characters to prevent header injection', () => {
    expect(sanitizeHeader('Hello\r\nBcc: evil@example.com\nTest')).toBe(
      'Hello Bcc: evil@example.com Test'
    );
  });

  it('trims leading and trailing whitespace', () => {
    expect(sanitizeHeader('  Project inquiry  ')).toBe('Project inquiry');
  });
});
