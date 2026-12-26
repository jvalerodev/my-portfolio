import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  COLOR_SCHEME_STORAGE_KEY,
  applyColorSchemeMeta,
  computeNextColorScheme,
  readStoredColorScheme,
  resolveTheme,
  writeStoredColorScheme
} from '../theme';

describe('theme helpers', () => {
  beforeEach(() => {
    document.head.innerHTML = '<meta name="color-scheme" content="light dark">';
    localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('follows the MWG two-state toggle rule relative to system preference', () => {
    // OS is light, currently rendered light -> pin dark
    expect(computeNextColorScheme('light', 'light')).toBe('dark');
    // OS is light, currently rendered dark -> revert to system (remove override)
    expect(computeNextColorScheme('dark', 'light')).toBe('system');
    // OS is dark, currently rendered dark -> pin light
    expect(computeNextColorScheme('dark', 'dark')).toBe('light');
    // OS is dark, currently rendered light -> revert to system
    expect(computeNextColorScheme('light', 'dark')).toBe('system');
  });

  it('resolves system preference cleanly', () => {
    expect(resolveTheme('system', 'dark')).toBe('dark');
    expect(resolveTheme('system', 'light')).toBe('light');
    expect(resolveTheme('dark', 'light')).toBe('dark');
    expect(resolveTheme('light', 'dark')).toBe('light');
  });

  it('updates meta[name="color-scheme"] content', () => {
    applyColorSchemeMeta('dark');
    expect(document.querySelector('meta[name="color-scheme"]')?.getAttribute('content')).toBe(
      'dark'
    );

    applyColorSchemeMeta('system');
    expect(document.querySelector('meta[name="color-scheme"]')?.getAttribute('content')).toBe(
      'light dark'
    );
  });

  it('persists overrides and clears storage when reverting to system', () => {
    writeStoredColorScheme('dark');
    expect(localStorage.getItem(COLOR_SCHEME_STORAGE_KEY)).toBe('dark');
    expect(readStoredColorScheme()).toBe('dark');

    writeStoredColorScheme('system');
    expect(localStorage.getItem(COLOR_SCHEME_STORAGE_KEY)).toBeNull();
    expect(readStoredColorScheme()).toBe('system');
  });

  it('handles localStorage SecurityError gracefully without throwing', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError');
    });
    vi.spyOn(Storage.prototype, 'removeItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError');
    });

    expect(() => readStoredColorScheme()).not.toThrow();
    expect(readStoredColorScheme()).toBe('system');
    expect(() => writeStoredColorScheme('dark')).not.toThrow();
    expect(() => writeStoredColorScheme('system')).not.toThrow();
  });
});
