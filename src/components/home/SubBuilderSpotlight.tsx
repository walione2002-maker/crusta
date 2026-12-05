"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Layers, SlidersHorizontal, Sparkles } from "lucide-react";
import { MENU_ITEMS } from "@/data/menu";
import { SUB_BASE_PRICE, SUB_ORIGINAL_PRICE } from "@/data/sub-builder";
import { APPLE_SPRING_GENTLE } from "@/lib/motion";
import { formatPKR } from "@/lib/pricing";
import { useUIStore } from "@/store/useUIStore";
import { LiquidGlassCard } from "@/components/glass/LiquidGlassCard";
import { LiquidButton } from "@/components/glass/LiquidButton";

export function SubBuilderSpotlight() {
  const openCustomizer = useUIStore((s) => s.openCustomizer);
  const subItem = MENU_ITEMS.find((i) => i.id === "build-your-own-sub");

  const floatingLayers = [
    { label: "Italian Herb Sub", color: "from-amber-400/25 to-orange-500/10", delay: 0 },
    { label: "Crispy Zinger / Fajita", color: "from-orange-500/25 to-red-500/10", delay: 0.08 },
    { label: "10 Crisp Veggies", color: "from-emerald-400/25 to-lime-500/10", delay: 0.16 },
    { label: "7 Signature Sauces", color: "from-rose-400/25 to-amber-500/10", delay: 0.24 },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-20">
      <LiquidGlassCard elevated className="overflow-hidden p-6 sm:p-10 lg:p-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF7A2F]/18 border border-[#FF7A2F]/35 px-3.5 py-1 text-xs font-semibold text-[#FF8C48]">
              <Sparkles className="h-3.5 w-3.5" />
              Interactive Sub Studio
            </span>

            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)]">
              Your Sub. Your Rules.
            </h2>

            <p className="text-base leading-relaxed text-[var(--text-secondary)]">
              Sub bun, chicken filling, your veggies, your sauces, your toppings
              — build it exactly how you crave it. Base price{" "}
              <span className="font-bold text-[var(--text-primary)] tabular-nums">
                {formatPKR(SUB_BASE_PRICE)}
              </span>{" "}
              <span className="text-[var(--text-muted)] line-through tabular-nums">
                (was {formatPKR(SUB_ORIGINAL_PRICE)})
              </span>{" "}
              on offer.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link href="/build-your-own-sub">
                <LiquidButton variant="primary" size="lg" magnetic>
                  <Layers className="h-4 w-4" />
                  <span>Launch Sub Studio</span>
                  <ArrowRight className="h-4 w-4" />
                </LiquidButton>
              </Link>

              {subItem && (
                <LiquidButton
                  type="button"
                  variant="glass"
                  size="lg"
                  onClick={() => openCustomizer(subItem)}
                >
                  <SlidersHorizontal className="h-4 w-4 text-[#FF7A2F]" />
                  <span>Quick Customise</span>
                </LiquidButton>
              )}
            </div>
          </div>

          {/* Right Animated Layered Sub Visual Preview */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-md rounded-[26px] border border-white/15 bg-[#0A0A0D] p-6 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_24px_60px_rgba(0,0,0,0.65)]">
              <div className="mb-4 flex items-center justify-between text-xs">
                <span className="font-semibold uppercase tracking-wider text-zinc-400">
                  Live Stack Preview
                </span>
                <span className="rounded-full bg-[#FF7A2F]/20 px-2.5 py-0.5 font-bold text-[#FF8C48] tabular-nums">
                  From Rs. 425
                </span>
              </div>

              {/* Animated SVG Sub Cross-Section */}
              <div className="space-y-2.5 py-3">
                <motion.div
                  initial={{ opacity: 0, y: -14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ ...APPLE_SPRING_GENTLE, delay: 0.05 }}
                  className="mx-auto h-9 w-[92%] rounded-t-full bg-gradient-to-b from-[#EAB064] via-[#C97D32] to-[#8B4D18] shadow-inner flex items-center justify-around px-8"
                >
                  <span className="h-1 w-3 rounded-full bg-amber-100/75 rotate-12" />
                  <span className="h-1 w-3 rounded-full bg-lime-300/65 -rotate-12" />
                  <span className="h-1 w-3 rounded-full bg-amber-100/75 rotate-6" />
                  <span className="h-1 w-3 rounded-full bg-lime-300/65 -rotate-6" />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scaleX: 0.88 }}
                  whileInView={{ opacity: 1, scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ ...APPLE_SPRING_GENTLE, delay: 0.14 }}
                  className="mx-auto h-2.5 w-[86%] rounded-full bg-gradient-to-r from-[#FF6B22] via-[#FF9B3E] to-[#F59E0B] shadow-[0_0_14px_rgba(255,122,47,0.5)]"
                />

                <motion.div
                  initial={{ opacity: 0, scaleX: 0.9 }}
                  whileInView={{ opacity: 1, scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ ...APPLE_SPRING_GENTLE, delay: 0.22 }}
                  className="mx-auto h-3.5 w-[88%] rounded-full bg-gradient-to-r from-emerald-500 via-lime-400 to-green-500 opacity-90"
                />

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ ...APPLE_SPRING_GENTLE, delay: 0.3 }}
                  className="mx-auto h-7 w-[90%] rounded-2xl bg-gradient-to-r from-[#C2691D] via-[#E59B47] to-[#B45309] shadow-md"
                />

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ ...APPLE_SPRING_GENTLE, delay: 0.36 }}
                  className="mx-auto h-6 w-[92%] rounded-b-2xl bg-gradient-to-b from-[#D2893B] to-[#7D4112]"
                />
              </div>

              {/* Layer Pills */}
              <div className="mt-4 grid grid-cols-2 gap-2">
                {floatingLayers.map((layer) => (
                  <motion.div
                    key={layer.label}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ ...APPLE_SPRING_GENTLE, delay: layer.delay }}
                    className={`rounded-xl border border-white/12 bg-gradient-to-br ${layer.color} px-3 py-2 text-[11px] font-semibold text-white`}
                  >
                    {layer.label}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </LiquidGlassCard>
    </section>
  );
}
