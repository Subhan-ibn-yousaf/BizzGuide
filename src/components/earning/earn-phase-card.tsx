"use client";

import type { LucideIcon } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const accentIcon =
  "border-[color-mix(in_srgb,var(--accent)_35%,var(--border))] bg-[var(--accent-surface)] text-[var(--accent-bright)]";
const accentIconFeatured =
  "border-[color-mix(in_srgb,var(--accent)_45%,var(--border))] bg-[color-mix(in_srgb,var(--accent)_18%,var(--elevated))] text-[var(--accent-bright)] ui-accent-glow";

export function EarnPhaseCard({
  index,
  labelPrefix,
  title,
  body,
  icon: Icon,
  featured = false,
  badge,
  delay = 0,
  selectable = false,
  onSelect,
}: {
  index: number;
  labelPrefix: "STEP" | "FAIDA" | "SOCH";
  title: string;
  body: string;
  icon: LucideIcon;
  featured?: boolean;
  badge?: string;
  delay?: number;
  selectable?: boolean;
  onSelect?: () => void;
}) {
  const reduce = useReducedMotion();
  const num = String(index).padStart(2, "0");
  const cornerLabel = `${labelPrefix} ${num}`;
  const active = featured;

  const cardClass = cn(
    "relative flex min-h-[200px] w-full flex-col overflow-hidden rounded-2xl border p-5 text-left md:min-h-[220px] md:p-6",
    "bg-gradient-to-b from-elevated to-surface transition-all duration-200",
    active
      ? "panel-accent ui-accent-ring shadow-[0_0_32px_color-mix(in_srgb,var(--accent)_12%,transparent)]"
      : "border-border",
    selectable &&
      !active &&
      "cursor-pointer hover:border-[color-mix(in_srgb,var(--accent)_28%,var(--border))] hover:bg-[color-mix(in_srgb,var(--accent)_4%,var(--surface))]",
    selectable &&
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
  );

  const inner = (
    <>
      <span
        className="pointer-events-none absolute -right-1 top-2 select-none text-7xl font-bold leading-none text-white/[0.04]"
        aria-hidden
      >
        {num}
      </span>

      <div className="relative flex items-start justify-between gap-2">
        <span
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border",
            active ? accentIconFeatured : accentIcon
          )}
        >
          <Icon className="h-5 w-5" strokeWidth={1.75} />
        </span>
        <span className="text-[10px] font-bold tracking-[0.2em] text-white/35">{cornerLabel}</span>
      </div>

      <h3 className="relative mt-5 text-base font-bold text-white md:text-lg">{title}</h3>
      <p className="relative mt-3 flex-1 text-sm leading-relaxed text-[var(--text-muted)]">{body}</p>

      {badge && (
        <Badge
          variant="accent"
          className="relative mt-4 w-fit border-[color-mix(in_srgb,var(--accent)_40%,var(--border))] bg-[var(--accent-surface)] text-[var(--accent-bright)]"
        >
          {badge}
        </Badge>
      )}
    </>
  );

  if (selectable && onSelect) {
    return (
      <motion.button
        type="button"
        initial={reduce ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.45, delay }}
        onClick={onSelect}
        aria-pressed={active}
        className={cardClass}
      >
        {inner}
      </motion.button>
    );
  }

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay }}
      className={cardClass}
    >
      {inner}
    </motion.article>
  );
}