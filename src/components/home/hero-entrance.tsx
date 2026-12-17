"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { guideProfile } from "@/data/guide-profile";
import { Button } from "@/components/ui/button";

export function HeroEntrance() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
      className="flex h-full flex-col justify-center lg:col-span-3 lg:pr-2"
    >
      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
        BizSkills — digital earning platform
      </p>
      <h1 className="mt-2 text-balance text-3xl font-bold leading-[1.12] tracking-tight text-white md:text-4xl lg:text-[2.35rem]">
        International company jo tumhein{" "}
        <span className="gradient-text-accent">digital courses</span> se earn karna sikhati hai
      </h1>
      <p className="mt-5 max-w-none text-base leading-relaxed text-[var(--text-muted)] md:text-lg">
        <strong className="font-medium text-white/95">BizSkills</strong> aik international learning company
        hai — yahan log structured{" "}
        <strong className="font-medium text-white/90">digital packages</strong> lete hain, skills seekhte
        hain, phir unhi skills se freelancing, social media aur{" "}
        <strong className="font-medium text-white/90">affiliate</strong> par earning start karte hain.
      </p>
      <p className="mt-4 max-w-none text-sm leading-relaxed text-[var(--text-muted)] md:text-base">
        Total <strong className="text-white">4 packages</strong> — Marketing, Influence, Finance aur Office
        Mastery. Har package ke andar alag courses (ads, Canva, content, affiliate waghera) — tum apni
        situation ke hisaab se level choose karo, ek hi jagah se poora roadmap.
      </p>
      <p className="mt-4 max-w-none text-sm leading-relaxed text-white/85">
        Agar tum serious ho — sirf scroll nahi, badlav chahte ho — to package lena pehla step hai. Main{" "}
        <strong className="text-white">{guideProfile.name}</strong> tumhein mentor ki tarah poori guide
        dunga: kaun sa package, earning kaise, social media se affiliate — taake tum akela na raho.
        Pehle intro video dekho, phir packages section se decide karo.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild size="lg" variant="glow">
          <Link href="#packages">
            Dekho packages <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </motion.div>
  );
}