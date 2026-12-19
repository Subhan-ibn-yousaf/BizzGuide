"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteContainer } from "@/lib/layout";
import {
  measureSiteHeaderHeight,
  MOBILE_NAV_SHEET_CLOSE_MS,
  prefersInstantSectionScroll,
  scrollToSiteSection,
  scrollToSiteSectionWithRetry,
  syncSiteHeaderHeightVar,
} from "@/lib/nav-scroll";
import { UserNavMenu } from "@/components/navigation/user-nav-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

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

function NavLink({
  link,
  active,
  onNavigate,
  className,
}: {
  link: (typeof links)[number];
  active: boolean;
  onNavigate: (id: SectionId) => void;
  className?: string;
}) {
  return (
    <a
      href={`/#${link.id}`}
      aria-current={active ? "true" : undefined}
      onClick={(e) => {
        e.preventDefault();
        onNavigate(link.id);
      }}
      className={className}
    >
      {link.label}
    </a>
  );
}

const navLinkClass = (active: boolean) =>
  cn(
    "nav-pill rounded-full px-3.5 py-2 text-sm font-semibold transition-all duration-200",
    active
      ? "nav-pill-active bg-gradient-to-r from-[var(--accent-bright)] to-[var(--accent-deep)] text-black shadow-[var(--shadow-accent)]"
      : "text-[var(--text-muted)] hover:bg-elevated hover:text-white"
  );

export function MainNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [activeId, setActiveId] = useState<SectionId>("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileNavTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const hashFor = useCallback((id: SectionId) => (id === "home" ? "/#home" : `/#${id}`), []);

  const scrollHomeSection = useCallback((id: SectionId, behavior?: ScrollBehavior) => {
    const resolved =
      behavior ?? (prefersInstantSectionScroll() ? "auto" : "smooth");
    scrollToSiteSectionWithRetry(id, resolved);
  }, []);

  const goTo = useCallback(
    (id: SectionId, options?: { behavior?: ScrollBehavior; fromMobile?: boolean }) => {
      const behavior =
        options?.behavior ?? (options?.fromMobile || prefersInstantSectionScroll() ? "auto" : "smooth");
      setActiveId(id);
      const targetHash = hashFor(id);

      const runScroll = () => {
        if (pathname !== "/") {
          router.push(targetHash);
          return;
        }
        scrollHomeSection(id, behavior);
        window.history.replaceState(null, "", targetHash);
      };

      if (options?.fromMobile) {
        setMobileOpen(false);
        if (mobileNavTimerRef.current) clearTimeout(mobileNavTimerRef.current);
        mobileNavTimerRef.current = setTimeout(runScroll, MOBILE_NAV_SHEET_CLOSE_MS);
        return;
      }

      runScroll();
    },
    [hashFor, pathname, router, scrollHomeSection]
  );

  const goToFromMobile = useCallback(
    (id: SectionId) => {
      goTo(id, { fromMobile: true });
    },
    [goTo]
  );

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

    syncSiteHeaderHeightVar();
    syncFromHash();
    onScroll();
    const onResize = () => {
      syncSiteHeaderHeightVar();
      onScroll();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", syncFromHash);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", syncFromHash);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;
    const raw = window.location.hash.replace("#", "");
    if (!links.some((l) => l.id === raw)) return;
    const sectionId = raw as SectionId;
    setActiveId(sectionId);
    const t = window.setTimeout(() => scrollHomeSection(sectionId, "auto"), 80);
    return () => window.clearTimeout(t);
  }, [pathname, scrollHomeSection]);

  useEffect(() => {
    return () => {
      if (mobileNavTimerRef.current) clearTimeout(mobileNavTimerRef.current);
    };
  }, []);

  return (
    <header
      data-site-header
      className="sticky top-0 z-50 border-b border-border/70 bg-background/95 shadow-[0_12px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl"
    >
      <div className={cn(siteContainer, "py-3 sm:py-4")}>
        <div className="panel-surface relative flex h-14 min-w-0 items-center gap-2 rounded-2xl bg-surface px-3 sm:px-4">
          <Link
            href="/#home"
            onClick={(e) => {
              if (window.location.pathname === "/") {
                e.preventDefault();
                goTo("home");
              }
            }}
            className="flex shrink-0 items-center gap-2.5 font-bold text-white"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--accent-bright)] to-[var(--accent-deep)] text-sm font-bold text-black shadow-[var(--shadow-accent)]">
              BG
            </span>
            <span className="hidden sm:inline">BizGuide</span>
          </Link>

          <nav
            className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex lg:gap-1.5"
            aria-label="Main"
          >
            {links.map((link) => (
              <NavLink
                key={link.id}
                link={link}
                active={activeId === link.id}
                onNavigate={goTo}
                className={cn(navLinkClass(activeId === link.id), "whitespace-nowrap px-4")}
              />
            ))}
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-2">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-elevated/80 text-white transition-colors hover:bg-elevated lg:hidden"
                  aria-label="Open menu"
                >
                  <Menu className="h-5 w-5" />
                </button>
              </SheetTrigger>
              <SheetContent className="!w-[80%] !max-w-[80%] border-border bg-surface">
                <p className="pr-10 text-lg font-bold text-white">Menu</p>
                <nav className="mt-6 flex flex-col gap-2" aria-label="Main mobile">
                  {links.map((link) => (
                    <NavLink
                      key={link.id}
                      link={link}
                      active={activeId === link.id}
                      onNavigate={goToFromMobile}
                      className={cn(
                        navLinkClass(activeId === link.id),
                        "block w-full px-4 py-3 text-base"
                      )}
                    />
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
            <UserNavMenu />
          </div>
        </div>
      </div>
    </header>
  );
}