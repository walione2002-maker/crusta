"use client";

import React from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ShoppingBag, ArrowRight, CheckCircle2, Search } from "lucide-react";
import { APPLE_SPRING_SNAPPY } from "@/lib/motion";
import { formatPKR } from "@/lib/pricing";
import { useCartStore, useCartTotals } from "@/store/useCartStore";
import { useUIStore } from "@/store/useUIStore";
import { AnimatedNumber } from "@/components/glass/AnimatedNumber";
import { useIsMounted } from "@/lib/useIsMounted";

export function DynamicIslandCart() {
  const pathname = usePathname();
  const mounted = useIsMounted();
  const islandToast = useUIStore((s) => s.islandToast);
  const setCartOpen = useUIStore((s) => s.setCartOpen);
  const setSearchOpen = useUIStore((s) => s.setSearchOpen);
  const cartOpen = useUIStore((s) => s.cartOpen);

  const hasHydrated = useCartStore((s) => s.hasHydrated);
  const { itemCount, subtotal } = useCartTotals();

  if (!mounted || !hasHydrated) return null;

  const isCheckout = pathname.startsWith("/checkout");
  const showToast = Boolean(islandToast);
  const showPersistentCart =
    !showToast && itemCount > 0 && !cartOpen && !isCheckout;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex justify-center sm:justify-end px-4 sm:px-6 sm:bottom-6">
      <AnimatePresence mode="wait">
        {showToast && islandToast && (
          <motion.div
            key={`toast-${islandToast.id}`}
            initial={{ opacity: 0, y: 24, scale: 0.86 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.9 }}
            transition={APPLE_SPRING_SNAPPY}
            onClick={() => setCartOpen(true)}
            className="pointer-events-auto liquid-glass-elevated flex max-w-md cursor-pointer items-center gap-3 rounded-full py-2 pl-2.5 pr-4 shadow-[0_24px_50px_-10px_rgba(0,0,0,0.85)]"
          >
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-white/20">
              {islandToast.image ? (
                <Image
                  src={islandToast.image}
                  alt={islandToast.title}
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#FF7A2F]">
                  <CheckCircle2 className="h-5 w-5 text-white" />
                </div>
              )}
            </div>
            <div className="min-w-0 flex-1 pr-2">
              <p className="flex items-center gap-1.5 truncate text-xs font-bold text-[var(--text-primary)]">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                <span className="truncate">{islandToast.title}</span>
              </p>
              <p className="truncate text-[11px] text-[var(--text-secondary)]">
                {islandToast.subtitle}
                {typeof islandToast.totalAmount === "number"
                  ? ` · ${formatPKR(islandToast.totalAmount)}`
                  : ""}
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#FF7A2F] px-3 py-1.5 text-[11px] font-semibold text-white">
              Bag <ArrowRight className="h-3 w-3" />
            </span>
          </motion.div>
        )}

        {showPersistentCart && (
          <motion.div
            key="persistent-capsule"
            initial={{ opacity: 0, y: 24, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.92 }}
            transition={APPLE_SPRING_SNAPPY}
            className="pointer-events-auto liquid-glass-elevated flex items-center gap-2 rounded-full p-1.5 shadow-[0_22px_50px_-10px_rgba(0,0,0,0.85)]"
          >
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Quick search"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/8 [data-theme='light']:bg-black/6 text-[var(--text-primary)] transition hover:bg-white/15 sm:hidden cursor-pointer"
            >
              <Search className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="flex min-h-[42px] items-center gap-3 rounded-full bg-gradient-to-b from-[#FF8C3E] to-[#EA5B12] px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] transition hover:brightness-105 cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5">
                <ShoppingBag className="h-4 w-4" />
                <span className="tabular-nums">
                  {itemCount} {itemCount === 1 ? "item" : "items"}
                </span>
              </span>
              <span className="h-3.5 w-px bg-white/30" />
              <span className="font-bold">
                <AnimatedNumber value={subtotal} prefix="Rs. " />
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-black/20 px-2.5 py-0.5 text-[11px]">
                View Bag <ArrowRight className="h-3 w-3" />
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
