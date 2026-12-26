'use client';

import { useLocale } from '@/app/providers';
import { CompassIcon, CpuIcon, ZapIcon } from '@/components/Icons';
import { CAREER_START_YEAR, type PrincipleIconName } from '@/lib/i18n/dictionary';

interface AboutTabProps {
  currentYear: number;
}

function renderPrincipleIcon(icon: PrincipleIconName) {
  switch (icon) {
    case 'compass':
      return <CompassIcon />;
    case 'cpu':
      return <CpuIcon />;
    case 'zap':
      return <ZapIcon />;
  }
}

export default function AboutTab({ currentYear }: AboutTabProps) {
  const { copy } = useLocale();
  const { about } = copy;
  const years = Math.max(1, currentYear - CAREER_START_YEAR);

  return (
    <div className="panel-reveal flex flex-1 flex-col justify-between gap-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
        <h2 className="font-display-heading text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
          {about.title}
        </h2>
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
          {about.eyebrow}
        </span>
      </div>

      <div className="grid flex-1 grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        {/* Left Column: Experience Highlight + Vertical Workflow */}
        <div className="flex flex-col gap-4 lg:col-span-5">
          <div className="flex items-end justify-between gap-3 rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-warm)] p-5">
            <div>
              <p className="font-display-heading text-3xl font-bold leading-none text-[var(--accent)] sm:text-4xl">
                {years}+ {about.expUnit}
              </p>
              <p className="mt-1.5 max-w-[200px] text-xs leading-snug text-[var(--text-muted)] sm:text-sm">
                {about.expSub}
              </p>
            </div>
            <span className="shrink-0 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-chip)] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-primary)]">
              {CAREER_START_YEAR} — {currentYear}
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-4 sm:p-5">
            <h3 className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
              {about.workflowTitle}
            </h3>
            <ol className="flex flex-1 flex-col justify-between gap-2.5">
              {about.workflow.map((step) => (
                <li key={step.num} className="flex items-start gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--border-warm)] bg-[var(--bg-warm)] font-mono text-[11px] font-bold text-[var(--accent)]">
                    {step.num}
                  </span>
                  <div>
                    <p className="font-display-heading text-sm font-bold text-[var(--text-primary)]">
                      {step.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-muted)]">
                      {step.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Right Column: Narrative + Principles + Current Focus */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-7">
          <div className="space-y-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5">
            <h3 className="font-display-heading text-lg font-bold leading-snug text-[var(--text-primary)] sm:text-xl">
              {about.headline}
            </h3>
            <p className="text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
              {about.body}
            </p>
          </div>

          <ul className="flex flex-1 flex-col justify-evenly divide-y divide-[var(--border-hairline)] rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)]">
            {about.principles.map((item) => (
              <li key={item.title} className="flex items-start gap-3.5 p-3.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[var(--border-sage)] bg-[var(--bg-sage)] text-[var(--sage-ink)]">
                  {renderPrincipleIcon(item.icon)}
                </span>
                <div>
                  <p className="font-display-heading text-sm font-bold text-[var(--text-primary)]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-muted)]">
                    {item.desc}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[var(--border-sage)] bg-[var(--bg-sage)] px-4 py-2.5 text-[var(--sage-ink)]">
            <span className="mr-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em]">
              {about.focusTitle}:
            </span>
            {about.focusTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-[var(--bg-chip)] px-3 py-0.5 text-xs font-medium text-[var(--text-primary)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
