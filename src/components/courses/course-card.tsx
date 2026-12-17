"use client";

import Link from "next/link";
import { ArrowUpRight, Briefcase, Megaphone, Sparkles, TrendingUp } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { CoursePackage } from "@/types";
import { VerificationBadge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const iconBySlug = {
  "marketing-mastery": Megaphone,
  "influence-mastery": Sparkles,
  "finance-mastery": TrendingUp,
  "office-mastery": Briefcase,
} as const;

const accentBar = {
  "marketing-mastery": "from-[#4ec8ff] to-[#06a7e1]",
  "influence-mastery": "from-[#a78bfa] to-[#06a7e1]",
  "finance-mastery": "from-[#34d399] to-[#0c82a7]",
  "office-mastery": "from-[#fbbf24] to-[#06a7e1]",
} as const;

export function CourseCard({ course, index = 0 }: { course: CoursePackage; index?: number }) {
  const reduce = useReducedMotion();
  const Icon = iconBySlug[course.slug as keyof typeof iconBySlug] ?? Megaphone;
  const bar = accentBar[course.slug as keyof typeof accentBar] ?? accentBar["marketing-mastery"];

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative h-full"
    >
      <motion.div
        className="absolute -inset-[1px] rounded-[1.35rem] bg-gradient-to-br from-accent/50 via-transparent to-secondary/40 opacity-0 blur-sm transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden
      />
      <Link
        href={`/courses/${course.slug}`}
        className="relative flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-border bg-elevated/90 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.35)] backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-1"
      >
        <div
          className={cn(
            "absolute left-0 top-0 h-full w-1 bg-gradient-to-b opacity-80 transition-all duration-300 group-hover:w-1.5",
            bar
          )}
        />
        <div className="relative flex items-start justify-between gap-3 pl-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-background/80 text-accent shadow-inner">
            <Icon className="h-5 w-5" aria-hidden />
          </div>
          <VerificationBadge status={course.verificationStatus} className="shrink-0" />
        </div>

        <div className="relative mt-6 pl-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent/90">
            {course.courses.length} topics listed
          </p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight text-white">{course.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{course.tagline}</p>
        </div>

        <div className="relative mt-5 flex flex-wrap gap-2 pl-2">
          {course.courses.slice(0, 3).map((item) => (
            <span
              key={item}
              className="rounded-full border border-border bg-background/60 px-2.5 py-1 text-xs text-white/80"
            >
              {item}
            </span>
          ))}
          {course.courses.length > 3 && (
            <span className="rounded-full border border-dashed border-white/15 px-2.5 py-1 text-xs text-white/50">
              +{course.courses.length - 3} more
            </span>
          )}
        </div>

        <div className="relative mt-auto flex items-center justify-between border-t border-border pt-5 pl-2">
          <span className="text-xs text-white/45">Updated {course.lastVerified}</span>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent transition-all duration-300 group-hover:gap-2">
            Open dossier <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>

        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[1.25rem] opacity-0 group-hover:opacity-100">
          <span className="absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/8 to-transparent [animation:shimmer-slide_1.4s_ease-in-out]" />
        </div>
      </Link>
    </motion.article>
  );
}