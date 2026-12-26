'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode
} from 'react';
import { dictionary, type Locale, type PortfolioCopy } from '@/lib/i18n/dictionary';
import {
  COLOR_SCHEME_STORAGE_KEY,
  applyColorSchemeMeta,
  computeNextColorScheme,
  getSystemTheme,
  readStoredColorScheme,
  resolveTheme,
  writeStoredColorScheme,
  type ColorSchemePreference,
  type ResolvedTheme
} from '@/lib/theme/theme';

const LOCALE_STORAGE_KEY = 'portfolio-locale';

interface ThemeContextValue {
  preference: ColorSchemePreference;
  resolvedTheme: ResolvedTheme;
  toggleTheme: () => void;
}

interface LocaleContextValue {
  locale: Locale;
  copy: PortfolioCopy;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);
const LocaleContext = createContext<LocaleContextValue | null>(null);

function readStoredLocale(): Locale | null {
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (stored === 'es' || stored === 'en') {
      return stored;
    }
    return null;
  } catch {
    return null;
  }
}

function writeStoredLocale(locale: Locale): void {
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Ignore storage access errors
  }
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within Providers');
  }
  return ctx;
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error('useLocale must be used within Providers');
  }
  return ctx;
}

interface ProvidersProps {
  children: ReactNode;
}

export default function Providers({ children }: ProvidersProps) {
  const [preference, setPreference] = useState<ColorSchemePreference>('system');
  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>('light');
  const [locale, setLocaleState] = useState<Locale>('en');

  useEffect(() => {
    const initialPref = readStoredColorScheme();
    const initialSystem = getSystemTheme();
    setPreference(initialPref);
    setSystemTheme(initialSystem);
    applyColorSchemeMeta(initialPref);

    const mediaQuery = window.matchMedia?.('(prefers-color-scheme: dark)');
    const handleMediaChange = (event: MediaQueryListEvent) => {
      setSystemTheme(event.matches ? 'dark' : 'light');
    };
    mediaQuery?.addEventListener?.('change', handleMediaChange);

    const storedLocale = readStoredLocale();
    if (storedLocale) {
      setLocaleState(storedLocale);
      document.documentElement.lang = storedLocale;
    } else if (navigator.language?.toLowerCase().startsWith('es')) {
      setLocaleState('es');
      document.documentElement.lang = 'es';
    } else {
      document.documentElement.lang = 'en';
    }

    const handleStorage = (event: StorageEvent) => {
      if (event.key === COLOR_SCHEME_STORAGE_KEY) {
        const nextPref: ColorSchemePreference =
          event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : 'system';
        setPreference(nextPref);
        applyColorSchemeMeta(nextPref);
      } else if (
        event.key === LOCALE_STORAGE_KEY &&
        (event.newValue === 'es' || event.newValue === 'en')
      ) {
        setLocaleState(event.newValue);
        document.documentElement.lang = event.newValue;
      }
    };

    window.addEventListener('storage', handleStorage);

    return () => {
      mediaQuery?.removeEventListener?.('change', handleMediaChange);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const resolvedTheme = resolveTheme(preference, systemTheme);

  const toggleTheme = useCallback(() => {
    const currentSystem = getSystemTheme();
    setSystemTheme(currentSystem);
    setPreference((prev) => {
      const currentRendered = resolveTheme(prev, currentSystem);
      const next = computeNextColorScheme(currentRendered, currentSystem);
      writeStoredColorScheme(next);
      applyColorSchemeMeta(next);
      return next;
    });
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    document.documentElement.lang = next;
    writeStoredLocale(next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => {
      const next: Locale = prev === 'es' ? 'en' : 'es';
      document.documentElement.lang = next;
      writeStoredLocale(next);
      return next;
    });
  }, []);

  const themeValue = useMemo<ThemeContextValue>(
    () => ({ preference, resolvedTheme, toggleTheme }),
    [preference, resolvedTheme, toggleTheme]
  );

  const localeValue = useMemo<LocaleContextValue>(
    () => ({
      locale,
      copy: dictionary[locale],
      setLocale,
      toggleLocale
    }),
    [locale, setLocale, toggleLocale]
  );

  return (
    <ThemeContext.Provider value={themeValue}>
      <LocaleContext.Provider value={localeValue}>{children}</LocaleContext.Provider>
    </ThemeContext.Provider>
  );
}
