"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { MENU_CATEGORIES, MENU_ITEMS, type CategoryId } from "@/data/menu";
import { useUIStore } from "@/store/useUIStore";
import { MenuExplorer } from "@/components/home/MenuExplorer";

function MenuPageContent() {
  const searchParams = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<
    CategoryId | "all" | null
  >(null);

  const urlCatParam = searchParams.get("category");
  const urlCategory: CategoryId | "all" =
    urlCatParam && MENU_CATEGORIES.some((c) => c.id === urlCatParam)
      ? (urlCatParam as CategoryId)
      : "all";

  const activeCategory = selectedCategory ?? urlCategory;

  const itemSlug = searchParams.get("item");
  useEffect(() => {
    if (!itemSlug) return;
    const found = MENU_ITEMS.find((i) => i.id === itemSlug);
    if (!found) return;
    const timer = setTimeout(() => {
      useUIStore.getState().openCustomizer(found);
    }, 50);
    return () => clearTimeout(timer);
  }, [itemSlug]);

  return (
    <div className="pt-4">
      <MenuExplorer
        activeCategory={activeCategory}
        onChangeCategory={setSelectedCategory}
        title="The Menu."
        subtitle="Smash burgers, chicken burgers, wraps, Build Your Own Sub, pasta bowls and sides — every item customisable. Prices already include 15% tax."
      />
    </div>
  );
}

export default function MenuPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="liquid-glass h-64 rounded-[28px] animate-pulse" />
        </div>
      }
    >
      <MenuPageContent />
    </Suspense>
  );
}
