import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { siteContainer } from "@/lib/layout";

export function SectionShell({
  children,
  className,
  variant = "default",
  id,
}: {
  children: ReactNode;
  className?: string;
  variant?: "default" | "band" | "inset";
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "page-section relative snap-start scroll-mt-[var(--site-header-height)] py-20 md:py-24",
        variant === "band" && "border-y border-border bg-muted/80",
        variant === "inset" && "py-16",
        className
      )}
    >
      <div className={siteContainer}>{children}</div>
    </section>
  );
}