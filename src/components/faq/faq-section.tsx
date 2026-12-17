"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { FaqItem } from "@/types";
import { faqCategories } from "@/data/faq";
import { Input } from "@/components/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

export function FaqSection({ items, preview = false }: { items: FaqItem[]; preview?: boolean }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    let list = items;
    if (category !== "All") list = list.filter((i) => i.category === category);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (i) =>
          i.question.toLowerCase().includes(q) || i.answer.toLowerCase().includes(q)
      );
    }
    return preview ? list.slice(0, 4) : list;
  }, [items, query, category, preview]);

  return (
    <div>
      {!preview && (
        <div className="mb-8 grid gap-4 md:grid-cols-[1fr_auto]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text/45" />
            <Input
              className="pl-10"
              placeholder="Search questions..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search FAQ"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {["All", ...faqCategories].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  category === cat
                    ? "bg-primary text-white"
                    : "bg-muted text-primary hover:bg-primary/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      <Accordion type="single" collapsible className="w-full">
        {filtered.map((item) => (
          <AccordionItem key={item.id} value={item.id}>
            <AccordionTrigger>{item.question}</AccordionTrigger>
            <AccordionContent>
              <p>{item.answer}</p>
              {item.sources && item.sources.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-3">
                  {item.sources.map((s) => (
                    <Link
                      key={s.url}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-secondary"
                    >
                      {s.label} <ExternalLink className="h-3 w-3" />
                    </Link>
                  ))}
                </div>
              )}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      {filtered.length === 0 && (
        <p className="py-8 text-center text-sm text-text/60">No questions match your search.</p>
      )}
    </div>
  );
}