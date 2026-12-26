const HTML_ESCAPE_MAP: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
};

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => HTML_ESCAPE_MAP[char] ?? char);
}

export function sanitizeHeader(value: string): string {
  return value
    .replace(/(?![\r\n\t\u0085])\p{Cc}/gu, '')
    .replace(/[\r\n\t\u0085\u2028\u2029]+/g, ' ')
    .trim();
}
