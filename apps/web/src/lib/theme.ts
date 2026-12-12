export const themeStorageKey = 'portfolio-theme';
export type Theme = 'dark' | 'light';

/** Light is the default; dark only applies when the visitor chose it. */
export function storedTheme(): Theme {
  try {
    return localStorage.getItem(themeStorageKey) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

/**
 * Runs before first paint so the stored theme is applied without a flash.
 * The <html> element carries no data-theme from React, so client navigations
 * (including the ES/EN switch, which re-renders the root layout) never reset it.
 */
export const themeScript = `(function(){var t='light';try{if(localStorage.getItem('${themeStorageKey}')==='dark')t='dark';}catch(e){}document.documentElement.dataset.theme=t;})();`;
