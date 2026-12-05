"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import {
  MENU_CATEGORIES,
  getCategoryItemCount,
  type CategoryId,
} from "@/data/menu";
import { bentoItemVariants } from "@/lib/motion";
import { LiquidGlassCard } from "@/components/glass/LiquidGlassCard";

interface CravingStripProps {
  onSelectCategory: (categoryId: CategoryId) => void;
}

export function CravingStrip({ onSelectCategory }: CravingStripProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF7A2F]">
            Explore by Craving
          </p>
          <h2 className="mt-1 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
            What Are You Craving?
          </h2>
        </div>
        <p className="text-sm text-[var(--text-secondary)]">
          Tap any category to jump straight to fresh items.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
        {MENU_CATEGORIES.map((cat, idx) => {
          const count = getCategoryItemCount(cat.id);
          return (
            <motion.div
              key={cat.id}
              custom={idx}
              variants={bentoItemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.05 }}
            >
              <LiquidGlassCard
                interactive
                enableTilt
                onClick={() => onSelectCategory(cat.id)}
                className="group flex h-full flex-col p-2.5"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px]">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    loading="eager"
                    sizes="(max-width: 640px) 50vw, 200px"
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <span className="absolute top-2 right-2 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-md tabular-nums">
                    {count}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between px-1 pt-3 pb-1">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#FF8C48]">
                      {cat.cravingTag}
                    </p>
                    <h3 className="mt-0.5 font-display text-sm font-bold leading-snug text-[var(--text-primary)] group-hover:text-[#FF8C48] transition-colors">
                      {cat.name}
                    </h3>
                  </div>
                  <div className="mt-2 flex items-center justify-end text-[11px] font-medium text-[var(--text-muted)] group-hover:text-[var(--text-primary)]">
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
