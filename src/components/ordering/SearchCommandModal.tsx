"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, Plus, SlidersHorizontal, ArrowRight } from "lucide-react";
import { MENU_CATEGORIES, MENU_ITEMS } from "@/data/menu";
import { formatPKR } from "@/lib/pricing";
import { useCartStore } from "@/store/useCartStore";
import { useUIStore } from "@/store/useUIStore";
import { LiquidSheet } from "@/components/glass/LiquidSheet";

export function SearchCommandModal() {
  const open = useUIStore((s) => s.searchOpen);
  const setOpen = useUIStore((s) => s.setSearchOpen);
  const openCustomizer = useUIStore((s) => s.openCustomizer);
  const showIslandToast = useUIStore((s) => s.showIslandToast);
  const addItem = useCartStore((s) => s.addItem);

  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MENU_ITEMS.slice(0, 8);
    return MENU_ITEMS.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.detailedDescription.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q)) ||
        item.categoryId.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <LiquidSheet
      open={open}
      onClose={() => setOpen(false)}
      title="Search Crusta Menu"
      subtitle="Smash burgers, crispy chicken, wraps, custom subs, pasta & fries"
      maxWidthClass="max-w-2xl"
    >
      <div className="space-y-5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#FF7A2F]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Classic Smash, Zingerato Wrap, Alfredo, Fries..."
            className="glass-input w-full rounded-2xl py-3.5 pl-11 pr-4 text-sm placeholder:text-[var(--text-muted)]"
          />
        </div>

        {/* Quick category pills */}
        <div className="flex flex-wrap gap-1.5">
          {MENU_CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={
                cat.id === "build-your-own-sub"
                  ? "/build-your-own-sub"
                  : `/menu?category=${cat.id}`
              }
              onClick={() => setOpen(false)}
              className="liquid-glass-pill inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              {cat.shortName}
              <ArrowRight className="h-3 w-3 opacity-60" />
            </Link>
          ))}
        </div>

        {/* Results */}
        {results.length === 0 ? (
          <div className="liquid-glass rounded-2xl p-8 text-center space-y-3">
            <p className="text-sm font-semibold text-[var(--text-primary)]">
              No items found — try a different search or category.
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="rounded-full bg-[#FF7A2F] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Reset Search
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            {results.map((item) => (
              <div
                key={item.id}
                className="liquid-glass flex items-center justify-between gap-3 rounded-2xl p-2.5 hover:border-[#FF7A2F]/40 transition"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-xl">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="70px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-bold text-[var(--text-primary)]">
                      {item.name}
                    </p>
                    <p className="truncate text-xs text-[var(--text-secondary)]">
                      {item.description}
                    </p>
                    <div className="mt-0.5 flex items-baseline gap-2">
                      <span className="text-xs font-bold text-[#FF8C48] tabular-nums">
                        {formatPKR(item.price)}
                      </span>
                      {item.originalPrice && (
                        <span className="text-[11px] text-[var(--text-muted)] line-through tabular-nums">
                          {formatPKR(item.originalPrice)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      openCustomizer(item);
                    }}
                    aria-label={`Customise ${item.name}`}
                    className="liquid-glass-pill inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-primary)] hover:border-[#FF7A2F]/50 cursor-pointer"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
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
                    aria-label={`Add ${item.name}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FF7A2F] text-white hover:brightness-105 cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </LiquidSheet>
  );
}
