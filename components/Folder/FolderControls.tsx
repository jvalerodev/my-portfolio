'use client';

import { useLocale, useTheme } from '@/app/providers';
import { MoonIcon, SunIcon } from '@/components/Icons';

export default function FolderControls() {
  const { locale, copy, toggleLocale } = useLocale();
  const { resolvedTheme, toggleTheme } = useTheme();

  const langAriaLabel =
    locale === 'es' ? copy.controls.switchToEnglish : copy.controls.switchToSpanish;
  const themeAriaLabel =
    resolvedTheme === 'dark' ? copy.controls.switchToLight : copy.controls.switchToDark;

  return (
    <div className="flex shrink-0 items-center gap-1 pb-1.5 sm:gap-1.5">
      <button
        type="button"
        onClick={toggleLocale}
        aria-label={langAriaLabel}
        className="inline-flex h-8 min-w-7 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] px-1.5 font-mono text-[10px] font-semibold uppercase text-[var(--text-primary)] transition hover:border-[var(--accent)] sm:h-9 sm:min-w-10 sm:px-2.5 sm:text-xs cursor-pointer"
      >
        {locale.toUpperCase()}
      </button>

      <button
        type="button"
        onClick={toggleTheme}
        aria-label={themeAriaLabel}
        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-primary)] transition hover:border-[var(--accent)] sm:h-9 sm:w-9 cursor-pointer"
      >
        {resolvedTheme === 'dark' ? <SunIcon /> : <MoonIcon />}
      </button>
    </div>
  );
}
