'use client';
import { useEffect, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import type { Locale } from '@/lib/model';
import { storedTheme, themeStorageKey, type Theme } from '@/lib/theme';

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}
const readTheme = (): Theme =>
  document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
const serverTheme = (): Theme => 'light';

export function ThemeToggle({ locale }: { locale: Locale }) {
  const theme = useSyncExternalStore(subscribe, readTheme, serverTheme);
  const pathname = usePathname();

  // Switching ES/EN swaps the root layout; keep the visitor's choice after it.
  useEffect(() => {
    const root = document.documentElement;
    const saved = storedTheme();
    if (root.dataset.theme !== saved) root.dataset.theme = saved;
  }, [pathname]);

  const next: Theme = theme === 'dark' ? 'light' : 'dark';
  const label =
    locale === 'es'
      ? next === 'light'
        ? 'Activar modo claro'
        : 'Activar modo oscuro'
      : next === 'light'
        ? 'Switch to light mode'
        : 'Switch to dark mode';

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={label}
      title={label}
      onClick={() => {
        const root = document.documentElement;
        root.classList.add('theme-transition');
        root.dataset.theme = next;
        try {
          localStorage.setItem(themeStorageKey, next);
        } catch {}
        window.setTimeout(() => root.classList.remove('theme-transition'), 320);
      }}
    >
      <svg className="theme-icon theme-icon-sun" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4.2" fill="currentColor" />
        <path
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"
        />
      </svg>
      <svg className="theme-icon theme-icon-moon" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M20.2 14.6A8.5 8.5 0 0 1 9.4 3.8a.6.6 0 0 0-.8-.7 9.4 9.4 0 1 0 12.3 12.3.6.6 0 0 0-.7-.8Z"
        />
      </svg>
    </button>
  );
}
