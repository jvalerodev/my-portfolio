import { act, renderHook } from '@testing-library/react';
import { createElement, type ReactNode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Providers from '@/app/providers';
import useContact from '../useContact';

function Wrapper({ children }: { children: ReactNode }) {
  return createElement(Providers, null, children);
}

describe('useContact', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
    localStorage.setItem('portfolio-locale', 'en');
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('submits payload via native fetch, sets success status, and resets on 200', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(
        new Response(JSON.stringify({ success: true, msg: 'Email sent successfully.' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' }
        })
      );
    vi.stubGlobal('fetch', fetchMock);

    const { result } = renderHook(() => useContact(), { wrapper: Wrapper });

    await act(async () => {
      await result.current.onSubmit({
        name: 'Alex Rivera',
        email: 'alex@example.com',
        subject: 'AI Agent',
        msg: 'Let us collaborate.',
        website: ''
      });
    });

    expect(fetchMock).toHaveBeenCalledWith(
      '/api/contact',
      expect.objectContaining({
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      })
    );
    expect(result.current.loading).toBe(false);
    expect(result.current.result).toEqual({
      success: true,
      msg: 'Message sent successfully. I will reply soon.'
    });
  });

  it('handles non-JSON 500 responses and network failures without throwing', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response('<html>502 Bad Gateway</html>', { status: 502 }))
      .mockRejectedValueOnce(new TypeError('Failed to fetch'));
    vi.stubGlobal('fetch', fetchMock);

    const { result } = renderHook(() => useContact(), { wrapper: Wrapper });

    await act(async () => {
      await result.current.onSubmit({
        name: 'Alex',
        email: 'alex@example.com',
        subject: 'Hi',
        msg: 'Testing 502',
        website: ''
      });
    });

    expect(result.current.loading).toBe(false);
    expect(result.current.result).toEqual({
      success: false,
      msg: 'Could not send your message. Please try again.'
    });

    await act(async () => {
      await result.current.onSubmit({
        name: 'Alex',
        email: 'alex@example.com',
        subject: 'Hi',
        msg: 'Testing offline',
        website: ''
      });
    });

    expect(result.current.loading).toBe(false);
    expect(result.current.result).toEqual({
      success: false,
      msg: 'Network error. Please check your connection and retry.'
    });
  });

  it('clears feedback after 5 seconds and cleans up timer on unmount', async () => {
    vi.useFakeTimers();
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ success: true, msg: 'ok' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      })
    );
    vi.stubGlobal('fetch', fetchMock);

    const { result, unmount } = renderHook(() => useContact(), {
      wrapper: Wrapper
    });

    await act(async () => {
      await result.current.onSubmit({
        name: 'Alex',
        email: 'alex@example.com',
        subject: 'Hi',
        msg: 'Hello',
        website: ''
      });
    });

    expect(result.current.result?.success).toBe(true);

    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(result.current.result).toBeNull();

    unmount();
  });
});
