'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';

type Kind = 'page' | 'language';
const pendingKey = 'portfolio-transition';
const classes: Record<Kind, string> = {
  page: 'is-leaving-page',
  language: 'is-switching-language',
};
// How long the old page takes to fade before the link navigates.
const exitMs: Record<Kind, number> = { page: 180, language: 220 };

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Light page transitions. Leaving: the page content fades up and out (CSS on
 * a class of <html>, which survives the layout re-mounting on ES/EN). For a
 * language change the language's name shows in the middle meanwhile.
 * Arriving: the new page's parts rise in with GSAP.
 */
export function PageTransition() {
  const pathname = usePathname();
  const mounted = useRef(false);

  // Exit: hold an internal link's click, fade the page, then let the click
  // through again so the link's own handlers (scroll memory, routing) run.
  useEffect(() => {
    let releasing: HTMLAnchorElement | null = null;
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest?.('a');
      if (!anchor || anchor === releasing) return;
      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download')) return;
      const url = new URL(anchor.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      if (reduceMotion()) return;

      event.preventDefault();
      event.stopPropagation();
      const kind: Kind = anchor.hasAttribute('hreflang') ? 'language' : 'page';
      const root = document.documentElement;
      root.dataset.switchLabel = anchor.hreflang === 'en' ? 'English' : 'Español';
      root.classList.add(classes[kind]);
      sessionStorage.setItem(pendingKey, kind);
      window.setTimeout(() => {
        releasing = anchor;
        anchor.click();
        releasing = null;
      }, exitMs[kind]);
      // Never leave the page hidden if the navigation does not happen.
      window.setTimeout(() => {
        if (sessionStorage.getItem(pendingKey)) finish();
      }, 4000);
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  // Entrance: after a client navigation, bring the new page's parts in.
  useEffect(() => {
    const pending = sessionStorage.getItem(pendingKey) as Kind | null;
    const first = !mounted.current;
    mounted.current = true;
    if (first && !pending) return;
    const main = document.querySelector('main');
    const parts = main
      ? gsap.utils.toArray<HTMLElement>(
          main.querySelectorAll(
            '.case-page > *, .index-page > *, .prose-page > *, .profile-identity > *, .profile-context',
          ),
        )
      : [];
    if (reduceMotion() || !parts.length) {
      finish();
      return;
    }
    const language = pending === 'language';
    const ctx = gsap.context(() => {
      gsap.set(parts, { autoAlpha: 0 });
      finish();
      gsap.fromTo(
        parts,
        { autoAlpha: 0, y: language ? 0 : 16, filter: language ? 'blur(6px)' : 'blur(0px)' },
        {
          autoAlpha: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: language ? 0.4 : 0.35,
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
  sessionStorage.removeItem(pendingKey);
  document.documentElement.classList.remove(...Object.values(classes));
}
