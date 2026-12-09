/**
 * SITE SETTINGS: the one file to edit when you want to change how the site looks.
 *
 *   defaultStyle      the look a first-time visitor gets: "day", "night" or "notebook"
 *   styles            which looks the switch offers (remove one to hide it, keep at least one)
 *   showStyleSwitch   false hides the switch, so everyone gets defaultStyle
 *   robot             false hides the build-a-robot that assembles as you scroll
 *   doodles           false hides the sticky-note doodles in the page margins
 *
 * Visitors' picks are remembered in their browser. Changing defaultStyle only
 * affects people who haven't picked one yet.
 */

export type SiteStyle = "day" | "night" | "notebook";

export const SITE = {
  defaultStyle: "day" as SiteStyle,
  styles: ["day", "night", "notebook"] as SiteStyle[],
  showStyleSwitch: true,
  robot: true,
  doodles: true,
};

export const STYLE_LABELS: Record<SiteStyle, string> = {
  day: "Day",
  night: "Lights off",
  notebook: "Notebook",
};

export const STYLE_STORAGE_KEY = "ak-style";

/**
 * Runs in <head> before the page paints, so the saved look applies with no flash.
 * Kept as a plain string because it executes before React loads.
 */
export const STYLE_BOOT_SCRIPT = `(function(){try{var a=${JSON.stringify(SITE.styles)},d=${JSON.stringify(
  SITE.defaultStyle
)},s=${SITE.showStyleSwitch}&&location.pathname.indexOf("/classic")>-1?localStorage.getItem(${JSON.stringify(STYLE_STORAGE_KEY)}):null;document.documentElement.dataset.style=a.indexOf(s)>-1?s:d}catch(e){document.documentElement.dataset.style=${JSON.stringify(
  SITE.defaultStyle
)}}})();`;
