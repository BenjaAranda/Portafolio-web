'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';

type Kind = 'page' | 'language';
type Keep = { kind?: Kind; cls?: string[]; label?: string };
declare global {
  interface Window {
    /** Read by the theme script's observer (lib/theme.ts), see there. */
    __rootKeep?: Keep;
  }
}

const classes: Record<Kind, string> = {
  page: 'is-leaving-page',
  language: 'is-switching-language',
};
const holdClass = 'is-language-hidden';
// How long the old page takes to fade before the link navigates.
const exitMs: Record<Kind, number> = { page: 180, language: 420 };

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Light page transitions, driven by classes on <html>.
 * Page: the content fades up and out, the new page's parts rise in (GSAP).
 * Language: a plain cross-fade with the language's name in the middle. The
 * ES/EN switch swaps the root layout, so the new page is only revealed a
 * couple of frames after it has mounted, when the heavy work is done.
 */
export function PageTransition() {
  const pathname = usePathname();

  // Exit: hold an internal link's click, fade the page, then let the click
  // through again so the link's own handlers (scroll memory, routing) run.
  useEffect(() => {
    let releasing: HTMLAnchorElement | null = null;
    let failsafe = 0;
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest?.('a');
      if (!anchor || anchor === releasing) return;
      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download')) return;
      const url = new URL(anchor.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      if (reduceMotion() || window.__rootKeep?.kind) return;

      event.preventDefault();
      event.stopPropagation();
      const kind: Kind = anchor.hasAttribute('hreflang') ? 'language' : 'page';
      const label = anchor.hreflang === 'en' ? 'English' : 'Español';
      const root = document.documentElement;
      root.dataset.switchLabel = label;
      root.classList.add(classes[kind]);
      window.__rootKeep = { kind, cls: [classes[kind]], label };
      window.setTimeout(() => {
        // Faded out: from here the hidden state has no transition, so the new
        // layout (which briefly loses these classes) can never fade back in.
        if (kind === 'language') {
          root.classList.add(holdClass);
          window.__rootKeep = { kind, cls: [classes[kind], holdClass], label };
        }
        releasing = anchor;
        anchor.click();
        releasing = null;
      }, exitMs[kind]);
      // Never leave the page hidden if the navigation does not happen.
      window.clearTimeout(failsafe);
      failsafe = window.setTimeout(finish, 4000);
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  // Entrance: after a client navigation, bring the new page in.
  useEffect(() => {
    const kind = window.__rootKeep?.kind;
    if (!kind) return;
    const root = document.documentElement;

    if (kind === 'language') {
      // Wait two frames so the freshly mounted layout has painted once while
      // still hidden, then cross-fade it in as the name fades away.
      let frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          root.classList.add('is-language-in');
          finish();
        });
      });
      const settle = window.setTimeout(() => root.classList.remove('is-language-in'), 1100);
      return () => {
        cancelAnimationFrame(frame);
        window.clearTimeout(settle);
      };
    }

    const main = document.querySelector('main');
    const parts = main
      ? gsap.utils.toArray<HTMLElement>(
          main.querySelectorAll(
            '.case-page > *, .index-page > *, .prose-page > *, .profile-identity > *, .profile-context',
          ),
        )
      : [];
    if (!parts.length) {
      finish();
      return;
    }
    const ctx = gsap.context(() => {
      gsap.set(parts, { autoAlpha: 0 });
      finish();
      gsap.fromTo(
        parts,
        { autoAlpha: 0, y: 16 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.35,
          stagger: 0.025,
          ease: 'power2.out',
          clearProps: 'all',
        },
      );
    });
    return () => ctx.revert();
  }, [pathname]);

  return null;
}

function finish() {
  window.__rootKeep = {};
  document.documentElement.classList.remove(...Object.values(classes), holdClass);
}
