"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  Flame,
  Layers,
  Minus,
  Plus,
  RotateCcw,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import {
  SUB_BASE_PRICE,
  SUB_ORIGINAL_PRICE,
  SUB_BUNS,
  SUB_FILLINGS,
  SUB_VEGGIES,
  SUB_SAUCES,
  SUB_TOPPINGS,
  SUB_MEALS,
} from "@/data/sub-builder";
import { APPLE_SPRING_SNAPPY } from "@/lib/motion";
import { formatPKR, type SelectedAddon } from "@/lib/pricing";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/useCartStore";
import { useUIStore } from "@/store/useUIStore";
import { LiquidGlassCard } from "@/components/glass/LiquidGlassCard";
import { LiquidButton } from "@/components/glass/LiquidButton";
import { AnimatedNumber } from "@/components/glass/AnimatedNumber";

export function SubBuilderStudio() {
  const addItem = useCartStore((s) => s.addItem);
  const showIslandToast = useUIStore((s) => s.showIslandToast);

  const [bunId, setBunId] = useState<string>(SUB_BUNS[0].id);
  const [fillingId, setFillingId] = useState<string>(SUB_FILLINGS[0].id);
  const [selectedVeggies, setSelectedVeggies] = useState<string[]>([]);
  const [selectedSauces, setSelectedSauces] = useState<string[]>([
    "crusta-drizzle",
  ]);
  const [selectedToppings, setSelectedToppings] = useState<Record<string, number>>({});
  const [mealId, setMealId] = useState<string>("none");
  const [instructions, setInstructions] = useState("");
  const [quantity, setQuantity] = useState(1);

  const selectedBun = SUB_BUNS.find((b) => b.id === bunId) ?? SUB_BUNS[0];
  const selectedFilling =
    SUB_FILLINGS.find((f) => f.id === fillingId) ?? SUB_FILLINGS[0];
  const selectedMeal = SUB_MEALS.find((m) => m.id === mealId) ?? SUB_MEALS[0];

  const toggleVeggie = (id: string) => {
    setSelectedVeggies((prev) =>
      prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]
    );
  };

  const toggleSauce = (id: string) => {
    setSelectedSauces((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const stepTopping = (id: string, delta: number) => {
    setSelectedToppings((prev) => ({
      ...prev,
      [id]: Math.max(0, Math.min(4, (prev[id] ?? 0) + delta)),
    }));
  };

  const addons: SelectedAddon[] = useMemo(() => {
    const list: SelectedAddon[] = [];

    for (const vid of selectedVeggies) {
      const veg = SUB_VEGGIES.find((v) => v.id === vid);
      if (veg) {
        list.push({
          groupId: "choose-veggies",
          groupTitle: "Fresh Veggies",
          optionId: veg.id,
          name: veg.name,
          price: veg.price,
          quantity: 1,
        });
      }
    }

    for (const sid of selectedSauces) {
      const sauce = SUB_SAUCES.find((s) => s.id === sid);
      if (sauce && sauce.price > 0) {
        list.push({
          groupId: "sauce-it-up",
          groupTitle: "Signature Sauces",
          optionId: sauce.id,
          name: sauce.name,
          price: sauce.price,
          quantity: 1,
        });
      }
    }

    for (const topping of SUB_TOPPINGS) {
      const qty = selectedToppings[topping.id] ?? 0;
      if (qty > 0) {
        list.push({
          groupId: "extra-toppings",
          groupTitle: "Extra Toppings",
          optionId: topping.id,
          name: topping.name,
          price: topping.price,
          quantity: qty,
        });
      }
    }

    if (selectedMeal.price > 0) {
      list.push({
        groupId: "make-it-a-meal",
        groupTitle: "Meal Upgrade",
        optionId: selectedMeal.id,
        name: selectedMeal.name,
        price: selectedMeal.price,
        quantity: 1,
      });
    }

    return list;
  }, [selectedVeggies, selectedSauces, selectedToppings, selectedMeal]);

  const unitTotal =
    SUB_BASE_PRICE +
    addons.reduce((sum, a) => sum + a.price * a.quantity, 0);
  const grandLineTotal = unitTotal * quantity;

  const metrics = useMemo(() => {
    let crunch = selectedBun.crunch + selectedFilling.crunch;
    let heat = selectedFilling.heat;
    let creaminess = 24;
    let calories = selectedBun.calories + selectedFilling.calories + selectedMeal.calories;

    for (const vid of selectedVeggies) {
      const veg = SUB_VEGGIES.find((v) => v.id === vid);
      if (veg) {
        crunch += veg.crunchBoost;
        heat += veg.heatBoost;
        calories += veg.calories;
      }
    }

    for (const sid of selectedSauces) {
      const sauce = SUB_SAUCES.find((s) => s.id === sid);
      if (sauce) {
        heat += sauce.heatBoost;
        creaminess += sauce.creaminessBoost;
        calories += sauce.calories;
      }
    }

    for (const t of SUB_TOPPINGS) {
      const qty = selectedToppings[t.id] ?? 0;
      if (qty > 0) {
        calories += t.calories * qty;
        creaminess += t.creaminessBoost * qty;
        crunch += t.crunchBoost * qty;
      }
    }

    return {
      crunch: Math.min(100, crunch),
      heat: Math.min(100, heat),
      creaminess: Math.min(100, creaminess),
      calories,
    };
  }, [
    selectedBun,
    selectedFilling,
    selectedVeggies,
    selectedSauces,
    selectedToppings,
    selectedMeal,
  ]);

  const hasCheeseLayer =
    (selectedToppings["extra-cheese-slice"] ?? 0) > 0 ||
    (selectedToppings["melted-mozzarella"] ?? 0) > 0;
  const hasExtraProtein =
    (selectedToppings["extra-chicken-fillet"] ?? 0) > 0 ||
    (selectedToppings["extra-beef-patty"] ?? 0) > 0;

  const handleReset = () => {
    setBunId(SUB_BUNS[0].id);
    setFillingId(SUB_FILLINGS[0].id);
    setSelectedVeggies([]);
    setSelectedSauces(["crusta-drizzle"]);
    setSelectedToppings({});
    setMealId("none");
    setInstructions("");
    setQuantity(1);
  };

  const handleAddToBag = () => {
    const sauceNames = selectedSauces
      .map((id) => SUB_SAUCES.find((s) => s.id === id)?.name)
      .filter(Boolean)
      .join(", ");

    const summary = `${selectedBun.name} · ${selectedFilling.name}${
      sauceNames ? ` · ${sauceNames}` : ""
    }`;

    addItem({
      menuItemId: "build-your-own-sub",
      name: "Build Your Own Sub",
      image: "/images/menu/build-your-own-sub.jpg",
      basePrice: SUB_BASE_PRICE,
      quantity,
      addons,
      specialInstructions: instructions.trim() || undefined,
      customSummary: summary,
    });

    showIslandToast({
      title: "Custom Sub Added",
      subtitle: `${selectedBun.name} · ${selectedFilling.name}`,
      image: "/images/menu/build-your-own-sub.jpg",
      totalAmount: grandLineTotal,
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
      {/* Studio Header */}
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF7A2F]/18 border border-[#FF7A2F]/35 px-3 py-1 text-xs font-semibold text-[#FF8C48]">
            <Layers className="h-3.5 w-3.5" />
            5-Step Interactive Sub Studio
          </span>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)]">
            Build Your Own Sub.
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm sm:text-base text-[var(--text-secondary)]">
            Your sub, your rules — build it your way. Base price{" "}
            <strong className="text-[var(--text-primary)] tabular-nums">
              {formatPKR(SUB_BASE_PRICE)}
            </strong>{" "}
            <span className="line-through text-[var(--text-muted)] tabular-nums">
              {formatPKR(SUB_ORIGINAL_PRICE)}
            </span>{" "}
            (already includes 15% tax).
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="liquid-glass-pill inline-flex min-h-[40px] items-center gap-1.5 self-start rounded-full px-4 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Build
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        {/* LEFT STICKY VISUAL STAGE */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <LiquidGlassCard elevated className="p-5 sm:p-6 bg-[#09090C] text-white space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#FF8C48]">
                  Live Layer Architecture
                </p>
                <h2 className="font-display text-lg font-bold text-white">
                  {selectedBun.name}
                </h2>
              </div>
              <div className="text-right">
                <p className="text-[11px] text-zinc-400">Custom Unit Price</p>
                <AnimatedNumber
                  value={unitTotal}
                  prefix="Rs. "
                  className="font-display text-2xl font-extrabold text-white"
                />
              </div>
            </div>

            {/* Interactive Animated Sub Stack */}
            <div className="relative overflow-hidden rounded-[22px] border border-white/12 bg-gradient-to-b from-[#171312] via-[#0C0B0E] to-[#070709] px-5 py-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-6 h-28 rounded-full bg-[#FF6B1A]/20 blur-3xl"
              />

              <div className="relative z-10 mx-auto max-w-[330px] space-y-1.5">
                {/* 1. Top Artisan Bun Crown */}
                <motion.div
                  key={selectedBun.id}
                  initial={{ y: -14, opacity: 0.6 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={APPLE_SPRING_SNAPPY}
                  className="relative mx-auto h-12 w-[94%] rounded-t-[48px] rounded-b-lg shadow-[inset_0_4px_10px_rgba(255,255,255,0.28),0_8px_16px_rgba(0,0,0,0.45)] flex items-center justify-around px-8"
                  style={{
                    background: `linear-gradient(180deg, ${selectedBun.crustHighlight} 0%, ${selectedBun.crustColor} 85%)`,
                  }}
                >
                  {selectedBun.hasSesame &&
                    [1, 2, 3, 4, 5, 6].map((dot) => (
                      <span
                        key={dot}
                        className="h-1.5 w-2.5 rounded-full bg-amber-100/85 rotate-12"
                      />
                    ))}
                  {selectedBun.hasHerbs &&
                    [1, 2, 3, 4, 5].map((dot) => (
                      <span
                        key={dot}
                        className="h-1.5 w-1.5 rounded-full bg-lime-300/80"
                      />
                    ))}
                </motion.div>

                {/* 2. Signature Sauce Ribbons */}
                <AnimatePresence>
                  {selectedSauces.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, scaleX: 0.7 }}
                      animate={{ opacity: 1, scaleX: 1 }}
                      exit={{ opacity: 0, scaleX: 0.7 }}
                      transition={APPLE_SPRING_SNAPPY}
                      className="mx-auto flex w-[88%] flex-col gap-1 py-0.5"
                    >
                      {selectedSauces.map((sid) => {
                        const sauce = SUB_SAUCES.find((s) => s.id === sid);
                        if (!sauce) return null;
                        return (
                          <div
                            key={sid}
                            className="h-2 rounded-full shadow-sm"
                            style={{ backgroundColor: sauce.drizzleColor }}
                          />
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* 3. Melted Cheese Layer (when extra cheese/mozzarella chosen) */}
                <AnimatePresence>
                  {hasCheeseLayer && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scaleY: 0.5 }}
                      animate={{ opacity: 1, y: 0, scaleY: 1 }}
                      exit={{ opacity: 0, y: -8, scaleY: 0.5 }}
                      transition={APPLE_SPRING_SNAPPY}
                      className="mx-auto h-3.5 w-[90%] rounded-full bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.45)]"
                    />
                  )}
                </AnimatePresence>

                {/* 4. Fresh Veggies Stack */}
                <AnimatePresence>
                  {selectedVeggies.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.85 }}
                      transition={APPLE_SPRING_SNAPPY}
                      className="mx-auto flex w-[91%] flex-wrap items-center justify-center gap-1 rounded-full bg-emerald-950/70 px-3 py-1.5 border border-emerald-400/25"
                    >
                      {selectedVeggies.map((vid) => {
                        const veg = SUB_VEGGIES.find((v) => v.id === vid);
                        if (!veg) return null;
                        return (
                          <motion.span
                            key={vid}
                            layout
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0 }}
                            className="h-2.5 w-6 rounded-full shadow"
                            style={{ backgroundColor: veg.layerColor }}
                            title={veg.name}
                          />
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* 5. Primary Chicken Filling */}
                <motion.div
                  key={selectedFilling.id}
                  initial={{ scale: 0.94, opacity: 0.7 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={APPLE_SPRING_SNAPPY}
                  className="mx-auto flex h-8 w-[92%] items-center justify-between rounded-2xl px-4 shadow-md"
                  style={{
                    background: `linear-gradient(90deg, ${selectedFilling.color}, ${selectedFilling.accentColor}, ${selectedFilling.color})`,
                  }}
                >
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-white/95 drop-shadow">
                    {selectedFilling.name}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-white/70" />
                </motion.div>

                {/* Extra Protein / Crunch Layer */}
                <AnimatePresence>
                  {hasExtraProtein && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={APPLE_SPRING_SNAPPY}
                      className="mx-auto h-5 w-[88%] rounded-xl bg-gradient-to-r from-[#78350F] via-[#B45309] to-[#78350F] border border-amber-300/25 flex items-center justify-center text-[9px] font-bold uppercase tracking-widest text-amber-100"
                    >
                      + Double Protein Stack
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* 6. Bottom Sub Loaf */}
                <div
                  className="mx-auto h-7 w-[94%] rounded-t-md rounded-b-[26px] shadow-[inset_0_-4px_10px_rgba(0,0,0,0.45)]"
                  style={{
                    background: `linear-gradient(180deg, ${selectedBun.crustHighlight} 0%, ${selectedBun.crustColor} 100%)`,
                  }}
                />
              </div>

              {/* Active Layer Chips */}
              <div className="mt-5 flex flex-wrap justify-center gap-1.5">
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-amber-200">
                  {selectedFilling.name}
                </span>
                {selectedVeggies.slice(0, 4).map((vid) => {
                  const v = SUB_VEGGIES.find((x) => x.id === vid);
                  return v ? (
                    <span
                      key={vid}
                      className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-medium text-emerald-200"
                    >
                      {v.name}
                    </span>
                  ) : null;
                })}
                {selectedVeggies.length > 4 && (
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-zinc-300">
                    +{selectedVeggies.length - 4} more
                  </span>
                )}
              </div>
            </div>

            {/* Flavor Profile Telemetry Gauges */}
            <div className="grid grid-cols-3 gap-2.5 text-[11px]">
              {[
                { label: "Crunch", val: metrics.crunch, bar: "bg-amber-400" },
                { label: "Heat", val: metrics.heat, bar: "bg-orange-500" },
                { label: "Creamy", val: metrics.creaminess, bar: "bg-yellow-200" },
              ].map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5 space-y-1.5"
                >
                  <div className="flex items-center justify-between text-zinc-300">
                    <span>{m.label}</span>
                    <span className="font-bold text-white tabular-nums">
                      {m.val}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      animate={{ width: `${m.val}%` }}
                      transition={APPLE_SPRING_SNAPPY}
                      className={`h-full rounded-full ${m.bar}`}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-xs text-zinc-400 border-t border-white/10 pt-3">
              <span className="inline-flex items-center gap-1.5">
                <Flame className="h-3.5 w-3.5 text-[#FF7A2F]" />
                Est. Energy:{" "}
                <strong className="text-white tabular-nums">
                  {metrics.calories} kcal
                </strong>
              </span>
              <span>Includes 15% tax</span>
            </div>

            {/* Quantity + Add Custom Sub CTA */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="inline-flex items-center justify-between rounded-full border border-white/15 bg-white/8 px-2 py-1 sm:justify-start sm:gap-2">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease custom sub quantity"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/10 cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[20px] text-center text-sm font-bold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Increase custom sub quantity"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/10 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <LiquidButton
                type="button"
                variant="primary"
                size="lg"
                onClick={handleAddToBag}
                className="flex-1"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Add Custom Sub</span>
                <span>·</span>
                <AnimatedNumber value={grandLineTotal} prefix="Rs. " />
              </LiquidButton>
            </div>
          </LiquidGlassCard>
        </div>

        {/* RIGHT 5-STEP LIQUID GLASS CONFIGURATOR */}
        <div className="lg:col-span-7 space-y-6">
          {/* Step 1: Sub Bun */}
          <LiquidGlassCard className="p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#FF8C48]">
                  Step 01 · Base Loaf
                </p>
                <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  Choose Your Sub Bun
                </h2>
              </div>
              <span className="rounded-full bg-emerald-500/18 px-3 py-1 text-xs font-semibold text-emerald-400">
                Included in Rs. 425
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SUB_BUNS.map((bun) => {
                const active = bunId === bun.id;
                return (
                  <button
                    key={bun.id}
                    type="button"
                    onClick={() => setBunId(bun.id)}
                    className={cn(
                      "flex flex-col justify-between rounded-2xl border p-4 text-left transition cursor-pointer",
                      active
                        ? "border-[#FF7A2F] bg-[#FF7A2F]/16 shadow-[0_0_0_1px_rgba(255,122,47,0.45)]"
                        : "border-[var(--divider)] bg-white/[0.03] hover:border-white/25"
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-display text-sm font-bold text-[var(--text-primary)]">
                        {bun.name}
                      </span>
                      {active && <Check className="h-4 w-4 shrink-0 text-[#FF7A2F]" />}
                    </div>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">
                      {bun.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </LiquidGlassCard>

          {/* Step 2: Chicken Filling */}
          <LiquidGlassCard className="p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#FF8C48]">
                  Step 02 · Protein Core
                </p>
                <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  Choose Your Chicken Filling
                </h2>
              </div>
              <span className="rounded-full bg-emerald-500/18 px-3 py-1 text-xs font-semibold text-emerald-400">
                Included in Rs. 425
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SUB_FILLINGS.map((fill) => {
                const active = fillingId === fill.id;
                return (
                  <button
                    key={fill.id}
                    type="button"
                    onClick={() => setFillingId(fill.id)}
                    className={cn(
                      "flex flex-col justify-between rounded-2xl border p-4 text-left transition cursor-pointer",
                      active
                        ? "border-[#FF7A2F] bg-[#FF7A2F]/16 shadow-[0_0_0_1px_rgba(255,122,47,0.45)]"
                        : "border-[var(--divider)] bg-white/[0.03] hover:border-white/25"
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-display text-sm font-bold text-[var(--text-primary)]">
                        {fill.name}
                      </span>
                      {active && <Check className="h-4 w-4 shrink-0 text-[#FF7A2F]" />}
                    </div>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">
                      {fill.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </LiquidGlassCard>

          {/* Step 3: Fresh Veggies */}
          <LiquidGlassCard className="p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#FF8C48]">
                  Step 03 · Garden Crunch
                </p>
                <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  Fresh Veggies
                </h2>
                <p className="text-xs text-[var(--text-secondary)]">
                  Pick as many as you like · Each fresh veggie adds Rs. 60
                </p>
              </div>
              <span className="rounded-full bg-white/8 px-3 py-1 text-xs font-semibold text-[var(--text-secondary)] tabular-nums">
                {selectedVeggies.length} selected
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {SUB_VEGGIES.map((veg) => {
                const active = selectedVeggies.includes(veg.id);
                return (
                  <button
                    key={veg.id}
                    type="button"
                    onClick={() => toggleVeggie(veg.id)}
                    className={cn(
                      "inline-flex min-h-[42px] items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer",
                      active
                        ? "bg-[#FF7A2F] text-white shadow-[0_8px_20px_rgba(255,107,26,0.4)]"
                        : "liquid-glass-pill text-[var(--text-primary)] hover:border-white/30"
                    )}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: veg.layerColor }}
                    />
                    <span>{veg.name}</span>
                    <span
                      className={cn(
                        "tabular-nums text-[11px]",
                        active ? "text-white/90" : "text-[#FF8C48]"
                      )}
                    >
                      +{formatPKR(veg.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </LiquidGlassCard>

          {/* Step 4: Signature Sauces */}
          <LiquidGlassCard className="p-5 sm:p-6 space-y-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#FF8C48]">
                Step 04 · Drizzle &amp; Glaze
              </p>
              <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Signature Sauces
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                Crusta House Drizzle is included · Stack extra sauces for +Rs. 80 each
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {SUB_SAUCES.map((sauce) => {
                const active = selectedSauces.includes(sauce.id);
                return (
                  <button
                    key={sauce.id}
                    type="button"
                    onClick={() => toggleSauce(sauce.id)}
                    className={cn(
                      "flex items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition cursor-pointer",
                      active
                        ? "border-[#FF7A2F] bg-[#FF7A2F]/16 shadow-[0_0_0_1px_rgba(255,122,47,0.45)]"
                        : "border-[var(--divider)] bg-white/[0.03] hover:border-white/25"
                    )}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="h-4 w-4 shrink-0 rounded-full border border-white/30"
                        style={{ backgroundColor: sauce.drizzleColor }}
                      />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-[var(--text-primary)]">
                          {sauce.name}
                        </p>
                        <p className="truncate text-[11px] text-[var(--text-secondary)]">
                          {sauce.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 text-xs font-bold text-[#FF8C48] tabular-nums">
                      {sauce.price === 0 ? "Free" : `+${formatPKR(sauce.price)}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </LiquidGlassCard>

          {/* Step 5: Extra Toppings & Meal Upgrade */}
          <LiquidGlassCard className="p-5 sm:p-6 space-y-6">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#FF8C48]">
                Step 05 · Load &amp; Upgrade
              </p>
              <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Extra Toppings &amp; Meal Upgrade
              </h2>
            </div>

            {/* Extra Toppings Steppers */}
            <div className="divide-y divide-[var(--divider)]">
              {SUB_TOPPINGS.map((t) => {
                const count = selectedToppings[t.id] ?? 0;
                return (
                  <div
                    key={t.id}
                    className="flex items-center justify-between gap-3 py-3 first:pt-0"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[var(--text-primary)]">
                        {t.name}{" "}
                        <span className="text-xs font-normal text-[var(--text-muted)]">
                          ({t.portion})
                        </span>
                      </p>
                      <p className="text-xs font-semibold text-[#FF8C48] tabular-nums">
                        +{formatPKR(t.price)}
                      </p>
                    </div>
                    <div className="liquid-glass-pill inline-flex items-center gap-2 rounded-full p-1">
                      <button
                        type="button"
                        onClick={() => stepTopping(t.id, -1)}
                        disabled={count === 0}
                        aria-label={`Remove ${t.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/6 hover:bg-white/15 disabled:opacity-30 cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-[18px] text-center text-xs font-bold tabular-nums">
                        {count}
                      </span>
                      <button
                        type="button"
                        onClick={() => stepTopping(t.id, 1)}
                        aria-label={`Add ${t.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FF7A2F]/25 text-[#FF8C48] hover:bg-[#FF7A2F]/40 cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Make It a Meal */}
            <div className="space-y-2.5 border-t border-[var(--divider)] pt-4">
              <p className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--text-primary)]">
                <Sparkles className="h-4 w-4 text-[#FF7A2F]" />
                Make It a Meal
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {SUB_MEALS.map((meal) => {
                  const active = mealId === meal.id;
                  return (
                    <button
                      key={meal.id}
                      type="button"
                      onClick={() => setMealId(meal.id)}
                      className={cn(
                        "flex items-center justify-between gap-2 rounded-2xl border p-3.5 text-left transition cursor-pointer",
                        active
                          ? "border-[#FF7A2F] bg-[#FF7A2F]/16"
                          : "border-[var(--divider)] bg-white/[0.03]"
                      )}
                    >
                      <div>
                        <p className="text-xs font-bold text-[var(--text-primary)]">
                          {meal.name}
                        </p>
                        <p className="text-[11px] text-[var(--text-secondary)]">
                          {meal.subtitle}
                        </p>
                      </div>
                      <span className="text-xs font-bold text-[#FF8C48] tabular-nums">
                        {meal.price === 0 ? "Rs. 0" : `+${formatPKR(meal.price)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Special Instructions */}
            <div className="space-y-2 border-t border-[var(--divider)] pt-4">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="sub-instructions"
                  className="text-sm font-bold text-[var(--text-primary)]"
                >
                  Special Instructions
                </label>
                <span className="text-[11px] text-[var(--text-muted)] tabular-nums">
                  {instructions.length}/500
                </span>
              </div>
              <textarea
                id="sub-instructions"
                maxLength={500}
                rows={2}
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                placeholder="e.g. extra toasted bun, sauce on the side, cut into halves"
                className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
              />
            </div>
          </LiquidGlassCard>
        </div>
      </div>
    </div>
  );
}
