export const themeStorageKey = 'portfolio-theme';

/**
 * Runs before first paint so the stored theme is applied without a flash.
 * Dark is the default; light only applies when the visitor chose it.
 */
export const themeScript = `(function(){try{var t=localStorage.getItem('${themeStorageKey}');document.documentElement.dataset.theme=t==='light'?'light':'dark';}catch(e){document.documentElement.dataset.theme='dark';}})();`;
