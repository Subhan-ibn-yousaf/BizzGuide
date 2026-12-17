"use client";

import { useState } from "react";
import { CheckCircle2, Lightbulb, Rocket, ShieldCheck, Wallet } from "lucide-react";
import { SectionHeading } from "@/components/home/section-heading";
import { EarnPhaseCard } from "@/components/earning/earn-phase-card";
import { InvestmentMotivationVisual } from "@/components/landing/investment-motivation-visual";
import { FadeIn } from "@/components/home/motion";

const points = [
  {
    title: "Paisa pehle bhi ja raha hai",
    body: "Chai, snacks, reels gifts, useless shopping — har month hazaar chhoti cheezein. Woh bhi investment nahi, sirf guzar jata hai.",
  },
  {
    title: "Ek baar khud par try",
    body: "Skills par ek dafa invest karke dekh lo. Agar direction clear ho gaya to yeh fazool kharch se behtar hai.",
  },
  {
    title: "Worst case bhi theek",
    body: "Agar kuch na bane bhi — yeh amount waise bhi tum fazool cheezon mein uda dete. Kam az kam yahan tumne apne liye koshish ki.",
  },
  {
    title: "Best case — mehnat + consistency",
    body: "Jab regular mehnat karoge, seekhoge aur apply karoge to apne haath khud apna future utha sakte ho. Yahi asli return hai.",
  },
] as const;

const icons = [Wallet, Lightbulb, ShieldCheck, Rocket] as const;

const leftMotivation = [
  "Har mahine paisa snacks, gifts aur choti shopping mein khatam — skills par lagao to shayad wapas aaye.",
  "Package = ek dafa ka try; lottery ya blind risk nahi, clear learning path hai.",
  "Agar kuch na bana bhi, yeh amount tum waise hi uda dete — yahan kam az kam tumne khud ko chance diya.",
  "Consistency + mehnat = apne paon par khade hona; yahi asli win hai.",
] as const;

export function InvestmentMotivationSection() {
  const [activePoint, setActivePoint] = useState(0);

  return (
    <FadeIn>
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="min-w-0">
          <SectionHeading
            eyebrow="Socho zara"
            title="Investment kyun? — dar nahi, faisla"
            description="Package lena lottery nahi — yeh khud par ek clear try hai."
          />
          <p className="mt-5 text-base font-semibold leading-snug text-white md:text-lg">
            Ghabrao mat — pehle samjho, phir decide karo. Yeh mindset tumhe payment se pehle clear
            rakhega.
          </p>
          <ul className="mt-5 space-y-3">
            {leftMotivation.map((line) => (
              <li key={line} className="flex gap-3 text-sm leading-relaxed text-[var(--text-muted)]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                <span>{line}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 rounded-xl border border-[color-mix(in_srgb,var(--accent)_22%,var(--border))] bg-[var(--accent-surface)] px-4 py-3 text-sm leading-relaxed text-white/88">
            <strong className="text-[var(--accent-bright)]">Yaad rakho:</strong> mehnat aur discipline
            tumhari hai — main direction dikhata hoon, result tumhari consistency se aata hai. Guarantee
            koi nahi, lekin bina try ke regret zyada hota hai.
          </p>
        </div>

        <InvestmentMotivationVisual className="w-full max-w-[320px] justify-self-center lg:max-w-[340px] lg:justify-self-end" />
      </div>

      <div className="relative z-0 mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {points.map((item, i) => {
          const Icon = icons[i] ?? Rocket;
          return (
            <EarnPhaseCard
              key={item.title}
              index={i + 1}
              labelPrefix="SOCH"
              title={item.title}
              body={item.body}
              icon={Icon}
              featured={activePoint === i}
              selectable
              onSelect={() => setActivePoint(i)}
              delay={0.05 + i * 0.06}
            />
          );
        })}
      </div>
    </FadeIn>
  );
}