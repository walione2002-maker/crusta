"use client";

import React, { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Search, LayoutGrid, RotateCcw, ArrowRight } from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  getCategoryItemCount,
  type CategoryId,
} from "@/data/menu";
import { APPLE_SPRING_SNAPPY } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/store/useUIStore";
import { LiquidSheet } from "@/components/glass/LiquidSheet";
import { MenuItemCard } from "@/components/ordering/MenuItemCard";

interface MenuExplorerProps {
  activeCategory: CategoryId | "all";
  onChangeCategory: (category: CategoryId | "all") => void;
  title?: string;
  subtitle?: string;
}

export function MenuExplorer({
  activeCategory,
  onChangeCategory,
  title = "The Complete Menu.",
  subtitle = "Smash burgers, chicken burgers, wraps, custom subs, pasta bowls, and sides — all prices already include 15% tax.",
}: MenuExplorerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const allCategoriesOpen = useUIStore((s) => s.allCategoriesOpen);
  const setAllCategoriesOpen = useUIStore((s) => s.setAllCategoriesOpen);

  const visibleCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const targetCats =
      activeCategory === "all"
        ? MENU_CATEGORIES
        : MENU_CATEGORIES.filter((c) => c.id === activeCategory);

    return targetCats
      .map((cat) => {
        const items = MENU_ITEMS.filter((item) => {
          if (item.categoryId !== cat.id) return false;
          if (!q) return true;
          return (
            item.name.toLowerCase().includes(q) ||
            item.description.toLowerCase().includes(q) ||
            item.detailedDescription.toLowerCase().includes(q) ||
            item.tags.some((t) => t.toLowerCase().includes(q)) ||
            cat.name.toLowerCase().includes(q)
          );
        });
        return { category: cat, items };
      })
      .filter((section) => section.items.length > 0);
  }, [activeCategory, searchQuery]);

  const totalMatchingItems = visibleCategories.reduce(
    (sum, s) => sum + s.items.length,
    0
  );

  const resetFilters = () => {
    setSearchQuery("");
    onChangeCategory("all");
  };

  return (
    <section
      id="menu-explorer"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-20"
    >
      {/* Section Header */}
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF7A2F]">
            All 6 Categories · 18 Handcrafted Items
          </p>
          <h2 className="mt-1.5 font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)]">
            {title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[var(--text-secondary)]">
            {subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setAllCategoriesOpen(true)}
          className="liquid-glass-pill inline-flex min-h-[42px] shrink-0 items-center gap-2 self-start rounded-full px-4 text-xs font-semibold text-[var(--text-primary)] hover:border-[#FF7A2F]/50 cursor-pointer"
        >
          <LayoutGrid className="h-4 w-4 text-[#FF7A2F]" />
          <span>All Categories (6)</span>
        </button>
      </div>

      {/* Sticky Floating Liquid Glass Menu Dock */}
      <div className="sticky top-[86px] z-30 mb-10">
        <div className="liquid-glass-elevated flex flex-col gap-2.5 rounded-[26px] p-2.5 lg:flex-row lg:items-center lg:justify-between">
          {/* Category Pill Rail with Mercury layoutId Indicator */}
          <div className="no-scrollbar flex items-center gap-1 overflow-x-auto pb-0.5 lg:pb-0">
            <button
              type="button"
              onClick={() => onChangeCategory("all")}
              className={cn(
                "relative shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer",
                activeCategory === "all"
                  ? "text-white"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              )}
            >
              {activeCategory === "all" && (
                <motion.span
                  layoutId="menu-category-pill"
                  transition={APPLE_SPRING_SNAPPY}
                  className="absolute inset-0 rounded-full bg-gradient-to-b from-[#FF8C3E] to-[#EA5B12] shadow-[0_6px_16px_rgba(255,107,26,0.45)]"
                />
              )}
              <span className="relative z-10">All ({MENU_ITEMS.length})</span>
            </button>

            {MENU_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onChangeCategory(cat.id)}
                  className={cn(
                    "relative shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer",
                    active
                      ? "text-white"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="menu-category-pill"
                      transition={APPLE_SPRING_SNAPPY}
                      className="absolute inset-0 rounded-full bg-gradient-to-b from-[#FF8C3E] to-[#EA5B12] shadow-[0_6px_16px_rgba(255,107,26,0.45)]"
                    />
                  )}
                  <span className="relative z-10">{cat.name}</span>
                </button>
              );
            })}
          </div>

          {/* Inline Live Search */}
          <div className="relative lg:w-72 shrink-0">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search smash burgers, wraps, pasta..."
              className="glass-input w-full rounded-full py-2 pl-9 pr-4 text-xs placeholder:text-[var(--text-muted)]"
            />
          </div>
        </div>
      </div>

      {/* Category Sections & 18-Item Grid */}
      {totalMatchingItems === 0 ? (
        <div className="liquid-glass rounded-[28px] p-10 text-center space-y-4">
          <p className="font-display text-lg font-bold text-[var(--text-primary)]">
            No items found — try a different search or category.
          </p>
          <p className="text-sm text-[var(--text-secondary)]">
            Nothing matched &ldquo;{searchQuery}&rdquo;. Reset filters to view
            all 18 Crusta items.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#FF7A2F] px-5 py-2 text-xs font-semibold text-white cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-14">
          {visibleCategories.map(({ category, items }) => (
            <div key={category.id} id={`cat-${category.id}`} className="space-y-5">
              <div className="flex flex-col gap-1 border-b border-[var(--divider)] pb-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
                    {category.name}
                  </h3>
                  <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                    {category.subtitle}
                  </p>
                </div>
                <span className="text-xs font-semibold text-[var(--text-muted)] tabular-nums">
                  {items.length} {items.length === 1 ? "item" : "items"}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => (
                  <MenuItemCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* All Categories Quick-Jump Sheet */}
      <LiquidSheet
        open={allCategoriesOpen}
        onClose={() => setAllCategoriesOpen(false)}
        title="All Categories"
        subtitle="Jump straight to any Crusta category"
        maxWidthClass="max-w-lg"
      >
        <div className="space-y-2.5">
          {MENU_CATEGORIES.map((cat) => {
            const count = getCategoryItemCount(cat.id);
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  onChangeCategory(cat.id);
                  setAllCategoriesOpen(false);
                  const el = document.getElementById("menu-explorer");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="liquid-glass flex w-full items-center justify-between gap-3 rounded-2xl p-4 text-left hover:border-[#FF7A2F]/50 transition cursor-pointer"
              >
                <div>
                  <p className="font-display text-base font-bold text-[var(--text-primary)]">
                    {cat.name}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {cat.subtitle}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="rounded-full bg-[#FF7A2F]/20 px-2.5 py-1 text-xs font-bold text-[#FF8C48] tabular-nums">
                    {count}
                  </span>
                  <ArrowRight className="h-4 w-4 text-[var(--text-muted)]" />
                </div>
              </button>
            );
          })}
        </div>
      </LiquidSheet>
    </section>
  );
}
