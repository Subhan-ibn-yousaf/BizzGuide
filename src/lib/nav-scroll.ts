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

export function scrollToSiteSection(id: string, behavior: ScrollBehavior = "smooth") {
  const el = document.getElementById(id);
  if (!el) return;
  const offset = measureSiteHeaderHeight() + 2;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top: Math.max(0, top), behavior });
}