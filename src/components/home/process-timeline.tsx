"use client";

import { motion, useReducedMotion } from "framer-motion";

const steps = [
  { n: "01", title: "Understand the platform", body: "Read what BizSkills officially publishes about its mission and packages." },
  { n: "02", title: "Explore learning packages", body: "Compare Marketing, Influence, Finance, and Office Mastery curricula." },
  { n: "03", title: "Review pricing & conditions", body: "Check fees, refund windows, and affiliate rules before paying." },
  { n: "04", title: "Decide whether to join", body: "Use evidence—not hype—to choose your next step." },
];

export function ProcessTimeline() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mt-12">
      <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent md:block" />
      <div className="grid gap-6 md:grid-cols-4">
        {steps.map((step, i) => (
          <motion.div
            key={step.n}
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.45 }}
            className="group relative glass-panel rounded-2xl p-6 transition-colors hover:border-accent/35"
          >
            <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 bg-accent/10 font-mono text-sm font-bold text-accent">
              {step.n}
            </span>
            <h3 className="text-lg font-semibold text-white">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{step.body}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}