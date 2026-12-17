"use client";

import { motion, useReducedMotion } from "framer-motion";

const timeline = [
  { step: 1, title: "Official site", body: "Open bizskills.in in your browser." },
  { step: 2, title: "Compare packages", body: "Review mastery bundles and module lists." },
  { step: 3, title: "Policies", body: "Read refund (2 hours) and affiliate excerpts." },
  { step: 4, title: "Enroll safely", body: "Pay only via official checkout; store receipts." },
];

export function JoinTimeline() {
  const reduce = useReducedMotion();

  return (
    <div className="mt-12">
      <div className="relative flex flex-col gap-6 md:flex-row md:justify-between">
        <div className="absolute left-4 top-8 hidden h-[calc(100%-4rem)] w-0.5 bg-primary/15 md:left-0 md:block md:h-0.5 md:w-full md:translate-y-8" />
        {timeline.map((item, i) => (
          <motion.div
            key={item.step}
            className="relative flex-1 rounded-2xl border border-primary/10 bg-surface p-6"
            initial={reduce ? undefined : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-accent text-sm font-bold text-primary">
              {item.step}
            </div>
            <h3 className="font-bold text-primary">{item.title}</h3>
            <p className="mt-2 text-sm text-text/70">{item.body}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}