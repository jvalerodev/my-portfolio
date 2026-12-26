'use client';

import { useCallback, useRef, useSyncExternalStore, type KeyboardEvent } from 'react';
import { useLocale } from '@/app/providers';
import AboutTab from '@/components/Tabs/About';
import ContactTab from '@/components/Tabs/Contact';
import CoverTab from '@/components/Tabs/Cover';
import WhatIDoTab from '@/components/Tabs/WhatIDo';
import { FOLDER_TAB_ORDER, type FolderTabId } from '@/lib/i18n/dictionary';
import FolderControls from './FolderControls';

const TAB_STYLE_VARS: Record<FolderTabId, { bg: string; fg: string }> = {
  cover: { bg: 'var(--tab-cover-bg)', fg: 'var(--tab-cover-fg)' },
  craft: { bg: 'var(--tab-craft-bg)', fg: 'var(--tab-craft-fg)' },
  about: { bg: 'var(--tab-about-bg)', fg: 'var(--tab-about-fg)' },
  contact: { bg: 'var(--tab-contact-bg)', fg: 'var(--tab-contact-fg)' }
};

function parseTabFromHash(hash: string): FolderTabId {
  const cleaned = hash.replace(/^#/, '').toLowerCase();
  if (cleaned === 'cover' || cleaned === 'craft' || cleaned === 'about' || cleaned === 'contact') {
    return cleaned;
  }
  return 'cover';
}

const hashListeners = new Set<() => void>();
let memoryFallback: { hashAtWrite: string; tab: FolderTabId } | null = null;

function subscribeHash(callback: () => void): () => void {
  hashListeners.add(callback);
  const onLocationChange = () => {
    memoryFallback = null;
    callback();
  };
  window.addEventListener('hashchange', onLocationChange);
  window.addEventListener('popstate', onLocationChange);
  return () => {
    hashListeners.delete(callback);
    window.removeEventListener('hashchange', onLocationChange);
    window.removeEventListener('popstate', onLocationChange);
  };
}

function getHashTabSnapshot(): FolderTabId {
  const currentHash = window.location.hash;
  if (memoryFallback) {
    if (currentHash === memoryFallback.hashAtWrite) {
      return memoryFallback.tab;
    }
    memoryFallback = null;
  }
  return parseTabFromHash(currentHash);
}

function getServerTabSnapshot(): FolderTabId {
  return 'cover';
}

function subscribeNoop(): () => void {
  return () => {};
}

function getClientYearSnapshot(): number {
  return new Date().getFullYear();
}

function writeHashTab(tab: FolderTabId): void {
  const nextHash = `#${tab}`;
  if (window.location.hash !== nextHash) {
    try {
      window.history.replaceState(null, '', nextHash);
    } catch {
      // Restricted environments (e.g. sandboxed iframes) may disallow replaceState
    }
  }
  if (parseTabFromHash(window.location.hash) === tab) {
    memoryFallback = null;
  } else {
    memoryFallback = { hashAtWrite: window.location.hash, tab };
  }
  for (const listener of hashListeners) {
    listener();
  }
}

interface PortfolioFolderProps {
  currentYear: number;
}

export default function PortfolioFolder({ currentYear }: PortfolioFolderProps) {
  const { copy } = useLocale();
  const activeTab = useSyncExternalStore(subscribeHash, getHashTabSnapshot, getServerTabSnapshot);
  const displayYear = useSyncExternalStore(subscribeNoop, getClientYearSnapshot, () => currentYear);
  const yearSuffix = String(displayYear).slice(-2);
  const tabRefs = useRef<Partial<Record<FolderTabId, HTMLButtonElement | null>>>({});

  const selectTab = useCallback((tab: FolderTabId, shouldFocus = false) => {
    writeHashTab(tab);
    const target = tabRefs.current[tab];
    if (shouldFocus) {
      target?.focus();
    }
    target?.scrollIntoView?.({
      block: 'nearest',
      inline: 'nearest'
    });
  }, []);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = FOLDER_TAB_ORDER.length;
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % count;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextTab = FOLDER_TAB_ORDER[nextIndex];
      if (nextTab) {
        selectTab(nextTab, true);
      }
    }
  };

  return (
    <div className="flex min-h-dvh flex-col justify-center px-2.5 py-4 sm:px-6 lg:py-3">
      <div className="mx-auto w-full max-w-[1100px]">
        {/* Top Bar: Physical Manila Index Tabs + Back-Cover Label & Controls */}
        <header className="relative flex items-end justify-between gap-1.5 px-0.5 sm:gap-2 sm:px-2">
          {/* Subtle back-cover cardboard flap peeking behind the tab row */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-2 bottom-0 top-2.5 rounded-t-2xl border border-b-0 border-[var(--border-paper)] bg-[var(--folder-back)]/75"
          />

          <div
            role="tablist"
            aria-label={copy.tabsAriaLabel}
            className="no-scrollbar relative z-10 -mb-px flex min-w-0 flex-1 flex-nowrap items-end gap-0.5 overflow-x-auto px-0.5 pt-1 sm:gap-1 sm:px-2"
          >
            {FOLDER_TAB_ORDER.map((tabId, index) => {
              const isSelected = activeTab === tabId;
              const styleVars = TAB_STYLE_VARS[tabId];
              const tabNum = `0${index + 1}`;
              return (
                <button
                  key={tabId}
                  ref={(node) => {
                    tabRefs.current[tabId] = node;
                  }}
                  id={`folder-tab-${tabId}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`folder-panel-${tabId}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => selectTab(tabId)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  style={{
                    backgroundColor: styleVars.bg,
                    color: styleVars.fg
                  }}
                  className={`folder-tab font-display-heading inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-t-2xl border border-[var(--border-paper)] px-2 text-[11px] transition sm:px-5 sm:text-sm cursor-pointer ${
                    isSelected
                      ? 'border-b-transparent py-2.5 font-bold opacity-100'
                      : 'border-b-[var(--border-paper)] py-2 font-semibold opacity-90 hover:opacity-100'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="hidden font-mono text-[10px] opacity-60 sm:inline"
                  >
                    {tabNum}
                  </span>
                  <span>{copy.tabs[tabId]}</span>
                </button>
              );
            })}
          </div>

          <div className="relative z-10 flex shrink-0 items-end pr-0.5 sm:pr-2">
            <FolderControls yearSuffix={yearSuffix} />
          </div>
        </header>

        {/* Main Archival Folder Body (3-sheet layered stack + spine crease) */}
        <main className="paper-dots folder-body relative flex flex-col justify-between rounded-b-2xl rounded-tr-2xl border border-[var(--border-paper)] p-5 sm:p-6 sm:pl-9 lg:min-h-[700px] lg:px-10 lg:pl-12 lg:py-6">
          {/* Tactile vertical folder spine crease & subtle archival eyelets */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-4 left-3 hidden w-px bg-gradient-to-b from-transparent via-[var(--folder-crease)] to-transparent sm:block lg:left-4"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-4 left-[13px] hidden w-px bg-gradient-to-b from-transparent via-[var(--folder-highlight)] to-transparent sm:block lg:left-[17px]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[9.5px] top-12 hidden h-2 w-2 rounded-full border border-[var(--folder-crease)] bg-[var(--bg-outer)]/60 sm:block lg:left-[13.5px]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-12 left-[9.5px] hidden h-2 w-2 rounded-full border border-[var(--folder-crease)] bg-[var(--bg-outer)]/60 sm:block lg:left-[13.5px]"
          />

          {FOLDER_TAB_ORDER.map((tabId) => {
            const isSelected = activeTab === tabId;
            return (
              <div
                key={tabId}
                role="tabpanel"
                id={`folder-panel-${tabId}`}
                aria-labelledby={`folder-tab-${tabId}`}
                hidden={!isSelected}
                className={isSelected ? 'flex flex-1 flex-col' : undefined}
              >
                {tabId === 'cover' && <CoverTab onNavigateTab={(tab) => selectTab(tab)} />}
                {tabId === 'craft' && <WhatIDoTab />}
                {tabId === 'about' && <AboutTab currentYear={displayYear} />}
                {tabId === 'contact' && <ContactTab />}
              </div>
            );
          })}

          <footer className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3 font-mono text-[11px] text-[var(--text-muted)]">
            <span>{copy.footer.label}</span>
            <span>© {displayYear}</span>
          </footer>
        </main>
      </div>
    </div>
  );
}
