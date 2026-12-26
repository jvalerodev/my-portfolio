'use client';

import Image from 'next/image';
import { useLocale } from '@/app/providers';
import type { FolderTabId } from '@/lib/i18n/dictionary';

interface CoverTabProps {
  onNavigateTab: (tab: FolderTabId) => void;
}

export default function CoverTab({ onNavigateTab }: CoverTabProps) {
  const { copy } = useLocale();
  const { cover } = copy;

  return (
    <div className="panel-reveal my-auto grid flex-1 grid-cols-1 items-center gap-8 py-2 sm:py-3 lg:grid-cols-12 lg:gap-10 lg:py-0">
      <div className="order-2 space-y-5 lg:order-1 lg:col-span-7">
        <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
          <span className="h-2 w-2 rounded-full bg-[var(--status-green)]" aria-hidden="true" />
          <span>{cover.status}</span>
        </div>

        <div className="space-y-2.5">
          <p className="text-sm font-bold tracking-wide text-[var(--accent)]">{cover.name}</p>
          <h1 className="font-display-heading text-3xl font-bold leading-[1.06] text-[var(--text-primary)] sm:text-5xl">
            {cover.headlineLine1}
            <br />
            <span className="text-[var(--accent)]">{cover.headlineLine2}</span>
          </h1>
        </div>

        <p className="max-w-md text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
          {cover.subcopy}
        </p>

        <div className="flex flex-wrap gap-3 pt-1">
          <button
            type="button"
            onClick={() => onNavigateTab('craft')}
            className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-full bg-[var(--btn-primary-bg)] px-6 py-2.5 text-sm font-bold text-[var(--btn-primary-fg)] transition hover:opacity-90 cursor-pointer"
          >
            <span>{cover.ctaCraft}</span>
            <span aria-hidden="true">→</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab('contact')}
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-card)] px-6 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent)] cursor-pointer"
          >
            {cover.ctaContact}
          </button>
        </div>

        <dl className="grid grid-cols-1 gap-3 border-t border-[var(--border-hairline)] pt-5 sm:grid-cols-3">
          {cover.highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] px-3.5 py-2.5"
            >
              <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
                {item.label}
              </dt>
              <dd className="mt-1 text-xs font-medium leading-snug text-[var(--text-muted)]">
                {item.detail}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="order-1 mx-auto w-full max-w-[260px] sm:max-w-[310px] lg:order-2 lg:col-span-5 lg:ml-auto lg:mr-0 lg:max-w-[370px]">
        <figure className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-mat)] p-3 shadow-xl">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-[var(--bg-warm)]">
            <Image
              src="/img/jesus-valero-ghibli.jpg"
              alt={cover.portraitAlt}
              fill
              priority
              sizes="(max-width: 768px) 260px, 340px"
              className="object-cover object-top"
            />
          </div>
          <figcaption className="flex items-center justify-between px-1 pt-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
            <span>{cover.portraitCaptionLeft}</span>
            <span>{cover.portraitCaptionRight}</span>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
