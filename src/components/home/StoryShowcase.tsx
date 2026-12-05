"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Flame, Sparkles, Truck, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { APPLE_SPRING_GENTLE } from "@/lib/motion";
import { LiquidGlassCard } from "@/components/glass/LiquidGlassCard";
import { LiquidButton } from "@/components/glass/LiquidButton";

const PILLARS = [
  {
    icon: Flame,
    tag: "01 · Maillard Craft",
    title: "The Lacy-Edge Smash",
    copy: "Fresh seasoned beef pressed hard onto roaring cast-iron flat-tops so the edges caramelize into crisp, savory lace while the center stays juicy.",
  },
  {
    icon: Sparkles,
    tag: "02 · Crunch Engineering",
    title: "Crispy From First Bite to Last",
    copy: "Buttermilk-brined chicken ridges, flaky grilled parathas, toasted artisan sub buns, and skin-on masala fries seasoned the moment they leave the fryer.",
  },
  {
    icon: Truck,
    tag: "03 · Karachi Cloud Kitchen",
    title: "Packed Hot. Transparent Pricing.",
    copy: `${siteConfig.pricing.taxTransparencyCopy} Delivered hot across Karachi in ${siteConfig.pricing.deliveryEta}, ${siteConfig.hours.display}.`,
  },
] as const;

export function StoryShowcase() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-24">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        {/* Left Sticky Studio Photography Frame */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={APPLE_SPRING_GENTLE}
          className="lg:col-span-6"
        >
          <LiquidGlassCard className="overflow-hidden p-3 bg-[#09090B]">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[20px]">
              <Image
                src="/images/hero/story-crust.jpg"
                alt="Freshly smashed Crusta beef patty sizzling on dark cast-iron griddle"
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/15" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF8C48]">
                    Main food street, Karachi
                  </p>
                  <p className="font-display text-xl font-extrabold text-white">
                    All About The Crust.
                  </p>
                </div>
                <span className="rounded-full border border-white/25 bg-black/50 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                  450°F Flat-Top
                </span>
              </div>
            </div>
          </LiquidGlassCard>
        </motion.div>

        {/* Right 3 Craft Pillars */}
        <div className="lg:col-span-6 space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF7A2F]">
              Our Craft
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
              Why Every Bite Has Crust.
            </h2>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
              {siteConfig.brand.storySummary}
            </p>
          </div>

          <div className="space-y-3">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.tag}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ ...APPLE_SPRING_GENTLE, delay: idx * 0.08 }}
                >
                  <LiquidGlassCard className="p-4 sm:p-5">
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#FF7A2F]/18 text-[#FF8C48]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#FF8C48]">
                          {pillar.tag}
                        </p>
                        <h3 className="mt-0.5 font-display text-base font-bold text-[var(--text-primary)]">
                          {pillar.title}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                          {pillar.copy}
                        </p>
                      </div>
                    </div>
                  </LiquidGlassCard>
                </motion.div>
              );
            })}
          </div>

          <div className="pt-1">
            <Link href="/our-story">
              <LiquidButton variant="glass" size="md">
                <span>Read Our Full Story</span>
                <ArrowRight className="h-4 w-4 text-[#FF7A2F]" />
              </LiquidButton>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
