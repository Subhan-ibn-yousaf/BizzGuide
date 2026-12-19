"use client";

import Link from "next/link";
import { Check, Gift } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { CoursePackage } from "@/types";
import { formatPkr } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const tierAccent = {
  Starter: {
    pill: "border-border bg-elevated text-[var(--text-muted)]",
    check: "text-white/70",
  },
  Popular: {
    pill: "border-[color-mix(in_srgb,var(--accent)_40%,var(--border))] bg-[var(--accent-surface)] text-[var(--accent-bright)]",
    check: "text-[var(--accent-bright)]",
  },
  Growth: {
    pill: "border-[color-mix(in_srgb,var(--accent)_30%,var(--border))] bg-[var(--accent-surface)] text-[var(--accent)]",
    check: "text-[var(--accent)]",
  },
  Complete: {
    pill: "border-[color-mix(in_srgb,var(--accent-deep)_35%,var(--border))] bg-[color-mix(in_srgb,var(--accent-deep)_12%,var(--surface))] text-[var(--accent-bright)]",
    check: "text-[var(--accent-bright)]",
  },
} as const;

export function PackagePricingCard({
  course,
  index = 0,
}: {
  course: CoursePackage;
  index?: number;
}) {
  const reduce = useReducedMotion();
  const label = (course.tierLabel ?? "Package") as keyof typeof tierAccent;
  const accent = tierAccent[label] ?? tierAccent.Starter;
  const featured = course.featured;
  const denseList = course.courses.length >= 5;

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className={cn(
        "panel-surface relative flex h-full min-h-[22rem] flex-col rounded-2xl p-5 sm:min-h-[24rem] lg:p-6",
        featured && "panel-accent ui-accent-ring"
      )}
    >
      <div className="relative flex items-start justify-between gap-3">
        <span
          className={cn(
            "inline-flex rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide",
            accent.pill
          )}
        >
          {course.tierLabel}
        </span>
        {course.pricePkr != null && (
          <span className="text-right text-xl font-bold leading-none text-white sm:text-2xl">
            {formatPkr(course.pricePkr)}
          </span>
        )}
      </div>

      <h3 className="mt-3 text-lg font-bold leading-snug text-white">{course.title}</h3>
      <p className="mt-1.5 text-xs leading-snug text-white/55">{course.tagline}</p>

      {course.statedProfitPkr != null && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-elevated px-3 py-2.5">
          <p className="text-xs text-[var(--text-muted)]">
            Profit in single lead{" "}
            <span className="font-bold text-white">{formatPkr(course.statedProfitPkr)}</span>
          </p>
          <Badge variant="guaranteed" className="text-[10px]">
            Guaranteed
          </Badge>
        </div>
      )}

      <ul
        className={cn(
          "mt-4 flex-1 border-t border-border pt-4",
          denseList
            ? "grid grid-cols-1 gap-1.5 lg:grid-cols-2 lg:gap-x-3 lg:gap-y-1.5"
            : "space-y-1.5"
        )}
      >
        {course.courses.map((item) => (
          <li key={item} className="flex gap-2 text-xs leading-snug text-white/85">
            <Check className={cn("mt-0.5 h-3.5 w-3.5 shrink-0", accent.check)} aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {course.bundleBonuses && course.bundleBonuses.length > 0 && (
        <ul className="mt-3 space-y-1.5">
          {course.bundleBonuses.map((bonus) => (
            <li
              key={bonus}
              className="flex items-start gap-2 rounded-md border border-dashed border-[color-mix(in_srgb,var(--accent)_30%,var(--border))] bg-[var(--accent-surface)] px-2 py-1.5 text-[11px] leading-snug text-[color-mix(in_srgb,var(--accent-bright)_85%,white)]"
            >
              <Gift className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
              {bonus}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
        <Button
          asChild
          variant={featured ? "glow" : "secondary"}
          className="h-10 w-full text-sm"
        >
          <Link href={`/courses/${course.slug}`}>View details</Link>
        </Button>
      </div>
    </motion.article>
  );
}