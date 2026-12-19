"use client";

import { motion, useReducedMotion } from "framer-motion";
import { guideProfile } from "@/data/guide-profile";
import { cn } from "@/lib/utils";

const floatEmojis = [
  { emoji: "💬", x: "12%", y: "18%", delay: 0 },
  { emoji: "✨", x: "78%", y: "14%", delay: 0.4 },
  { emoji: "📱", x: "82%", y: "68%", delay: 0.8 },
  { emoji: "🤝", x: "10%", y: "72%", delay: 1.1 },
] as const;

export function MentorContactVisual({ className }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <div
      className={cn(
        "relative mx-auto flex aspect-[4/3] w-full max-w-md items-center justify-center lg:max-w-none lg:aspect-square",
        className
      )}
      aria-hidden
    >
      <div className="pointer-events-none absolute inset-6 rounded-[2rem] bg-[radial-gradient(circle_at_40%_35%,color-mix(in_srgb,var(--accent)_22%,transparent),transparent_65%)]" />

      {floatEmojis.map(({ emoji, x, y, delay }) => (
        <motion.span
          key={emoji + x}
          className="absolute text-2xl sm:text-3xl"
          style={{ left: x, top: y }}
          initial={reduce ? false : { opacity: 0, scale: 0.6 }}
          animate={
            reduce
              ? { opacity: 1, scale: 1 }
              : {
                  opacity: 1,
                  scale: 1,
                  y: [0, -10, 0],
                  rotate: [0, 6, -4, 0],
                }
          }
          transition={{
            opacity: { delay, duration: 0.4 },
            scale: { delay, duration: 0.4 },
            y: { delay: delay + 0.5, duration: 3.2, repeat: Infinity, ease: "easeInOut" },
            rotate: { delay: delay + 0.5, duration: 4, repeat: Infinity, ease: "easeInOut" },
          }}
        >
          {emoji}
        </motion.span>
      ))}

      <motion.div
        className="panel-surface relative z-10 flex w-[min(100%,280px)] flex-col items-center rounded-3xl border px-6 pb-8 pt-10 shadow-[var(--shadow-card)] sm:w-[300px]"
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <motion.div
          className="absolute -top-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[color-mix(in_srgb,var(--accent)_35%,var(--border))] bg-[var(--accent-surface)] text-3xl shadow-lg"
          animate={reduce ? undefined : { rotate: [0, 14, -8, 10, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 1.2, ease: "easeInOut" }}
        >
          👋
        </motion.div>

        <div className="mt-4 flex h-24 w-24 items-center justify-center rounded-full border-2 border-[color-mix(in_srgb,var(--accent)_40%,var(--border))] bg-gradient-to-br from-[var(--accent-surface)] to-surface text-3xl font-bold tracking-tight text-white">
          {guideProfile.initials}
        </div>

        <p className="mt-4 text-center text-lg font-bold text-white">{guideProfile.name}</p>
        <p className="mt-1 text-center text-sm text-[var(--text-muted)]">Aapka mentor — WhatsApp ready</p>

        <motion.div
          className="mt-5 max-w-[220px] rounded-2xl rounded-bl-sm border border-[color-mix(in_srgb,var(--accent)_28%,var(--border))] bg-[var(--accent-surface)] px-4 py-3 text-center text-sm font-medium leading-snug text-white/90"
          animate={reduce ? undefined : { scale: [1, 1.03, 1] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        >
          Sawal ho? Message kar do — main guide karunga
        </motion.div>
      </motion.div>
    </div>
  );
}