"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Plus, SlidersHorizontal, Sparkles } from "lucide-react";
import { SIGNATURE_ITEMS } from "@/data/menu";
import { bentoItemVariants } from "@/lib/motion";
import { calculateDiscountPercent, formatPKR } from "@/lib/pricing";
import { useCartStore } from "@/store/useCartStore";
import { useUIStore } from "@/store/useUIStore";
import { LiquidGlassCard } from "@/components/glass/LiquidGlassCard";
import { LiquidButton } from "@/components/glass/LiquidButton";

export function SignaturesBento() {
  const openCustomizer = useUIStore((s) => s.openCustomizer);
  const addItem = useCartStore((s) => s.addItem);
  const showIslandToast = useUIStore((s) => s.showIslandToast);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-20">
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full liquid-glass-pill px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF8C48]">
            <Sparkles className="h-3.5 w-3.5" />
            Chef&apos;s Selection
          </span>
          <h2 className="mt-2.5 font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)]">
            The Crusta Signatures.
          </h2>
          <p className="mt-2 text-base text-[var(--text-secondary)]">
            The four bites Karachi keeps coming back for.
          </p>
        </div>

        <Link href="/menu">
          <LiquidButton variant="glass" size="md">
            <span>View Full Menu</span>
            <ArrowRight className="h-4 w-4 text-[#FF7A2F]" />
          </LiquidButton>
        </Link>
      </div>

      {/* Asymmetric Apple Bento Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        {SIGNATURE_ITEMS.map((item, idx) => {
          const isLarge = idx === 0 || idx === 3;
          const colSpan =
            idx === 0
              ? "md:col-span-7"
              : idx === 1
                ? "md:col-span-5"
                : idx === 2
                  ? "md:col-span-5"
                  : "md:col-span-7";
          const discountPct = calculateDiscountPercent(
            item.price,
            item.originalPrice
          );

          return (
            <motion.div
              key={item.id}
              custom={idx}
              variants={bentoItemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              className={colSpan}
            >
              <LiquidGlassCard
                enableTilt
                interactive
                onClick={() => openCustomizer(item)}
                className="group relative flex h-[340px] sm:h-[380px] flex-col justify-between overflow-hidden p-5 sm:p-7 bg-[#09090B] text-white"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  loading="eager"
                  sizes={
                    isLarge
                      ? "(max-width: 768px) 100vw, 58vw"
                      : "(max-width: 768px) 100vw, 45vw"
                  }
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/20"
                />

                {/* Top pill row — normal flow so it never collides with bottom text */}
                <div className="relative z-10 flex items-center justify-between gap-2">
                  {discountPct ? (
                    <span className="rounded-full bg-[#FF7A2F] px-3 py-1 text-xs font-bold text-white shadow">
                      Save {discountPct}%
                    </span>
                  ) : (
                    <span />
                  )}
                  <span className="rounded-full border border-white/20 bg-black/55 px-3 py-1 text-[11px] font-semibold text-amber-200 backdrop-blur-md">
                    Signature #{idx + 1}
                  </span>
                </div>

                {/* Bottom foreground copy */}
                <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div className="max-w-md space-y-1.5">
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                      {item.name}
                    </h3>
                    <p className="text-sm text-zinc-200 line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  <div
                    className="flex items-center justify-between gap-3 sm:flex-col sm:items-end shrink-0"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-2xl font-extrabold text-white tabular-nums">
                        {formatPKR(item.price)}
                      </span>
                      {item.originalPrice && (
                        <span className="text-xs text-zinc-400 line-through tabular-nums">
                          {formatPKR(item.originalPrice)}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <LiquidButton
                        type="button"
                        variant="glass"
                        size="sm"
                        onClick={() => openCustomizer(item)}
                        className="border-white/25 bg-white/12 text-white hover:bg-white/20"
                      >
                        <SlidersHorizontal className="h-3.5 w-3.5 text-[#FF8C3E]" />
                        Customise
                      </LiquidButton>
                      <LiquidButton
                        type="button"
                        variant="primary"
                        size="sm"
                        aria-label={`Quick add ${item.name}`}
                        onClick={() => {
                          addItem({
                            menuItemId: item.id,
                            name: item.name,
                            image: item.image,
                            basePrice: item.price,
                            quantity: 1,
                            addons: [],
                          });
                          showIslandToast({
                            title: `Added ${item.name}`,
                            subtitle: "Added to bag",
                            image: item.image,
                            totalAmount: item.price,
                          });
                        }}
                      >
                        <Plus className="h-4 w-4" />
                      </LiquidButton>
                    </div>
                  </div>
                </div>
              </LiquidGlassCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
