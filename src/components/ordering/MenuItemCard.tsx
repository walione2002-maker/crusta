"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, SlidersHorizontal, Flame, Sparkles } from "lucide-react";
import { type MenuItem } from "@/data/menu";
import { calculateDiscountPercent, formatPKR } from "@/lib/pricing";
import { useCartStore } from "@/store/useCartStore";
import { useUIStore } from "@/store/useUIStore";
import { LiquidGlassCard } from "@/components/glass/LiquidGlassCard";
import { LiquidButton } from "@/components/glass/LiquidButton";

interface MenuItemCardProps {
  item: MenuItem;
  featured?: boolean;
}

export function MenuItemCard({ item, featured = false }: MenuItemCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const openCustomizer = useUIStore((s) => s.openCustomizer);
  const showIslandToast = useUIStore((s) => s.showIslandToast);

  const discountPct = calculateDiscountPercent(item.price, item.originalPrice);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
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
      subtitle: "Added to your Crusta bag",
      image: item.image,
      totalAmount: item.price,
    });
  };

  return (
    <LiquidGlassCard
      enableTilt
      interactive
      onClick={() => openCustomizer(item)}
      className="group flex h-full flex-col p-3.5 sm:p-4"
    >
      {/* Concentric inner media frame (28px outer - 12px pad -> 20px inner) */}
      <div
        className={`relative w-full overflow-hidden rounded-[20px] bg-black/40 ${
          featured ? "aspect-[16/10]" : "aspect-[4/3]"
        }`}
      >
        <Image
          src={item.image}
          alt={item.name}
          fill
          loading="eager"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
        />

        {/* Top badges */}
        <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          {discountPct ? (
            <span className="inline-flex items-center rounded-full bg-[#FF7A2F] px-2.5 py-1 text-[11px] font-bold tracking-tight text-white shadow-[0_6px_16px_rgba(255,107,26,0.45)]">
              Save {discountPct}%
            </span>
          ) : (
            <span />
          )}

          {item.isSignature && (
            <span className="inline-flex items-center gap-1 rounded-full bg-black/55 backdrop-blur-md border border-white/20 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-200">
              <Sparkles className="h-3 w-3 text-[#FF8C3E]" />
              Signature
            </span>
          )}

          {item.isSubBuilder && (
            <span className="inline-flex items-center gap-1 rounded-full bg-black/55 backdrop-blur-md border border-white/20 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-200">
              Studio
            </span>
          )}
        </div>

        {/* Bottom spice / tag indicator */}
        {typeof item.spiceLevel === "number" && item.spiceLevel > 0 && (
          <div className="absolute bottom-2.5 left-3 flex items-center gap-1 rounded-full bg-black/50 backdrop-blur-md border border-white/15 px-2.5 py-1 text-[10px] font-medium text-white/90">
            <Flame className="h-3 w-3 text-[#FF7A2F]" />
            <span>
              {item.spiceLevel === 1
                ? "Mild Crust"
                : item.spiceLevel === 2
                  ? "Medium Heat"
                  : "Bold Kick"}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between pt-4 px-1">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-lg font-bold tracking-tight text-[var(--text-primary)] group-hover:text-[#FF8C48] transition-colors">
              {item.name}
            </h3>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            {item.description}
          </p>
        </div>

        {/* Pricing + Actions */}
        <div className="mt-5 flex items-center justify-between gap-2 border-t border-[var(--divider)] pt-3.5">
          <div className="flex flex-col">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-lg font-extrabold text-[var(--text-primary)] tabular-nums">
                {formatPKR(item.price)}
              </span>
              {item.originalPrice && (
                <span className="text-xs text-[var(--text-muted)] line-through tabular-nums">
                  {formatPKR(item.originalPrice)}
                </span>
              )}
            </div>
            <span className="text-[10px] font-medium text-[var(--text-muted)]">
              Includes 15% tax
            </span>
          </div>

          <div
            className="flex items-center gap-1.5"
            onClick={(e) => e.stopPropagation()}
          >
            {item.isSubBuilder ? (
              <>
                <Link
                  href="/build-your-own-sub"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-gradient-to-b from-[#FF8C3E] to-[#EA5B12] px-3.5 py-2 text-xs font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_8px_20px_-6px_rgba(255,107,26,0.5)] transition hover:brightness-105"
                >
                  Launch Builder
                </Link>
                <LiquidButton
                  type="button"
                  variant="glass"
                  size="sm"
                  onClick={() => openCustomizer(item)}
                  aria-label={`Customise ${item.name}`}
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                </LiquidButton>
              </>
            ) : (
              <>
                <LiquidButton
                  type="button"
                  variant="glass"
                  size="sm"
                  onClick={() => openCustomizer(item)}
                >
                  <SlidersHorizontal className="h-3.5 w-3.5 text-[#FF7A2F]" />
                  <span>Customise</span>
                </LiquidButton>
                <LiquidButton
                  type="button"
                  variant="primary"
                  size="sm"
                  onClick={handleQuickAdd}
                  aria-label={`Quick add ${item.name}`}
                  className="px-3"
                >
                  <Plus className="h-4 w-4" />
                </LiquidButton>
              </>
            )}
          </div>
        </div>
      </div>
    </LiquidGlassCard>
  );
}
