'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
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

export const LOCALE_STORAGE_KEY = 'portfolio-locale';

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
    // Ignore storage access errors (e.g., private browsing / blocked site data)
  }
}

function detectBrowserLocale(): Locale {
  if (typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('es')) {
    return 'es';
  }
  return 'en';
}

function createThemeStore() {
  let override: ColorSchemePreference | null = null;
  const listeners = new Set<() => void>();

  const emit = () => {
    for (const listener of listeners) {
      listener();
    }
  };

  const handleStorage = (event: StorageEvent) => {
    if (event.key === COLOR_SCHEME_STORAGE_KEY || event.key === null) {
      override =
        event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : 'system';
      applyColorSchemeMeta(override);
      emit();
    }
  };

  return {
    getSnapshot(): ColorSchemePreference {
      return override ?? readStoredColorScheme();
    },
    setPreference(next: ColorSchemePreference): void {
      override = next;
      writeStoredColorScheme(next);
      applyColorSchemeMeta(next);
      emit();
    },
    subscribe(listener: () => void): () => void {
      if (listeners.size === 0) {
        window.addEventListener('storage', handleStorage);
      }
      listeners.add(listener);

      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) {
          window.removeEventListener('storage', handleStorage);
        }
      };
    }
  };
}

function createLocaleStore() {
  let override: Locale | null = null;
  const listeners = new Set<() => void>();

  const emit = () => {
    for (const listener of listeners) {
      listener();
    }
  };

  const handleStorage = (event: StorageEvent) => {
    if (event.key === LOCALE_STORAGE_KEY) {
      override = event.newValue === 'es' || event.newValue === 'en' ? event.newValue : null;
      emit();
    } else if (event.key === null) {
      override = null;
      emit();
    }
  };

  return {
    getSnapshot(): Locale {
      if (override !== null) {
        return override;
      }
      return readStoredLocale() ?? detectBrowserLocale();
    },
    setLocale(next: Locale): void {
      override = next;
      writeStoredLocale(next);
      document.documentElement.lang = next;
      emit();
    },
    subscribe(listener: () => void): () => void {
      if (listeners.size === 0) {
        window.addEventListener('storage', handleStorage);
      }
      listeners.add(listener);

      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) {
          window.removeEventListener('storage', handleStorage);
        }
      };
    }
  };
}

function subscribeSystemTheme(listener: () => void): () => void {
  const mediaQuery = window.matchMedia?.('(prefers-color-scheme: dark)');
  if (!mediaQuery || typeof mediaQuery.addEventListener !== 'function') {
    return () => {};
  }
  const handleChange = () => {
    listener();
  };
  mediaQuery.addEventListener('change', handleChange);
  return () => {
    mediaQuery.removeEventListener('change', handleChange);
  };
}

const getServerPreference = (): ColorSchemePreference => 'system';
const getServerSystemTheme = (): ResolvedTheme => 'light';
const getServerLocale = (): Locale => 'en';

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
  const [themeStore] = useState(createThemeStore);
  const [localeStore] = useState(createLocaleStore);

  const preference = useSyncExternalStore(
    themeStore.subscribe,
    themeStore.getSnapshot,
    getServerPreference
  );

  const systemTheme = useSyncExternalStore(
    subscribeSystemTheme,
    getSystemTheme,
    getServerSystemTheme
  );

  const locale = useSyncExternalStore(
    localeStore.subscribe,
    localeStore.getSnapshot,
    getServerLocale
  );

  useEffect(() => {
    applyColorSchemeMeta(preference);
  }, [preference]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const resolvedTheme = resolveTheme(preference, systemTheme);

  const toggleTheme = useCallback(() => {
    const currentSystem = getSystemTheme();
    const currentRendered = resolveTheme(themeStore.getSnapshot(), currentSystem);
    const next = computeNextColorScheme(currentRendered, currentSystem);
    themeStore.setPreference(next);
  }, [themeStore]);

  const setLocale = useCallback(
    (next: Locale) => {
      localeStore.setLocale(next);
    },
    [localeStore]
  );

  const toggleLocale = useCallback(() => {
    const next: Locale = localeStore.getSnapshot() === 'es' ? 'en' : 'es';
    localeStore.setLocale(next);
  }, [localeStore]);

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
