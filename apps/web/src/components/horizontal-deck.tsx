'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import type { Locale } from '@/lib/model';

export type DeckPanel = { id: string; label: string };

/** Events shared with the navigation bar so both stay in step. */
export const DECK_GOTO = 'deck:goto';
export const DECK_CHANGE = 'deck:change';

const restoreKey = (locale: Locale) => `portfolio-restore:${locale}`;

function isTyping(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  return Boolean(
    target.closest(
      'input, textarea, select, [contenteditable="true"], dialog[open], [role="dialog"]',
    ),
  );
}

/**
 * The home page as a row of full-screen pages. Each section is one page that
 * scrolls on its own; pages are reached by swiping sideways, the arrows, the
 * keyboard or the navigation bar.
 */
export function HorizontalDeck({
  panels,
  locale,
  children,
}: {
  panels: DeckPanel[];
  locale: Locale;
  children: ReactNode;
}) {
  const deck = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const es = locale === 'es';

  const goTo = useCallback(
    (target: number, behavior: ScrollBehavior = 'smooth') => {
      const el = deck.current;
      if (!el) return;
      const next = Math.max(0, Math.min(panels.length - 1, target));
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollTo({ left: next * el.clientWidth, behavior: reduce ? 'instant' : behavior });
      const id = panels[next]?.id;
      if (id && window.location.hash !== `#${id}`)
        history.replaceState(history.state, '', `#${id}`);
    },
    [panels],
  );

  const goToId = useCallback(
    (id: string, behavior?: ScrollBehavior) => {
      const target = panels.findIndex((panel) => panel.id === id);
      if (target >= 0) goTo(target, behavior);
    },
    [goTo, panels],
  );

  // Opening page: a saved page from a project visit, else the URL hash.
  useEffect(() => {
    const saved = sessionStorage.getItem(restoreKey(locale));
    let start = window.location.hash.slice(1);
    if (saved?.startsWith('deck:')) {
      sessionStorage.removeItem(restoreKey(locale));
      start = saved.slice(5);
    }
    if (start) requestAnimationFrame(() => goToId(start, 'instant'));
  }, [goToId, locale]);

  // Track the visible page and tell the navigation bar.
  useEffect(() => {
    const el = deck.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      const current = Math.round(el.scrollLeft / Math.max(1, el.clientWidth));
      setIndex(current);
      const id = panels[current]?.id;
      if (!id) return;
      el.dataset.current = id;
      window.dispatchEvent(new CustomEvent(DECK_CHANGE, { detail: id }));
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    el.addEventListener('scroll', onScroll, { passive: true });
    // Keep the current page in place when the window is resized.
    let current = -1;
    let width = el.clientWidth;
    const remember = () => (current = Math.round(el.scrollLeft / Math.max(1, el.clientWidth)));
    const observer = new ResizeObserver(() => {
      if (el.clientWidth === width) return;
      width = el.clientWidth;
      if (current >= 0) el.scrollTo({ left: current * width, behavior: 'instant' });
    });
    el.addEventListener('scrollend', remember);
    observer.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('scroll', onScroll);
      el.removeEventListener('scrollend', remember);
      observer.disconnect();
    };
  }, [panels]);

  // Navigation bar, in-page links and keyboard.
  useEffect(() => {
    const onGoto = (event: Event) => goToId((event as CustomEvent<string>).detail);
    const onHash = () => goToId(window.location.hash.slice(1));
    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      if (isTyping(event.target)) return;
      if (event.key === 'ArrowRight' || event.key === 'PageDown') {
        event.preventDefault();
        goTo(index + 1);
      } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        event.preventDefault();
        goTo(index - 1);
      }
    };
    window.addEventListener(DECK_GOTO, onGoto);
    window.addEventListener('hashchange', onHash);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener(DECK_GOTO, onGoto);
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('keydown', onKey);
    };
  }, [goTo, goToId, index]);

  return (
    <>
      <div
        ref={deck}
        className="profile-portfolio deck"
        role="region"
        aria-roledescription={es ? 'páginas' : 'pages'}
        aria-label={es ? 'Portafolio' : 'Portfolio'}
      >
        {children}
      </div>
      <div
        className="deck-controls"
        role="group"
        aria-label={es ? 'Cambiar de página' : 'Change page'}
      >
        <button
          type="button"
          className="deck-arrow deck-arrow-prev"
          onClick={() => goTo(index - 1)}
          disabled={index === 0}
          aria-label={es ? 'Página anterior' : 'Previous page'}
        >
          <span aria-hidden="true">‹</span>
        </button>
        <div className="deck-dots">
          {panels.map((panel, i) => (
            <button
              key={panel.id}
              type="button"
              className="deck-dot"
              aria-label={panel.label}
              aria-current={i === index ? 'step' : undefined}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
        <span className="deck-count" aria-live="polite">
          {index + 1} / {panels.length}
          <span className="deck-count-label"> · {panels[index]?.label}</span>
        </span>
        <button
          type="button"
          className="deck-arrow deck-arrow-next"
          onClick={() => goTo(index + 1)}
          disabled={index === panels.length - 1}
          aria-label={es ? 'Página siguiente' : 'Next page'}
        >
          <span aria-hidden="true">›</span>
        </button>
      </div>
    </>
  );
}
