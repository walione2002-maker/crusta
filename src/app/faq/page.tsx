"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, HelpCircle, Phone } from "lucide-react";
import { FAQ_CATEGORIES, FAQ_ITEMS } from "@/data/faqs";
import { siteConfig } from "@/config/site";
import { APPLE_EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { LiquidGlassCard } from "@/components/glass/LiquidGlassCard";
import { LiquidButton } from "@/components/glass/LiquidButton";

export default function FaqPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const filteredFaqs = useMemo(() => {
    if (selectedCategory === "All") return FAQ_ITEMS;
    return FAQ_ITEMS.filter((f) => f.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-14 space-y-8">
      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF7A2F]/18 border border-[#FF7A2F]/35 px-3 py-1 text-xs font-semibold text-[#FF8C48]">
          <HelpCircle className="h-3.5 w-3.5" />
          Help Center
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)]">
          Frequently Asked Questions
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)]">
          Everything you need to know about Crusta ordering, 15% tax-inclusive
          pricing, Karachi delivery, and refunds.
        </p>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2">
        {FAQ_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={cn(
              "rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer",
              selectedCategory === cat
                ? "bg-[#FF7A2F] text-white shadow"
                : "liquid-glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Accordion */}
      <div className="space-y-3">
        {filteredFaqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <LiquidGlassCard key={faq.id} className="overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                className="flex w-full items-center justify-between gap-4 p-5 text-left cursor-pointer"
                aria-expanded={isOpen}
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF8C48]">
                    {faq.category}
                  </span>
                  <h2 className="mt-0.5 font-display text-base sm:text-lg font-bold text-[var(--text-primary)]">
                    {faq.question}
                  </h2>
                </div>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 shrink-0 text-[var(--text-secondary)] transition-transform duration-300",
                    isOpen && "rotate-180 text-[#FF7A2F]"
                  )}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: APPLE_EASE_OUT }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-[var(--divider)] px-5 py-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </LiquidGlassCard>
          );
        })}
      </div>

      {/* Still Need Help */}
      <LiquidGlassCard elevated className="p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-lg font-bold text-[var(--text-primary)]">
            Still need help?
          </p>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            Call {siteConfig.contact.phoneDisplay} or reach our Karachi team directly.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <a href={siteConfig.contact.phoneHref}>
            <LiquidButton variant="glass" size="md">
              <Phone className="h-4 w-4 text-[#FF7A2F]" />
              Call Kitchen
            </LiquidButton>
          </a>
          <Link href="/contact">
            <LiquidButton variant="primary" size="md">
              Contact Us
            </LiquidButton>
          </Link>
        </div>
      </LiquidGlassCard>
    </div>
  );
}
