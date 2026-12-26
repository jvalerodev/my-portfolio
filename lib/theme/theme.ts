export const COLOR_SCHEME_STORAGE_KEY = 'color-scheme';

export type ColorSchemePreference = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

export function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return 'light';
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function resolveTheme(
  preference: ColorSchemePreference,
  systemTheme: ResolvedTheme
): ResolvedTheme {
  return preference === 'system' ? systemTheme : preference;
}

export function computeNextColorScheme(
  currentRendered: ResolvedTheme,
  systemTheme: ResolvedTheme
): ColorSchemePreference {
  const target: ResolvedTheme = currentRendered === 'dark' ? 'light' : 'dark';
  return target === systemTheme ? 'system' : target;
}

export function readStoredColorScheme(): ColorSchemePreference {
  try {
    const stored = window.localStorage.getItem(COLOR_SCHEME_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
    return 'system';
  } catch {
    return 'system';
  }
}

export function writeStoredColorScheme(preference: ColorSchemePreference): void {
  try {
    if (preference === 'system') {
      window.localStorage.removeItem(COLOR_SCHEME_STORAGE_KEY);
    } else {
      window.localStorage.setItem(COLOR_SCHEME_STORAGE_KEY, preference);
    }
  } catch {
    // Ignore storage access errors (e.g., private browsing / blocked site data)
  }
}

export function applyColorSchemeMeta(preference: ColorSchemePreference): void {
  if (typeof document === 'undefined') return;
  let meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'color-scheme';
    document.head.appendChild(meta);
  }
  meta.content = preference === 'system' ? 'light dark' : preference;
}
