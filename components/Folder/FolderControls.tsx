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
    <div className="flex shrink-0 items-center gap-1.5 pb-1.5">
      <button
        type="button"
        onClick={toggleLocale}
        aria-label={langAriaLabel}
        className="inline-flex h-9 min-w-10 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] px-2.5 font-mono text-xs font-semibold uppercase text-[var(--text-primary)] transition hover:border-[var(--accent)] cursor-pointer"
      >
        {locale.toUpperCase()}
      </button>

      <button
        type="button"
        onClick={toggleTheme}
        aria-label={themeAriaLabel}
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-primary)] transition hover:border-[var(--accent)] cursor-pointer"
      >
        {resolvedTheme === 'dark' ? <SunIcon /> : <MoonIcon />}
      </button>
    </div>
  );
}
