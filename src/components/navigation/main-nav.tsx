"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { siteContainer } from "@/lib/layout";
import { measureSiteHeaderHeight, scrollToSiteSection } from "@/lib/nav-scroll";

const links = [
  { id: "home", label: "Home" },
  { id: "packages", label: "Packages" },
  { id: "steps", label: "Steps to earn" },
  { id: "contact", label: "Contact" },
] as const;

type SectionId = (typeof links)[number]["id"];

function sectionDocumentTop(el: HTMLElement): number {
  return el.getBoundingClientRect().top + window.scrollY;
}

/** Active = nav section that contains the point just under the sticky header (or nearest above). */
function detectSection(): SectionId {
  const header = measureSiteHeaderHeight();
  const probeY = window.scrollY + header + 40;
  let fallback: SectionId = "home";
  let nearestTop = -Infinity;

  for (const { id } of links) {
    const el = document.getElementById(id);
    if (!el) continue;
    const top = sectionDocumentTop(el);
    const bottom = top + el.offsetHeight;

    if (probeY >= top && probeY < bottom) {
      return id;
    }
    if (top <= probeY && top > nearestTop) {
      nearestTop = top;
      fallback = id;
    }
  }

  return fallback;
}

export function MainNav() {
  const [activeId, setActiveId] = useState<SectionId>("home");

  const goTo = useCallback((id: SectionId) => {
    setActiveId(id);
    scrollToSiteSection(id);
    window.history.replaceState(null, "", id === "home" ? "/#home" : `/#${id}`);
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      const id = window.location.hash.replace("#", "");
      if (links.some((l) => l.id === id)) {
        const sectionId = id as SectionId;
        setActiveId(sectionId);
        requestAnimationFrame(() => scrollToSiteSection(sectionId, "auto"));
      }
    };

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setActiveId(detectSection());
        ticking = false;
      });
    };

    syncFromHash();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", syncFromHash);
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", syncFromHash);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header
      data-site-header
      className="sticky top-0 z-50 border-b border-border/70 bg-background/95 shadow-[0_12px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl"
    >
      <div className={cn(siteContainer, "py-3 sm:py-4")}>
        <div className="panel-surface grid h-14 grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-2xl bg-surface px-3 sm:px-4">
          <Link
            href="/#home"
            onClick={(e) => {
              if (window.location.pathname === "/") {
                e.preventDefault();
                goTo("home");
              }
            }}
            className="flex items-center gap-2.5 justify-self-start font-bold text-white"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--accent-bright)] to-[var(--accent-deep)] text-sm font-bold text-black shadow-[var(--shadow-accent)]">
              BG
            </span>
            <span className="hidden sm:inline">BizGuide</span>
          </Link>

          <nav className="flex items-center justify-center gap-1 sm:gap-1.5" aria-label="Main">
            {links.map((link) => {
              const active = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={`/#${link.id}`}
                  aria-current={active ? "true" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    goTo(link.id);
                  }}
                  className={cn(
                    "nav-pill whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold transition-all duration-200 sm:px-4",
                    active
                      ? "nav-pill-active bg-gradient-to-r from-[var(--accent-bright)] to-[var(--accent-deep)] text-black shadow-[var(--shadow-accent)]"
                      : "text-[var(--text-muted)] hover:bg-elevated hover:text-white"
                  )}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div aria-hidden className="hidden justify-self-end sm:block">
            <span className="inline-flex h-9 w-[7.25rem] items-center opacity-0">BizGuide</span>
          </div>
        </div>
      </div>
    </header>
  );
}