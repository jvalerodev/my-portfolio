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
    <div className="panel-reveal space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
        <div>
          <h2 className="font-display-heading text-2xl font-bold text-[var(--text-primary)] sm:text-4xl">
            {craft.title}
          </h2>
          <p className="mt-1.5 text-sm text-[var(--text-muted)]">{craft.subtitle}</p>
        </div>
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
          {craft.counter}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {craft.items.map((item) => (
          <article
            key={item.num}
            className={`interactive-lift flex flex-col justify-between gap-4 rounded-2xl border p-5 ${getSurfaceClasses(item.surface)} ${
              item.span === 'wide' ? 'lg:col-span-7' : 'lg:col-span-5'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-chip)] text-[var(--accent)]">
                    {renderSpecialtyIcon(item.icon)}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    {item.tag}
                  </span>
                </div>
                <span className="font-mono text-xs font-bold text-[var(--accent)]">{item.num}</span>
              </div>

              <h3 className="font-display-heading text-lg font-bold leading-snug text-[var(--text-primary)] sm:text-xl">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--text-muted)]">{item.desc}</p>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-[var(--border-hairline)] pt-3">
              {item.bullets.map((bullet) => (
                <span
                  key={bullet}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-chip)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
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

      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] px-4 py-3.5">
        <span className="mr-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
          {craft.stackLabel}
        </span>
        {CORE_TOOLBOX.map((tech) => (
          <span
            key={tech}
            className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-paper)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
