import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Providers, { useLocale } from '@/app/providers';
import ContactTab from '../index';

function LocaleToggleHarness() {
  const { toggleLocale } = useLocale();
  return (
    <button type="button" onClick={toggleLocale}>
      Toggle locale
    </button>
  );
}

function renderContact(withLocaleToggle = false) {
  return render(
    <Providers>
      {withLocaleToggle && <LocaleToggleHarness />}
      <ContactTab />
    </Providers>
  );
}

describe('ContactTab & ContactForm', () => {
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem('portfolio-locale', 'en');
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('renders Venezuela-only location, GitHub and LinkedIn links, and never Mérida/Instagram/Facebook', () => {
    const { container } = renderContact();

    expect(screen.getByText('jvalerodev@gmail.com')).toBeInTheDocument();
    expect(screen.getByText(/Venezuela · Remote/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /GitHub/i })).toHaveAttribute(
      'href',
      'https://github.com/jvalerodev'
    );
    expect(screen.getByRole('link', { name: /LinkedIn/i })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/jesusvalerog'
    );

    const text = container.textContent ?? '';
    expect(text).not.toMatch(/mérida|merida/i);
    expect(text).not.toMatch(/instagram/i);
    expect(text).not.toMatch(/facebook/i);
    expect(text).not.toMatch(/412\s*765/);
    expect(text).not.toMatch(/available/i);
  });

  it('copies email to clipboard and announces copied state', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true
    });

    renderContact();

    const copyBtn = screen.getByRole('button', { name: /copy email address/i });
    await user.click(copyBtn);

    expect(writeText).toHaveBeenCalledWith('jvalerodev@gmail.com');
    expect(screen.getByText('Copied!')).toBeInTheDocument();
  });

  it('does not falsely announce copied when clipboard API is unavailable or rejects', async () => {
    const user = userEvent.setup();
    Object.defineProperty(navigator, 'clipboard', {
      value: undefined,
      configurable: true
    });

    renderContact();

    const copyBtn = screen.getByRole('button', { name: /copy email address/i });
    await user.click(copyBtn);
    expect(screen.queryByText('Copied!')).not.toBeInTheDocument();
    expect(screen.getByText('Copy')).toBeInTheDocument();

    const writeText = vi.fn().mockRejectedValue(new DOMException('Denied', 'NotAllowedError'));
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true
    });

    await user.click(copyBtn);
    expect(writeText).toHaveBeenCalledWith('jvalerodev@gmail.com');
    expect(screen.queryByText('Copied!')).not.toBeInTheDocument();
  });

  it('renders accessible labels, hidden honeypot, focuses first invalid field, and updates errors on locale switch', async () => {
    const user = userEvent.setup();
    const { container } = renderContact(true);

    const nameInput = screen.getByLabelText(/name/i);
    const emailInput = screen.getByLabelText(/^email address/i);
    const subjectInput = screen.getByLabelText(/subject/i);
    const msgInput = screen.getByLabelText(/^message/i);
    const honeypot = container.querySelector('input[name="website"]');

    expect(emailInput).toHaveAttribute('type', 'email');
    expect(emailInput).toHaveAttribute('autocomplete', 'email');
    expect(nameInput).toHaveAttribute('autocomplete', 'name');
    expect(honeypot).toHaveAttribute('tabindex', '-1');
    expect(honeypot).toHaveAttribute('aria-hidden', 'true');

    await user.click(screen.getByRole('button', { name: /send message/i }));

    await waitFor(() => {
      expect(nameInput).toHaveAttribute('aria-invalid', 'true');
      expect(emailInput).toHaveAttribute('aria-invalid', 'true');
      expect(subjectInput).toHaveAttribute('aria-invalid', 'true');
      expect(msgInput).toHaveAttribute('aria-invalid', 'true');
    });

    expect(screen.getByText('Name is required.')).toBeInTheDocument();
    expect(nameInput).toHaveAttribute('aria-describedby', 'contact-name-error');
    expect(nameInput).toHaveFocus();

    // Switching locale to Spanish re-validates active errors in Spanish
    await user.click(screen.getByRole('button', { name: /toggle locale/i }));

    await waitFor(() => {
      expect(screen.getByText('El nombre es obligatorio.')).toBeInTheDocument();
    });
    expect(screen.queryByText('Name is required.')).not.toBeInTheDocument();
  });

  it('re-validates only errored fields on locale switch without flagging untouched fields', async () => {
    const user = userEvent.setup();
    renderContact(true);

    const nameInput = screen.getByLabelText(/name/i);
    const emailInput = screen.getByLabelText(/^email address/i);
    const subjectInput = screen.getByLabelText(/subject/i);

    await user.click(nameInput);
    await user.click(screen.getByRole('heading', { name: /send a message/i }));

    await waitFor(() => {
      expect(screen.getByText('Name is required.')).toBeInTheDocument();
    });
    expect(emailInput).not.toHaveAttribute('aria-invalid', 'true');
    expect(subjectInput).not.toHaveAttribute('aria-invalid', 'true');

    await user.click(screen.getByRole('button', { name: /toggle locale/i }));

    await waitFor(() => {
      expect(screen.getByText('El nombre es obligatorio.')).toBeInTheDocument();
    });
    expect(emailInput).not.toHaveAttribute('aria-invalid', 'true');
    expect(subjectInput).not.toHaveAttribute('aria-invalid', 'true');
  });

  it('disables submit while in-flight to prevent double-posts and announces success via semantic <output>', async () => {
    const user = userEvent.setup();
    let resolveFetch!: (value: Response) => void;
    const fetchMock = vi.fn().mockImplementation(
      () =>
        new Promise<Response>((resolve) => {
          resolveFetch = resolve;
        })
    );
    vi.stubGlobal('fetch', fetchMock);

    renderContact();

    await user.type(screen.getByLabelText(/name/i), 'Alex Rivera');
    await user.type(screen.getByLabelText(/^email address/i), 'alex@studio.com');
    await user.type(screen.getByLabelText(/subject/i), 'AI Agents');
    await user.type(screen.getByLabelText(/^message/i), 'Interested in working together.');

    const submitButton = screen.getByRole('button', { name: /send message/i });
    await user.click(submitButton);

    await waitFor(() => {
      expect(submitButton).toBeDisabled();
    });

    await user.click(submitButton);
    expect(fetchMock).toHaveBeenCalledTimes(1);

    resolveFetch(
      new Response(JSON.stringify({ success: true, msg: 'ok' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      })
    );

    await waitFor(() => {
      const status = screen.getByRole('status');
      expect(status.tagName).toBe('OUTPUT');
      expect(status).toHaveTextContent(/message sent successfully/i);
    });
    expect(submitButton).not.toBeDisabled();
  });
});
