/** Shared by the pre-paint script (server layout) and the toggle (client). */
export type Theme = "light" | "dark";
export const THEME_KEY = "fixme-theme";

/**
 * Runs in <head> before anything paints: a saved choice wins, otherwise the
 * visitor's system setting. Keeps dark-mode visitors from seeing a white flash.
 */
export const THEME_INIT = `(function(){try{var t=localStorage.getItem('${THEME_KEY}');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.setAttribute('data-theme',t)}catch(e){document.documentElement.setAttribute('data-theme','light')}})();`;
