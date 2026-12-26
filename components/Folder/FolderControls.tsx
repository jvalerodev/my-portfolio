'use client';

import { useLocale, useTheme } from '@/app/providers';
import { MoonIcon, SunIcon } from '@/components/Icons';

interface FolderControlsProps {
  yearSuffix: string;
}

export default function FolderControls({ yearSuffix }: FolderControlsProps) {
  const { locale, copy, toggleLocale } = useLocale();
  const { resolvedTheme, toggleTheme } = useTheme();

  const langAriaLabel =
    locale === 'es' ? copy.controls.switchToEnglish : copy.controls.switchToSpanish;
  const themeAriaLabel =
    resolvedTheme === 'dark' ? copy.controls.switchToLight : copy.controls.switchToDark;

  return (
    <div className="folder-utility-tab relative z-10 -mb-px flex shrink-0 items-center rounded-t-xl border border-b-[var(--border-paper)] border-[var(--border-paper)] bg-[var(--folder-sheet-mid)] sm:rounded-t-2xl">
      <span
        aria-hidden="true"
        className="hidden border-r border-[var(--border-hairline)] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)] md:inline"
      >
        FILE // JV-{yearSuffix}
      </span>

      <button
        type="button"
        onClick={toggleLocale}
        aria-label={langAriaLabel}
        className="inline-flex h-8 min-w-8 items-center justify-center border-r border-[var(--border-hairline)] px-2 font-mono text-[10px] font-semibold uppercase text-[var(--text-primary)] transition hover:bg-[var(--bg-card)] hover:text-[var(--accent)] sm:h-9 sm:min-w-10 sm:px-3 sm:text-xs cursor-pointer"
      >
        {locale.toUpperCase()}
      </button>

      <button
        type="button"
        onClick={toggleTheme}
        aria-label={themeAriaLabel}
        className="inline-flex h-8 w-8 items-center justify-center rounded-tr-xl text-[var(--text-primary)] transition hover:bg-[var(--bg-card)] hover:text-[var(--accent)] sm:h-9 sm:w-10 sm:rounded-tr-2xl cursor-pointer"
      >
        {resolvedTheme === 'dark' ? <SunIcon /> : <MoonIcon />}
      </button>
    </div>
  );
}
