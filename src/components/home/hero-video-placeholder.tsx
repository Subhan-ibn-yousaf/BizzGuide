"use client";

import { Play } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

export function HeroVideoPlaceholder() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.15 }}
      className="relative mx-auto flex w-full max-w-xl flex-1 lg:mx-0 lg:ml-auto lg:max-w-none"
    >
      <div className="panel-surface relative min-h-[min(52vw,240px)] w-full flex-1 overflow-hidden rounded-2xl bg-elevated shadow-[var(--shadow-card)] sm:min-h-[280px] lg:min-h-[min(100%,420px)] lg:h-full">
        <div className="absolute inset-0 bg-gradient-to-br from-muted via-surface to-background" />
        <div className="ui-grid-lines absolute inset-0 opacity-30" />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-border bg-surface shadow-lg">
            <Play className="ml-1 h-7 w-7 text-accent" fill="currentColor" aria-hidden />
          </div>
          <p className="text-sm font-semibold text-white">Muhammad Subhan — intro</p>
          <p className="max-w-[240px] text-xs text-[var(--text-muted)]">
            Yahan meri short video aayegi: kaun hoon, kyun help karta hoon, aur start kaise karna hai.
          </p>
        </div>
        <span className="absolute left-3 top-3 rounded-full border border-border bg-background/80 px-2 py-0.5 text-[10px] font-medium text-[var(--text-muted)]">
          Coming soon
        </span>
      </div>
    </motion.div>
  );
}