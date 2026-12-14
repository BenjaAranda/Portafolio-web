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
 * The <html> element carries no data-theme from React. Switching ES/EN swaps
 * the root layout and React then strips every attribute from <html> for a
 * frame, which flashed the light theme and dropped the language-change state.
 * A MutationObserver (it runs before the next paint) puts back the theme and,
 * while a page transition is running, the classes kept in window.__rootKeep.
 */
export const themeScript = `(function(){var r=document.documentElement,w=window;function t(){try{return localStorage.getItem('${themeStorageKey}')==='dark'?'dark':'light';}catch(e){return 'light';}}r.dataset.theme=t();w.__rootKeep=w.__rootKeep||{};new MutationObserver(function(){if(!r.dataset.theme)r.dataset.theme=t();var k=w.__rootKeep;if(k.cls)k.cls.forEach(function(c){if(!r.classList.contains(c))r.classList.add(c);});if(k.label&&r.dataset.switchLabel!==k.label)r.dataset.switchLabel=k.label;}).observe(r,{attributes:true});})();`;
