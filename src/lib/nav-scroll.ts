/** Shared scroll offset for sticky site header (must match CSS --site-header-height). */
export function measureSiteHeaderHeight(): number {
  if (typeof document === "undefined") return 92;
  const el = document.querySelector<HTMLElement>("[data-site-header]");
  if (el) return el.offsetHeight;
  const raw = getComputedStyle(document.documentElement).getPropertyValue("--site-header-height");
  const px = parseFloat(raw);
  if (raw.includes("rem") && !Number.isNaN(px)) return px * 16;
  if (raw.includes("px") && !Number.isNaN(px)) return px;
  return 92;
}

/** Match scroll-margin / scroll-padding to the real sticky header (mobile height differs). */
export function syncSiteHeaderHeightVar(): number {
  if (typeof document === "undefined") return 92;
  const h = measureSiteHeaderHeight();
  document.documentElement.style.setProperty("--site-header-height", `${h}px`);
  return h;
}

function alignSectionBelowHeader(el: HTMLElement, behavior: ScrollBehavior) {
  const header = measureSiteHeaderHeight();
  const delta = el.getBoundingClientRect().top - header;
  if (Math.abs(delta) <= 2) return;
  window.scrollTo({
    top: Math.max(0, window.scrollY + delta),
    behavior,
  });
}

/** Scroll so section top sits just under the sticky header. Returns false if target is missing. */
export function scrollToSiteSection(id: string, behavior: ScrollBehavior = "smooth"): boolean {
  const el = document.getElementById(id);
  if (!el) return false;

  const header = syncSiteHeaderHeightVar();
  const top = el.getBoundingClientRect().top + window.scrollY - header;
  window.scrollTo({ top: Math.max(0, top), behavior });

  if (behavior === "smooth") {
    window.setTimeout(() => alignSectionBelowHeader(el, "instant"), 520);
  } else {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => alignSectionBelowHeader(el, "instant"));
    });
  }

  return true;
}

export function scrollToSiteSectionWithRetry(
  id: string,
  behavior: ScrollBehavior = "smooth",
  maxAttempts = 12,
  intervalMs = 50
) {
  if (scrollToSiteSection(id, behavior)) return;
  let attempts = 0;
  const timer = window.setInterval(() => {
    attempts += 1;
    if (scrollToSiteSection(id, behavior) || attempts >= maxAttempts) {
      window.clearInterval(timer);
    }
  }, intervalMs);
  return () => window.clearInterval(timer);
}

/** Radix sheet close + body scroll-unlock — delay scroll on mobile after menu closes. */
export const MOBILE_NAV_SHEET_CLOSE_MS = 360;

export function prefersInstantSectionScroll(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(max-width: 1023px)").matches;
}