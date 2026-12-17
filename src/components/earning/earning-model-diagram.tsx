"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

const nodes = [
  {
    id: "skills",
    title: "Learn skills",
    subtitle: "Courses & live trainings",
    doc: "Official",
  },
  {
    id: "freelance",
    title: "Freelance services",
    subtitle: "Fiverr, clients, agencies",
    doc: "General path",
  },
  {
    id: "affiliate",
    title: "Affiliate / referrals",
    subtitle: "If enrolled in program",
    doc: "Partially documented",
  },
  {
    id: "business",
    title: "Digital services",
    subtitle: "Design, ads, websites",
    doc: "General path",
  },
];

export function EarningModelDiagram() {
  const reduce = useReducedMotion();

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {nodes.map((node, i) => (
        <motion.div
          key={node.id}
          className="rounded-2xl border border-primary/10 bg-surface p-5"
          whileHover={reduce ? undefined : { y: -4 }}
        >
          <Badge variant={node.doc === "Official" ? "verified" : "partially-verified"} className="mb-3">
            {node.doc}
          </Badge>
          <h3 className="font-bold text-primary">{node.title}</h3>
          <p className="mt-1 text-sm text-text/70">{node.subtitle}</p>
          {i < nodes.length - 1 && (
            <span className="mt-3 hidden text-xs text-text/45 lg:block">↓ Outcome varies</span>
          )}
        </motion.div>
      ))}
    </div>
  );
}