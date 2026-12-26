import { act, renderHook } from '@testing-library/react';
import { createElement, type ReactNode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Providers, { useLocale } from '@/app/providers';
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
    const fetchMock = vi.fn().mockResolvedValue(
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

  it('guards against concurrent double submissions while a request is in flight', async () => {
    let resolveFetch!: (value: Response) => void;
    const fetchMock = vi.fn().mockImplementation(
      () =>
        new Promise<Response>((resolve) => {
          resolveFetch = resolve;
        })
    );
    vi.stubGlobal('fetch', fetchMock);

    const { result } = renderHook(() => useContact(), { wrapper: Wrapper });

    const payload = {
      name: 'Alex Rivera',
      email: 'alex@example.com',
      subject: 'AI Agent',
      msg: 'Double submit test',
      website: ''
    };

    let firstSubmit!: Promise<void>;
    let secondSubmit!: Promise<void>;
    act(() => {
      firstSubmit = result.current.onSubmit(payload);
      secondSubmit = result.current.onSubmit(payload);
    });

    expect(result.current.loading).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(1);

    await act(async () => {
      resolveFetch(
        new Response(JSON.stringify({ success: true, msg: 'ok' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' }
        })
      );
      await Promise.all([firstSubmit, secondSubmit]);
    });

    expect(result.current.loading).toBe(false);
    expect(fetchMock).toHaveBeenCalledTimes(1);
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

  it('clears feedback after 5 seconds and cancels pending timer on unmount', async () => {
    vi.useFakeTimers();
    const clearTimeoutSpy = vi.spyOn(window, 'clearTimeout');
    const fetchMock = vi.fn().mockImplementation(() =>
      Promise.resolve(
        new Response(JSON.stringify({ success: true, msg: 'ok' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' }
        })
      )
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
    expect(vi.getTimerCount()).toBe(1);

    unmount();
    expect(clearTimeoutSpy).toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(0);

    // Also verify normal 5s auto-dismiss on a mounted hook
    const second = renderHook(() => useContact(), { wrapper: Wrapper });
    await act(async () => {
      await second.result.current.onSubmit({
        name: 'Alex',
        email: 'alex@example.com',
        subject: 'Hi',
        msg: 'Hello again',
        website: ''
      });
    });

    expect(second.result.current.result?.success).toBe(true);
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(second.result.current.result).toBeNull();
    second.unmount();
  });

  it('uses the updated locale when switching ES/EN during an in-flight submission and while feedback is visible', async () => {
    let resolveFetch!: (value: Response) => void;
    const fetchMock = vi.fn().mockImplementation(
      () =>
        new Promise<Response>((resolve) => {
          resolveFetch = resolve;
        })
    );
    vi.stubGlobal('fetch', fetchMock);

    const { result } = renderHook(
      () => ({
        contact: useContact(),
        locale: useLocale()
      }),
      { wrapper: Wrapper }
    );

    let submitPromise!: Promise<void>;
    act(() => {
      submitPromise = result.current.contact.onSubmit({
        name: 'Alex',
        email: 'alex@example.com',
        subject: 'Hi',
        msg: 'Locale test',
        website: ''
      });
    });

    // Switch to Spanish while request is still in-flight
    act(() => {
      result.current.locale.setLocale('es');
    });

    await act(async () => {
      resolveFetch(
        new Response(JSON.stringify({ success: true, msg: 'ok' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' }
        })
      );
      await submitPromise;
    });

    expect(result.current.contact.result).toEqual({
      success: true,
      msg: 'Mensaje enviado con éxito. Te responderé pronto.'
    });

    // Switch back to English while banner is still visible
    act(() => {
      result.current.locale.setLocale('en');
    });

    expect(result.current.contact.result).toEqual({
      success: true,
      msg: 'Message sent successfully. I will reply soon.'
    });
  });
});
