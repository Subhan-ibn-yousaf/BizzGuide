"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BookOpen, LineChart, Search, ShieldCheck } from "lucide-react";

export function HeroIllustration() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto aspect-[4/3] w-full max-w-lg">
      <div className="absolute inset-4 rounded-[2rem] bg-gradient-to-br from-secondary/20 via-surface to-accent/25 shadow-[0_20px_60px_rgba(16,43,53,0.12)]" />
      <motion.div
        className="absolute left-[8%] top-[12%] w-[55%] rounded-2xl border border-primary/10 bg-surface p-4 shadow-lg"
        animate={reduce ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="mb-3 h-2 w-16 rounded-full bg-muted" />
        <div className="space-y-2">
          <div className="h-2 w-full rounded bg-muted" />
          <div className="h-2 w-4/5 rounded bg-muted" />
          <div className="mt-4 flex gap-2">
            <div className="h-8 flex-1 rounded-lg bg-accent/50" />
            <div className="h-8 flex-1 rounded-lg bg-secondary/20" />
          </div>
        </div>
        <p className="mt-3 text-xs font-semibold text-white/80">Research workspace</p>
      </motion.div>

      {[
        { Icon: Search, className: "right-[6%] top-[18%]", label: "Verify sources" },
        { Icon: BookOpen, className: "right-[10%] bottom-[22%]", label: "Packages" },
        { Icon: LineChart, className: "left-[6%] bottom-[18%]", label: "Earning models" },
        { Icon: ShieldCheck, className: "left-[12%] top-[38%]", label: "Risk checks" },
      ].map(({ Icon, className, label }, i) => (
        <motion.div
          key={label}
          className={`absolute ${className} flex items-center gap-2 rounded-xl border border-secondary/30 bg-surface/95 px-3 py-2 text-xs font-semibold text-white shadow-md`}
          animate={reduce ? undefined : { y: [0, i % 2 ? 5 : -5, 0] }}
          transition={{ duration: 4 + i * 0.3, repeat: Infinity, ease: "easeInOut" }}
        >
          <Icon className="h-4 w-4 text-secondary" />
          {label}
        </motion.div>
      ))}

      <div className="absolute bottom-[8%] left-1/2 w-[70%] -translate-x-1/2 rounded-2xl border border-primary/10 bg-primary p-4 text-white shadow-xl">
        <p className="text-xs uppercase tracking-wider text-accent/90">Independent review</p>
        <p className="mt-1 text-sm font-medium">
          Compare official policies, curricula, and earning claims before you pay.
        </p>
      </div>
    </div>
  );
}