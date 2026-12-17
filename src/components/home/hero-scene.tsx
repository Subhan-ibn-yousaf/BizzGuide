"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FileSearch, Layers, Scale, Shield } from "lucide-react";

const chips = [
  { icon: FileSearch, label: "Official policies", x: "8%", y: "14%" },
  { icon: Layers, label: "4 mastery packages", x: "62%", y: "10%" },
  { icon: Scale, label: "Refund rules", x: "70%", y: "58%" },
  { icon: Shield, label: "Risk signals", x: "12%", y: "62%" },
];

export function HeroScene() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[480px]">
      <div className="absolute inset-0 rounded-[2rem] glass-panel shadow-[0_32px_80px_rgba(0,0,0,0.45)]">
        <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-secondary/15 via-transparent to-accent/10" />
        <div className="border-b border-white/10 px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>
          <p className="mt-3 font-mono text-xs text-white/50">bizguide.research — live dossier</p>
        </div>
        <div className="space-y-3 p-6">
          {["Sources linked", "Claims labeled", "Gaps flagged"].map((row, i) => (
            <motion.div
              key={row}
              initial={reduce ? false : { opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.12 }}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-background/50 px-4 py-3"
            >
              <span className="text-sm text-white/85">{row}</span>
              <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-bold uppercase text-accent">
                Active
              </span>
            </motion.div>
          ))}
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[72, 48, 91].map((h, i) => (
              <div key={i} className="flex flex-col justify-end rounded-lg border border-white/10 bg-muted/60 p-2">
                <motion.div
                  className="rounded-md bg-gradient-to-t from-primary to-accent"
                  initial={{ height: 0 }}
                  animate={{ height: h * 0.35 }}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.8, ease: "easeOut" }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {chips.map(({ icon: Icon, label, x, y }, i) => (
        <motion.div
          key={label}
          className="absolute glass-panel rounded-2xl px-3 py-2 shadow-lg"
          style={{ left: x, top: y }}
          animate={reduce ? undefined : { y: [0, i % 2 === 0 ? -6 : 6, 0] }}
          transition={{ duration: 5 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="flex items-center gap-2 text-xs font-semibold text-white">
            <Icon className="h-3.5 w-3.5 text-accent" />
            {label}
          </div>
        </motion.div>
      ))}
    </div>
  );
}