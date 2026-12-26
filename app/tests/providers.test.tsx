import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Providers, { LOCALE_STORAGE_KEY, useLocale, useTheme } from '../providers';
import { COLOR_SCHEME_STORAGE_KEY } from '@/lib/theme/theme';

function TestConsumer() {
  const { preference, resolvedTheme, toggleTheme } = useTheme();
  const { locale, copy, setLocale, toggleLocale } = useLocale();

  return (
    <div>
      <span data-testid="preference">{preference}</span>
      <span data-testid="resolved">{resolvedTheme}</span>
      <span data-testid="locale">{locale}</span>
      <span data-testid="tab-cover">{copy.tabs.cover}</span>
      <button type="button" onClick={toggleTheme}>
        Toggle theme
      </button>
      <button type="button" onClick={toggleLocale}>
        Toggle locale
      </button>
      <button type="button" onClick={() => setLocale('es')}>
        Set ES
      </button>
    </div>
  );
}

function createMatchMediaMock(initialDark: boolean) {
  let matches = initialDark;
  const listeners = new Set<(event: MediaQueryListEvent) => void>();

  const mql = {
    get matches() {
      return matches;
    },
    media: '(prefers-color-scheme: dark)',
    onchange: null,
    addEventListener: vi.fn((type: string, cb: (event: MediaQueryListEvent) => void) => {
      if (type === 'change') listeners.add(cb);
    }),
    removeEventListener: vi.fn((type: string, cb: (event: MediaQueryListEvent) => void) => {
      if (type === 'change') listeners.delete(cb);
    }),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn()
  };

  return {
    mql,
    setDark(nextDark: boolean) {
      matches = nextDark;
      const event = { matches: nextDark, media: mql.media } as MediaQueryListEvent;
      for (const listener of listeners) {
        listener(event);
      }
    }
  };
}

describe('Providers', () => {
  beforeEach(() => {
    document.head.innerHTML = '<meta name="color-scheme" content="light dark">';
    document.documentElement.lang = 'en';
    localStorage.clear();
    vi.spyOn(navigator, 'language', 'get').mockReturnValue('en-US');
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('defaults to English and system theme and detects Spanish browser locale without persisting', () => {
    const media = createMatchMediaMock(false);
    vi.spyOn(window, 'matchMedia').mockReturnValue(media.mql as unknown as MediaQueryList);

    const { unmount } = render(
      <Providers>
        <TestConsumer />
      </Providers>
    );

    expect(screen.getByTestId('preference')).toHaveTextContent('system');
    expect(screen.getByTestId('resolved')).toHaveTextContent('light');
    expect(screen.getByTestId('locale')).toHaveTextContent('en');
    expect(screen.getByTestId('tab-cover')).toHaveTextContent('Cover');
    expect(document.documentElement.lang).toBe('en');
    unmount();

    vi.spyOn(navigator, 'language', 'get').mockReturnValue('es-VE');
    render(
      <Providers>
        <TestConsumer />
      </Providers>
    );

    expect(screen.getByTestId('locale')).toHaveTextContent('es');
    expect(screen.getByTestId('tab-cover')).toHaveTextContent('Portada');
    expect(document.documentElement.lang).toBe('es');
    expect(localStorage.getItem(LOCALE_STORAGE_KEY)).toBeNull();
  });

  it('toggles theme and locale and syncs DOM metadata and localStorage', async () => {
    const user = userEvent.setup();
    const media = createMatchMediaMock(false);
    vi.spyOn(window, 'matchMedia').mockReturnValue(media.mql as unknown as MediaQueryList);

    render(
      <Providers>
        <TestConsumer />
      </Providers>
    );

    await user.click(screen.getByRole('button', { name: 'Toggle theme' }));
    expect(screen.getByTestId('preference')).toHaveTextContent('dark');
    expect(screen.getByTestId('resolved')).toHaveTextContent('dark');
    expect(localStorage.getItem(COLOR_SCHEME_STORAGE_KEY)).toBe('dark');
    expect(document.querySelector('meta[name="color-scheme"]')?.getAttribute('content')).toBe(
      'dark'
    );

    await user.click(screen.getByRole('button', { name: 'Toggle theme' }));
    expect(screen.getByTestId('preference')).toHaveTextContent('system');
    expect(screen.getByTestId('resolved')).toHaveTextContent('light');
    expect(localStorage.getItem(COLOR_SCHEME_STORAGE_KEY)).toBeNull();
    expect(document.querySelector('meta[name="color-scheme"]')?.getAttribute('content')).toBe(
      'light dark'
    );

    await user.click(screen.getByRole('button', { name: 'Toggle locale' }));
    expect(screen.getByTestId('locale')).toHaveTextContent('es');
    expect(document.documentElement.lang).toBe('es');
    expect(localStorage.getItem(LOCALE_STORAGE_KEY)).toBe('es');
  });

  it('reacts to OS matchMedia changes and cross-tab storage events', () => {
    const media = createMatchMediaMock(false);
    vi.spyOn(window, 'matchMedia').mockReturnValue(media.mql as unknown as MediaQueryList);

    render(
      <Providers>
        <TestConsumer />
      </Providers>
    );

    expect(screen.getByTestId('resolved')).toHaveTextContent('light');

    act(() => {
      media.setDark(true);
    });
    expect(screen.getByTestId('resolved')).toHaveTextContent('dark');

    act(() => {
      window.dispatchEvent(
        new StorageEvent('storage', {
          key: COLOR_SCHEME_STORAGE_KEY,
          newValue: 'light'
        })
      );
    });
    expect(screen.getByTestId('preference')).toHaveTextContent('light');
    expect(screen.getByTestId('resolved')).toHaveTextContent('light');
    expect(document.querySelector('meta[name="color-scheme"]')?.getAttribute('content')).toBe(
      'light'
    );

    act(() => {
      window.dispatchEvent(
        new StorageEvent('storage', {
          key: LOCALE_STORAGE_KEY,
          newValue: 'es'
        })
      );
    });
    expect(screen.getByTestId('locale')).toHaveTextContent('es');
    expect(document.documentElement.lang).toBe('es');
  });

  it('switches theme and locale in memory even when localStorage throws SecurityError', async () => {
    const user = userEvent.setup();
    const media = createMatchMediaMock(false);
    vi.spyOn(window, 'matchMedia').mockReturnValue(media.mql as unknown as MediaQueryList);

    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError');
    });
    vi.spyOn(Storage.prototype, 'removeItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError');
    });

    render(
      <Providers>
        <TestConsumer />
      </Providers>
    );

    await user.click(screen.getByRole('button', { name: 'Toggle theme' }));
    expect(screen.getByTestId('preference')).toHaveTextContent('dark');
    expect(screen.getByTestId('resolved')).toHaveTextContent('dark');
    expect(document.querySelector('meta[name="color-scheme"]')?.getAttribute('content')).toBe(
      'dark'
    );

    await user.click(screen.getByRole('button', { name: 'Toggle theme' }));
    expect(screen.getByTestId('preference')).toHaveTextContent('system');
    expect(screen.getByTestId('resolved')).toHaveTextContent('light');

    await user.click(screen.getByRole('button', { name: 'Toggle locale' }));
    expect(screen.getByTestId('locale')).toHaveTextContent('es');
    expect(document.documentElement.lang).toBe('es');
  });
});
