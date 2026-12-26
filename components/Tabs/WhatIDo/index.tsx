'use client';

import { useLocale } from '@/app/providers';
import { LayersIcon, ShieldIcon, SparklesIcon, WorkflowIcon } from '@/components/Icons';
import { CORE_TOOLBOX, type SpecialtyIconName, type SpecialtyItem } from '@/lib/i18n/dictionary';

function renderSpecialtyIcon(icon: SpecialtyIconName) {
  switch (icon) {
    case 'layers':
      return <LayersIcon />;
    case 'sparkles':
      return <SparklesIcon />;
    case 'workflow':
      return <WorkflowIcon />;
    case 'shield':
      return <ShieldIcon />;
  }
}

function getSurfaceClasses(surface: SpecialtyItem['surface']): string {
  switch (surface) {
    case 'warm':
      return 'border-[var(--border-warm)] bg-[var(--bg-warm)]';
    case 'sage':
      return 'border-[var(--border-sage)] bg-[var(--bg-sage)]';
    case 'neutral':
      return 'border-[var(--border-hairline)] bg-[var(--bg-card)]';
  }
}

export default function WhatIDoTab() {
  const { copy } = useLocale();
  const { craft } = copy;

  return (
    <div className="panel-reveal flex flex-1 flex-col justify-between gap-3.5">
      <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[var(--border-hairline)] pb-2.5">
        <div>
          <h2 className="font-display-heading text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
            {craft.title}
          </h2>
          <p className="mt-0.5 text-xs text-[var(--text-muted)] sm:text-sm">{craft.subtitle}</p>
        </div>
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
          {craft.counter}
        </span>
      </div>

      <div className="grid flex-1 grid-cols-1 gap-3.5 lg:grid-cols-12">
        {craft.items.map((item) => (
          <article
            key={item.num}
            className={`interactive-lift flex flex-col justify-between gap-3 rounded-2xl border p-4 sm:px-5 sm:py-4 ${getSurfaceClasses(item.surface)} ${
              item.span === 'wide' ? 'lg:col-span-7' : 'lg:col-span-5'
            }`}
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-chip)] text-[var(--accent)]">
                    {renderSpecialtyIcon(item.icon)}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    {item.tag}
                  </span>
                </div>
                <span className="font-mono text-xs font-bold text-[var(--accent)]">{item.num}</span>
              </div>

              <h3 className="font-display-heading text-base font-bold leading-snug text-[var(--text-primary)] sm:text-lg">
                {item.title}
              </h3>
              <p className="text-xs leading-relaxed text-[var(--text-muted)] sm:text-[13px]">
                {item.desc}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 border-t border-[var(--border-hairline)] pt-2.5">
              {item.bullets.map((bullet) => (
                <span
                  key={bullet}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-chip)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-primary)]"
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                    aria-hidden="true"
                  />
                  {bullet}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] px-4 py-2.5">
        <span className="mr-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
          {craft.stackLabel}
        </span>
        {CORE_TOOLBOX.map((tech) => (
          <span
            key={tech}
            className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-paper)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-primary)]"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
