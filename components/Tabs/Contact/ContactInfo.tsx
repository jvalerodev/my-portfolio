'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale } from '@/app/providers';
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon
} from '@/components/Icons';
import { DIRECT_EMAIL, SOCIAL_LINKS } from '@/lib/i18n/dictionary';

const COPY_FEEDBACK_MS = 2000;

export default function ContactInfo() {
  const { copy } = useLocale();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, []);

  const handleCopy = async () => {
    if (!navigator.clipboard?.writeText) {
      return;
    }

    try {
      await navigator.clipboard.writeText(DIRECT_EMAIL);
      if (!mountedRef.current) return;
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
        timerRef.current = null;
      }, COPY_FEEDBACK_MS);
    } catch {
      // Clipboard API unavailable or permission denied in restricted environments
    }
  };

  return (
    <div className="flex flex-col justify-between gap-3.5 lg:col-span-5">
      {/* Direct Email Copy Card */}
      <div className="rounded-2xl border border-[var(--border-clay)] bg-[var(--bg-clay)] p-4 space-y-2">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
          {copy.contact.emailLabel}
        </p>
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <a
            href={`mailto:${DIRECT_EMAIL}`}
            className="break-all font-mono text-xs font-semibold text-[var(--text-primary)] underline-offset-4 hover:underline sm:text-sm"
          >
            {DIRECT_EMAIL}
          </a>
          <button
            type="button"
            onClick={handleCopy}
            aria-label={copy.contact.copyAriaLabel}
            className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full bg-[var(--btn-primary-bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--btn-primary-fg)] transition hover:opacity-90 cursor-pointer"
          >
            {copied ? <CheckIcon /> : <CopyIcon />}
            <span aria-live="polite">{copied ? copy.contact.copied : copy.contact.copy}</span>
          </button>
        </div>
      </div>

      {/* Location & Response Time */}
      <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] divide-y divide-[var(--border-hairline)]">
        {copy.contact.metaRows.map((row) => (
          <div key={row.label} className="px-4 py-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
              {row.label}
            </p>
            <p className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">{row.value}</p>
          </div>
        ))}
      </div>

      {/* Best Fit / Topics Card */}
      <div className="flex-1 rounded-2xl border border-[var(--border-sage)] bg-[var(--bg-sage)] p-4 space-y-2">
        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--sage-ink)]">
          {copy.contact.openToTitle}
        </p>
        <ul className="space-y-1.5">
          {copy.contact.openToItems.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-xs leading-snug text-[var(--text-primary)]"
            >
              <span
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Social Links: GitHub & LinkedIn ONLY */}
      <div className="space-y-2">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
          {copy.contact.socialsTitle}
        </p>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="interactive-lift flex min-h-13 items-center justify-between gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] px-3.5 py-2.5 text-[var(--text-primary)]"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="text-[var(--accent)]">
                  {link.id === 'github' ? <GitHubIcon /> : <LinkedInIcon />}
                </span>
                <div className="min-w-0">
                  <p className="font-display-heading text-sm font-bold leading-tight">
                    {link.name}
                  </p>
                  <p className="truncate font-mono text-xs text-[var(--text-muted)]">
                    {link.handle}
                  </p>
                </div>
              </div>
              <ArrowUpRightIcon className="shrink-0 text-[var(--accent)]" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
