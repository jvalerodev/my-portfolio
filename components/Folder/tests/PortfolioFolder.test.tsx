import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Providers from '@/app/providers';
import PortfolioFolder from '../PortfolioFolder';

function renderFolder(currentYear = 2026) {
  return render(
    <Providers>
      <PortfolioFolder currentYear={currentYear} />
    </Providers>
  );
}

describe('PortfolioFolder', () => {
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem('portfolio-locale', 'en');
    window.history.replaceState(null, '', '/');
    document.head.innerHTML = '<meta name="color-scheme" content="light dark">';
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders Cover tab by default with single h1, Studio Ghibli portrait, and working CTAs', async () => {
    const user = userEvent.setup();
    renderFolder(2026);

    const coverTab = screen.getByRole('tab', { name: 'Cover' });
    expect(coverTab).toHaveAttribute('aria-selected', 'true');

    const headings = screen.getAllByRole('heading', { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent(/Building software, automations/i);

    const portrait = screen.getByRole('img', {
      name: /Studio Ghibli-style waist-up illustrated portrait of Jesús Valero/i
    });
    expect(portrait).toBeInTheDocument();
    expect(portrait).toHaveClass('object-cover', 'object-top');
    expect(portrait).toHaveAttribute('sizes', '(max-width: 768px) 260px, 340px');
    expect(portrait).not.toHaveAttribute('width', '960');
    expect(portrait).not.toHaveAttribute('height', '1280');

    // Verify ARIA tablist, roving tabIndex, aria-controls, and aria-labelledby
    const tablist = screen.getByRole('tablist', { name: 'Portfolio sections' });
    expect(tablist).toBeInTheDocument();
    const panel = screen.getByRole('tabpanel');
    expect(coverTab).toHaveAttribute('tabIndex', '0');
    expect(coverTab).toHaveAttribute('aria-controls', panel.id);
    expect(panel).toHaveAttribute('aria-labelledby', coverTab.id);
    for (const [inactiveName, panelId] of [
      ['What I Do', 'folder-panel-craft'],
      ['About', 'folder-panel-about'],
      ['Contact', 'folder-panel-contact']
    ] as const) {
      const inactiveTab = screen.getByRole('tab', { name: inactiveName });
      expect(inactiveTab).toHaveAttribute('aria-selected', 'false');
      expect(inactiveTab).toHaveAttribute('tabIndex', '-1');
      expect(inactiveTab).toHaveAttribute('aria-controls', panelId);
      const hiddenPanel = document.getElementById(panelId);
      expect(hiddenPanel).toBeInTheDocument();
      expect(hiddenPanel).toHaveAttribute('hidden');
    }

    const craftTab = screen.getByRole('tab', { name: 'What I Do' });
    const scrollSpy = vi.fn();
    craftTab.scrollIntoView = scrollSpy;

    await user.click(screen.getByRole('button', { name: /Explore specialties/i }));
    expect(craftTab).toHaveAttribute('aria-selected', 'true');
    expect(craftTab).toHaveAttribute('tabIndex', '0');
    expect(craftTab).toHaveAttribute('aria-controls', screen.getByRole('tabpanel').id);
    expect(scrollSpy).toHaveBeenCalledWith({ block: 'nearest', inline: 'nearest' });
    expect(window.location.hash).toBe('#craft');

    await user.click(screen.getByRole('tab', { name: 'Cover' }));
    await user.click(screen.getByRole('button', { name: /Let's talk/i }));
    expect(screen.getByRole('tab', { name: 'Contact' })).toHaveAttribute('aria-selected', 'true');
    expect(window.location.hash).toBe('#contact');
  });

  it('supports keyboard ArrowRight, ArrowLeft wrap-around, Home, and End navigation on tablist', async () => {
    const user = userEvent.setup();
    renderFolder(2026);

    const coverTab = screen.getByRole('tab', { name: 'Cover' });
    const craftTab = screen.getByRole('tab', { name: 'What I Do' });
    const contactTab = screen.getByRole('tab', { name: 'Contact' });

    coverTab.focus();
    await user.keyboard('{ArrowRight}');
    expect(craftTab).toHaveFocus();
    expect(craftTab).toHaveAttribute('aria-selected', 'true');

    await user.keyboard('{Home}');
    expect(coverTab).toHaveFocus();
    expect(coverTab).toHaveAttribute('aria-selected', 'true');

    await user.keyboard('{ArrowLeft}');
    expect(contactTab).toHaveFocus();
    expect(contactTab).toHaveAttribute('aria-selected', 'true');

    await user.keyboard('{ArrowRight}');
    expect(coverTab).toHaveFocus();
    expect(coverTab).toHaveAttribute('aria-selected', 'true');

    await user.keyboard('{End}');
    expect(contactTab).toHaveFocus();
    expect(contactTab).toHaveAttribute('aria-selected', 'true');
  });

  it('handles valid URL hashes, hashchange events, and falls back safely to Cover on unknown hash', () => {
    window.history.replaceState(null, '', '/#unknown');
    const { unmount } = renderFolder(2026);
    expect(screen.getByRole('tab', { name: 'Cover' })).toHaveAttribute('aria-selected', 'true');
    unmount();

    window.history.replaceState(null, '', '/#about');
    renderFolder(2026);
    expect(screen.getByRole('tab', { name: 'About' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('5+ years')).toBeInTheDocument();

    act(() => {
      window.location.hash = '#craft';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
    expect(screen.getByRole('tab', { name: 'What I Do' })).toHaveAttribute('aria-selected', 'true');

    act(() => {
      window.location.hash = '#does-not-exist';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
    expect(screen.getByRole('tab', { name: 'Cover' })).toHaveAttribute('aria-selected', 'true');
  });

  it('switches tabs cleanly in memory even when history.replaceState throws SecurityError', async () => {
    const user = userEvent.setup();
    vi.spyOn(window.history, 'replaceState').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError');
    });

    renderFolder(2026);
    expect(screen.getByRole('tab', { name: 'Cover' })).toHaveAttribute('aria-selected', 'true');

    await user.click(screen.getByRole('tab', { name: 'About' }));
    expect(screen.getByRole('tab', { name: 'About' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('5+ years')).toBeInTheDocument();

    const aboutTab = screen.getByRole('tab', { name: 'About' });
    aboutTab.focus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Contact' })).toHaveAttribute('aria-selected', 'true');
  });

  it('toggles language ES/EN and theme cleanly even when localStorage throws SecurityError', async () => {
    const user = userEvent.setup();
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError');
    });

    renderFolder(2026);

    const langButton = screen.getByRole('button', {
      name: /switch language/i
    });
    await user.click(langButton);
    expect(screen.getByRole('tab', { name: 'Portada' })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('es');

    const themeButton = screen.getByRole('button', {
      name: /cambiar a tema/i
    });
    await user.click(themeButton);
    expect(document.querySelector('meta[name="color-scheme"]')?.getAttribute('content')).toBe(
      'dark'
    );
  });

  it('enforces strict zero-repetition and forbidden-content rules across all 4 tabs', async () => {
    const user = userEvent.setup();
    const { container } = renderFolder(2026);

    const panelTextByTab: Record<string, string> = {};
    const tabLabels = ['Cover', 'What I Do', 'About', 'Contact'];

    for (const label of tabLabels) {
      await user.click(screen.getByRole('tab', { name: label }));
      const panel = screen.getByRole('tabpanel');
      panelTextByTab[label] = panel.textContent ?? '';
    }

    // Forbidden content never appears anywhere
    const allText = `${container.textContent ?? ''} ${Object.values(panelTextByTab).join(' ')}`;
    expect(allText).not.toMatch(/mérida|merida/i);
    expect(allText).not.toMatch(/instagram/i);
    expect(allText).not.toMatch(/facebook/i);
    expect(allText).not.toMatch(/412\s*765/);

    // Availability appears ONLY in Cover
    expect(panelTextByTab.Cover).toMatch(/Available/i);
    expect(panelTextByTab['What I Do']).not.toMatch(/Available/i);
    expect(panelTextByTab.About).not.toMatch(/Available/i);
    expect(panelTextByTab.Contact).not.toMatch(/Available/i);

    // Core toolbox appears ONLY in What I Do
    expect(panelTextByTab['What I Do']).toContain('PostgreSQL');
    expect(panelTextByTab.Cover).not.toContain('PostgreSQL');
    expect(panelTextByTab.About).not.toContain('PostgreSQL');
    expect(panelTextByTab.Contact).not.toContain('PostgreSQL');

    // 5+ years appears ONLY in About
    expect(panelTextByTab.About).toContain('5+ years');
    expect(panelTextByTab.Cover).not.toContain('5+ years');
    expect(panelTextByTab['What I Do']).not.toContain('5+ years');
    expect(panelTextByTab.Contact).not.toContain('5+ years');

    // Email and Venezuela appear ONLY in Contact
    expect(panelTextByTab.Contact).toContain('jvalerodev@gmail.com');
    expect(panelTextByTab.Contact).toContain('Venezuela');
    for (const other of ['Cover', 'What I Do', 'About']) {
      expect(panelTextByTab[other]).not.toContain('jvalerodev@gmail.com');
      expect(panelTextByTab[other]).not.toContain('Venezuela');
    }
  });

  it('automatically updates JV-YY, copyright year, and experience years when calendar year advances', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date('2027-01-02T12:00:00Z'));

    try {
      const user = userEvent.setup();
      renderFolder(2026);

      expect(screen.getByText('FILE // JV-27')).toBeInTheDocument();
      expect(screen.getByText('© 2027')).toBeInTheDocument();

      await user.click(screen.getByRole('tab', { name: 'About' }));
      expect(screen.getByText('6+ years')).toBeInTheDocument();
      expect(screen.getByText('2021 — 2027')).toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });
});
