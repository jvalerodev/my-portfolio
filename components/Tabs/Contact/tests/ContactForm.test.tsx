import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Providers from '@/app/providers';
import ContactTab from '../index';

function renderContact() {
  return render(
    <Providers>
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

  it('renders accessible labels and shows aria-invalid + aria-describedby errors on empty submit', async () => {
    const user = userEvent.setup();
    renderContact();

    const nameInput = screen.getByLabelText(/name/i);
    const emailInput = screen.getByLabelText(/^email address/i);
    const subjectInput = screen.getByLabelText(/subject/i);
    const msgInput = screen.getByLabelText(/^message/i);

    expect(emailInput).toHaveAttribute('type', 'email');
    expect(emailInput).toHaveAttribute('autocomplete', 'email');
    expect(nameInput).toHaveAttribute('autocomplete', 'name');

    await user.click(screen.getByRole('button', { name: /send message/i }));

    await waitFor(() => {
      expect(nameInput).toHaveAttribute('aria-invalid', 'true');
      expect(emailInput).toHaveAttribute('aria-invalid', 'true');
      expect(subjectInput).toHaveAttribute('aria-invalid', 'true');
      expect(msgInput).toHaveAttribute('aria-invalid', 'true');
    });

    expect(screen.getByText('Name is required.')).toBeInTheDocument();
    expect(nameInput).toHaveAttribute('aria-describedby', 'contact-name-error');
  });

  it('disables submit while in-flight to prevent double-posts and announces success via role="status"', async () => {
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
      expect(screen.getByRole('status')).toHaveTextContent(/message sent successfully/i);
    });
    expect(submitButton).not.toBeDisabled();
  });
});
