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
  const touchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const tag = tagRef.current;
    const touch = touchRef.current;
    const section = canvas?.closest('section');
    if (!canvas || !tag || !touch || !section) return;

    let stop: (() => void) | undefined;
    let gone = false;
    // The code and the drawings only load when the visitor gets near the footer.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        void import('@/lib/perla').then(({ Perla }) => {
          if (!gone) stop = start(new Perla(canvas, readTheme()), canvas, tag, touch, section);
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
      <div ref={touchRef} className="mascot-touch" aria-hidden="true" />
      <span ref={tagRef} className="mascot-tag" aria-hidden="true">
        {copy[locale].mascot}
      </span>
    </div>
  );
}

function start(
  cat: Perla,
  canvas: HTMLCanvasElement,
  tag: HTMLElement,
  touch: HTMLElement,
  section: HTMLElement,
) {
  const root = document.documentElement;
  const listeners = new AbortController();
  const { signal } = listeners;
  let press: {
    x: number;
    y: number;
    on: boolean;
    far: boolean;
    mouse: boolean;
    rub: number;
    lastX: number;
  } | null = null;
  let hold = 0;
  let linger = 0;
  let frame = 0;
  let tagUntil = performance.now() + 5000;

  const free = (event: Event) =>
    !(event.target instanceof Element && event.target.closest(INTERACTIVE));
  const cursor = (value: '' | 'over' | 'press' | 'held') => {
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
    const x = Math.min(root.clientWidth - width - 16, Math.max(16, cat.x * cat.unit - width / 2));
    tag.style.transform = `translateX(${Math.round(x)}px)`;
    // On touch screens this invisible box follows her, so a long press lands on
    // it and never on the text or the buttons of the page.
    const box = cat.box;
    touch.style.width = `${box.w * cat.unit}px`;
    touch.style.height = `${box.h * cat.unit}px`;
    touch.style.transform = `translate(${Math.round(box.x * cat.unit)}px, ${Math.round(box.y * cat.unit)}px)`;
    frame = requestAnimationFrame(placeTag);
  };
  frame = requestAnimationFrame(placeTag);

  window.addEventListener(
    'pointerdown',
    (event) => {
      if (event.button !== 0 || !event.isPrimary) return;
      window.clearTimeout(linger);
      const p = cat.point(event.clientX, event.clientY);
      const on = free(event) && cat.over(p);
      press = {
        x: event.clientX,
        y: event.clientY,
        on,
        far: false,
        mouse: event.pointerType === 'mouse',
        rub: 0,
        lastX: event.clientX,
      };
      if (!on) return;
      cat.move(event.clientX, event.clientY);
      if (!press.mouse) {
        cursor('press');
        hold = window.setTimeout(lift, 420);
      }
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
      if (!event.isPrimary) return;
      if (press) {
        const distance = Math.hypot(event.clientX - press.x, event.clientY - press.y);
        if (distance > 10) window.clearTimeout(hold);
        if (distance > 8) {
          press.far = true;
          if (press.on && press.mouse && cat.state !== 'held') lift();
        }
        // A finger has no hover: stroking her sideways is what pets her.
        if (press.on && !press.mouse && cat.state !== 'held') {
          press.rub += Math.abs(event.clientX - press.lastX);
          press.lastX = event.clientX;
          cat.move(event.clientX, event.clientY);
          if (press.rub > 60) cat.caress();
          return;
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
      if (cat.state !== 'held' && event.pointerType === 'mouse')
        cursor(free(event) && cat.over(p) ? 'over' : '');
    },
    { signal, passive: true },
  );
  const release = (event: PointerEvent) => {
    if (!event.isPrimary) return;
    window.clearTimeout(hold);
    const held = cat.state === 'held';
    cat.drop();
    if (held || event.pointerType !== 'mouse') cursor('');
    if (press?.on && !press.far && !held && event.type === 'pointerup' && cat.ptr) cat.tap(cat.ptr);
    if (event.pointerType !== 'mouse') {
      const p = cat.point(event.clientX, event.clientY);
      const nearby = p.y > cat.H - 60 && p.y < cat.H + 8;
      if (event.type === 'pointerup' && press && !press.on && !press.far && free(event) && nearby) {
        // A tap next to her: she looks, swats or walks over, then loses interest.
        cat.call(p);
        linger = window.setTimeout(() => cat.leave(), 7500);
      } else if (!press?.on || press.far || held) cat.leave();
      else linger = window.setTimeout(() => cat.leave(), 2600);
    }
    press = null;
  };
  window.addEventListener('pointerup', release, { signal });
  window.addEventListener('pointercancel', release, { signal });
  root.addEventListener(
    'pointerleave',
    (event) => {
      // A finger also "leaves" when it lifts; release() handles that.
      if (event.pointerType !== 'mouse') return;
      if (cat.state !== 'held') cat.leave();
      cursor('');
    },
    { signal },
  );
  // On touch screens a long press picks her up; the page must not scroll then.
  touch.addEventListener(
    'touchmove',
    (event) => {
      if (cat.state === 'held' && event.cancelable) event.preventDefault();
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
    window.clearTimeout(linger);
    cancelAnimationFrame(frame);
    cursor('');
    cat.destroy();
  };
}
