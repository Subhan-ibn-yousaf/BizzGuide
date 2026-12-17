import Link from "next/link";
import { siteContainer } from "@/lib/layout";
import { cn } from "@/lib/utils";

const footerLinks = {
  Sections: [
    { href: "#home", label: "Home" },
    { href: "#packages", label: "Packages" },
    { href: "#steps", label: "Steps to earn" },
    { href: "#contact", label: "Contact" },
  ],
  Legal: [
    { href: "/privacy", label: "BizGuide Privacy" },
    { href: "/terms", label: "BizGuide Terms" },
  ],
};

export function SiteFooter() {
  return (
    <footer className="relative mt-auto border-t border-border">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/30" />
      <div className={cn("relative grid gap-10 py-16 md:grid-cols-3", siteContainer)}>
        <div className="md:col-span-1">
          <Link href="/" className="text-xl font-bold gradient-text">
            BizGuide
          </Link>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
            Muhammad Subhan — BSCS student. Personal BizSkills earning guide for people I mentor directly.
          </p>
        </div>
        {Object.entries(footerLinks).map(([title, links]) => (
          <div key={title}>
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-accent">{title}</h3>
            <ul className="mt-4 space-y-2.5">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="relative border-t border-border">
        <p className={cn("py-6 text-xs leading-relaxed text-white/50", siteContainer)}>
          BizGuide is an independent educational and research platform. It is not affiliated with or
          endorsed by BizSkills. All trademarks belong to their respective owners. Information is
          provided for educational purposes and should be independently verified before making
          financial decisions.
        </p>
      </div>
    </footer>
  );
}