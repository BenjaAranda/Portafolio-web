'use client';

import { useEffect, useRef } from 'react';
import { copy } from '@/lib/i18n';
import type { Locale } from '@/lib/model';
import type { Perla } from '@/lib/perla';

/** Sent by the contact form so Perla celebrates a delivered message. */
export const messageSentEvent = 'portfolio:message-sent';

const INTERACTIVE = 'a, button, input, textarea, select, label, [role="dialog"], dialog';
const readTheme = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

/*
 * Perla lives on the line above the footer. The canvas never takes the pointer:
 * the page listens instead, so links and buttons behind her keep working.
 */
export function Mascot({ locale }: { locale: Locale }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tagRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const tag = tagRef.current;
    const section = canvas?.closest('section');
    if (!canvas || !tag || !section) return;

    let stop: (() => void) | undefined;
    let gone = false;
    // The code and the drawings only load when the visitor gets near the footer.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        void import('@/lib/perla').then(({ Perla }) => {
          if (!gone) stop = start(new Perla(canvas, readTheme()), canvas, tag, section);
        });
      },
      { rootMargin: '400px' },
    );
    near.observe(canvas);
    return () => {
      gone = true;
      near.disconnect();
      stop?.();
    };
  }, []);

  return (
    <div className="mascot">
      <canvas ref={canvasRef} role="img" aria-label={copy[locale].mascotLabel} />
      <span ref={tagRef} className="mascot-tag" aria-hidden="true">
        {copy[locale].mascot}
      </span>
    </div>
  );
}

function start(cat: Perla, canvas: HTMLCanvasElement, tag: HTMLElement, section: HTMLElement) {
  const root = document.documentElement;
  const listeners = new AbortController();
  const { signal } = listeners;
  let press: { x: number; y: number; on: boolean; far: boolean; mouse: boolean } | null = null;
  let hold = 0;
  let frame = 0;
  let tagUntil = performance.now() + 5000;

  const free = (event: Event) =>
    !(event.target instanceof Element && event.target.closest(INTERACTIVE));
  const cursor = (value: '' | 'over' | 'held') => {
    if (value) root.dataset.mascot = value;
    else delete root.dataset.mascot;
  };
  const lift = () => {
    cat.grab();
    cursor('held');
  };

  // The caption shows on arrival and whenever the pointer gets close to her.
  const placeTag = (now: number) => {
    const p = cat.ptr;
    if (
      p &&
      cat.still < 3 &&
      Math.abs(p.x - cat.x) < 42 &&
      p.y > cat.H - cat.y - 62 &&
      p.y < cat.H + 8
    )
      tagUntil = now + 900;
    tag.classList.toggle('is-visible', now < tagUntil && !/held|fall/.test(cat.state));
    const width = tag.offsetWidth;
    const x = Math.min(canvas.clientWidth - width - 16, Math.max(16, cat.x * cat.unit - width / 2));
    tag.style.transform = `translateX(${Math.round(x)}px)`;
    frame = requestAnimationFrame(placeTag);
  };
  frame = requestAnimationFrame(placeTag);

  window.addEventListener(
    'pointerdown',
    (event) => {
      if (event.button !== 0) return;
      const p = cat.point(event.clientX, event.clientY);
      const on = free(event) && cat.over(p);
      press = {
        x: event.clientX,
        y: event.clientY,
        on,
        far: false,
        mouse: event.pointerType === 'mouse',
      };
      if (!on) return;
      cat.move(event.clientX, event.clientY);
      if (!press.mouse) hold = window.setTimeout(lift, 380);
    },
    { signal },
  );
  // Dragging her must not select the text behind.
  window.addEventListener(
    'mousedown',
    (event) => {
      if (press?.on) event.preventDefault();
    },
    { signal },
  );
  window.addEventListener(
    'pointermove',
    (event) => {
      if (press) {
        const distance = Math.hypot(event.clientX - press.x, event.clientY - press.y);
        if (distance > 10) window.clearTimeout(hold);
        if (distance > 8) {
          press.far = true;
          if (press.on && press.mouse && cat.state !== 'held') lift();
        }
      }
      const p = cat.point(event.clientX, event.clientY);
      // Far from the footer she ignores the pointer and follows her own routine.
      if (cat.state !== 'held' && (p.y < -10 || p.y > cat.H + 20)) {
        cat.leave();
        cursor('');
        return;
      }
      cat.move(event.clientX, event.clientY);
      if (cat.state !== 'held') cursor(free(event) && cat.over(p) ? 'over' : '');
    },
    { signal, passive: true },
  );
  const release = (event: PointerEvent) => {
    window.clearTimeout(hold);
    const held = cat.state === 'held';
    cat.drop();
    if (held) cursor('');
    if (press?.on && !press.far && !held && event.type === 'pointerup' && cat.ptr) cat.tap(cat.ptr);
    if (event.pointerType !== 'mouse') cat.leave();
    press = null;
  };
  window.addEventListener('pointerup', release, { signal });
  window.addEventListener('pointercancel', release, { signal });
  root.addEventListener(
    'pointerleave',
    () => {
      if (cat.state !== 'held') cat.leave();
      cursor('');
    },
    { signal },
  );
  // On touch screens a long press picks her up; the page must not scroll then.
  section.addEventListener(
    'touchmove',
    (event) => {
      if (cat.state === 'held') event.preventDefault();
    },
    { signal, passive: false },
  );
  section.addEventListener(
    'contextmenu',
    (event) => {
      if (press?.on && !press.mouse) event.preventDefault();
    },
    { signal },
  );
  window.addEventListener(messageSentEvent, () => cat.sent(), { signal });

  let theme = readTheme();
  const themeObserver = new MutationObserver(() => {
    const next = readTheme();
    if (next !== theme) cat.setTheme((theme = next));
  });
  themeObserver.observe(root, { attributes: true, attributeFilter: ['data-theme'] });

  return () => {
    listeners.abort();
    themeObserver.disconnect();
    window.clearTimeout(hold);
    cancelAnimationFrame(frame);
    cursor('');
    cat.destroy();
  };
}
