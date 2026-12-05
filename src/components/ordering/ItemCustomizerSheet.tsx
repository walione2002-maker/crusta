"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Share2, Check, Sparkles } from "lucide-react";
import { type MenuItem } from "@/data/menu";
import {
  calculateItemUnitPrice,
  formatPKR,
  type SelectedAddon,
} from "@/lib/pricing";
import { cn } from "@/lib/utils";
import { useCartStore, type CartLineItem } from "@/store/useCartStore";
import { useUIStore } from "@/store/useUIStore";
import { LiquidSheet } from "@/components/glass/LiquidSheet";
import { LiquidButton } from "@/components/glass/LiquidButton";
import { AnimatedNumber } from "@/components/glass/AnimatedNumber";

interface CustomizerFormProps {
  item: MenuItem;
  editingLine?: CartLineItem;
  editingCartLineId: string | null;
  onClose: () => void;
}

function buildInitialState(item: MenuItem, editingLine?: CartLineItem) {
  const steppers: Record<string, number> = {};
  const multi: Record<string, boolean> = {};
  const radio: Record<string, string> = {};

  for (const group of item.customizationGroups) {
    if (group.type === "radio") {
      radio[group.id] = group.defaultOptionId ?? group.options[0]?.id ?? "none";
    }
  }

  if (editingLine) {
    for (const addon of editingLine.addons) {
      const key = `${addon.groupId}::${addon.optionId}`;
      const grp = item.customizationGroups.find((g) => g.id === addon.groupId);
      if (!grp) continue;
      if (grp.type === "stepper") steppers[key] = addon.quantity;
      if (grp.type === "multi") multi[key] = true;
      if (grp.type === "radio") radio[grp.id] = addon.optionId;
    }
  }

  return {
    steppers,
    multi,
    radio,
    instructions: editingLine?.specialInstructions ?? "",
    quantity: editingLine?.quantity ?? 1,
  };
}

function ItemCustomizerContent({
  item,
  editingLine,
  editingCartLineId,
  onClose,
}: CustomizerFormProps) {
  const showIslandToast = useUIStore((s) => s.showIslandToast);
  const addItem = useCartStore((s) => s.addItem);
  const updateLineItem = useCartStore((s) => s.updateLineItem);

  const initial = useMemo(
    () => buildInitialState(item, editingLine),
    [item, editingLine]
  );

  const [stepperCounts, setStepperCounts] = useState<Record<string, number>>(
    initial.steppers
  );
  const [multiChecked, setMultiChecked] = useState<Record<string, boolean>>(
    initial.multi
  );
  const [radioChoice, setRadioChoice] = useState<Record<string, string>>(
    initial.radio
  );
  const [specialInstructions, setSpecialInstructions] = useState(
    initial.instructions
  );
  const [quantity, setQuantity] = useState(initial.quantity);
  const [copiedShare, setCopiedShare] = useState(false);

  const selectedAddons: SelectedAddon[] = useMemo(() => {
    const list: SelectedAddon[] = [];
    for (const group of item.customizationGroups) {
      if (group.type === "stepper") {
        for (const opt of group.options) {
          const qty = stepperCounts[`${group.id}::${opt.id}`] ?? 0;
          if (qty > 0) {
            list.push({
              groupId: group.id,
              groupTitle: group.title,
              optionId: opt.id,
              name: opt.name,
              price: opt.price,
              quantity: qty,
            });
          }
        }
      } else if (group.type === "multi") {
        for (const opt of group.options) {
          if (multiChecked[`${group.id}::${opt.id}`]) {
            list.push({
              groupId: group.id,
              groupTitle: group.title,
              optionId: opt.id,
              name: opt.name,
              price: opt.price,
              quantity: 1,
            });
          }
        }
      } else if (group.type === "radio") {
        const chosenId = radioChoice[group.id];
        const opt = group.options.find((o) => o.id === chosenId);
        if (opt && opt.price > 0) {
          list.push({
            groupId: group.id,
            groupTitle: group.title,
            optionId: opt.id,
            name: opt.name,
            price: opt.price,
            quantity: 1,
          });
        }
      }
    }
    return list;
  }, [item, stepperCounts, multiChecked, radioChoice]);

  const unitPrice = calculateItemUnitPrice(item.price, selectedAddons);
  const totalPrice = unitPrice * quantity;

  const handleSave = () => {
    const payload = {
      menuItemId: item.id,
      name: item.name,
      image: item.image,
      basePrice: item.price,
      quantity,
      addons: selectedAddons,
      specialInstructions: specialInstructions.trim() || undefined,
    };

    if (editingCartLineId) {
      updateLineItem(editingCartLineId, payload);
      showIslandToast({
        title: `Updated ${item.name}`,
        subtitle:
          selectedAddons.length > 0
            ? `${selectedAddons.length} customization${selectedAddons.length > 1 ? "s" : ""}`
            : `Qty ${quantity}`,
        image: item.image,
        totalAmount: totalPrice,
      });
    } else {
      addItem(payload);
      showIslandToast({
        title: `Added ${item.name}`,
        subtitle:
          selectedAddons.length > 0
            ? `Customised · Qty ${quantity}`
            : `Qty ${quantity}`,
        image: item.image,
        totalAmount: totalPrice,
      });
    }
    onClose();
  };

  const handleShare = async () => {
    const url = `${window.location.origin}/menu?item=${item.id}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${item.name} — Crusta`,
          text: item.detailedDescription,
          url,
        });
        return;
      } catch {
        // fallback to clipboard
      }
    }
    await navigator.clipboard?.writeText(url);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="space-y-6">
        {/* Hero Card inside Sheet */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative h-44 w-full shrink-0 overflow-hidden rounded-[20px] sm:h-36 sm:w-48">
            <Image
              src={item.image}
              alt={item.name}
              fill
              sizes="220px"
              className="object-cover"
            />
          </div>

          <div className="flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-display text-xl font-extrabold text-[var(--text-primary)] tabular-nums">
                {formatPKR(item.price)}
              </span>
              {item.originalPrice && (
                <span className="text-sm text-[var(--text-muted)] line-through tabular-nums">
                  {formatPKR(item.originalPrice)}
                </span>
              )}
              <button
                type="button"
                onClick={handleShare}
                className="liquid-glass-pill ml-auto inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                {copiedShare ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Share2 className="h-3.5 w-3.5" />
                    Share
                  </>
                )}
              </button>
            </div>

            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {item.detailedDescription}
            </p>

            {item.isSubBuilder && (
              <Link
                href="/build-your-own-sub"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FF7A2F]/18 px-3 py-1.5 text-xs font-semibold text-[#FF8C48] hover:bg-[#FF7A2F]/28 transition"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Open Full 5-Step Sub Visual Studio →
              </Link>
            )}
          </div>
        </div>

        {/* Customization Option Groups */}
        <div className="space-y-5">
          {item.customizationGroups.map((group) => (
            <div
              key={group.id}
              className="liquid-glass rounded-2xl p-4 space-y-3"
            >
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <h3 className="font-display text-sm font-bold text-[var(--text-primary)]">
                    {group.stepNumber} · {group.title}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {group.subtitle}
                  </p>
                </div>
                <span className="rounded-full bg-white/6 [data-theme='light']:bg-black/5 px-2.5 py-0.5 text-[10px] font-medium text-[var(--text-muted)]">
                  {group.type === "radio" ? "Choose one" : "Optional"}
                </span>
              </div>

              {group.type === "info" && (
                <div className="rounded-xl bg-white/5 [data-theme='light']:bg-black/4 px-3.5 py-2.5 text-xs font-medium text-[var(--text-primary)]">
                  ✓ {group.options[0]?.name}
                </div>
              )}

              {group.type === "stepper" && (
                <div className="divide-y divide-[var(--divider)]">
                  {group.options.map((opt) => {
                    const key = `${group.id}::${opt.id}`;
                    const count = stepperCounts[key] ?? 0;
                    return (
                      <div
                        key={opt.id}
                        className="flex items-center justify-between gap-3 py-2.5 first:pt-1 last:pb-1"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[var(--text-primary)]">
                            {opt.name}
                            {opt.portion && (
                              <span className="ml-1.5 text-xs text-[var(--text-muted)]">
                                ({opt.portion})
                              </span>
                            )}
                          </p>
                          <p className="text-xs font-semibold text-[#FF8C48] tabular-nums">
                            + {formatPKR(opt.price)}
                          </p>
                        </div>

                        <div className="inline-flex shrink-0 items-center gap-2 rounded-full liquid-glass-pill p-1">
                          <button
                            type="button"
                            onClick={() =>
                              setStepperCounts((prev) => ({
                                ...prev,
                                [key]: Math.max(0, (prev[key] ?? 0) - 1),
                              }))
                            }
                            disabled={count === 0}
                            aria-label={`Remove ${opt.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/6 hover:bg-white/15 disabled:opacity-30 cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[18px] text-center text-xs font-bold tabular-nums">
                            {count}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setStepperCounts((prev) => ({
                                ...prev,
                                [key]: (prev[key] ?? 0) + 1,
                              }))
                            }
                            aria-label={`Add ${opt.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FF7A2F]/25 text-[#FF8C48] hover:bg-[#FF7A2F]/40 cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {group.type === "multi" && (
                <div className="flex flex-wrap gap-2">
                  {group.options.map((opt) => {
                    const key = `${group.id}::${opt.id}`;
                    const checked = Boolean(multiChecked[key]);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setMultiChecked((prev) => ({
                            ...prev,
                            [key]: !prev[key],
                          }))
                        }
                        className={cn(
                          "inline-flex min-h-[40px] items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium transition cursor-pointer",
                          checked
                            ? "bg-[#FF7A2F] text-white shadow-[0_6px_18px_rgba(255,107,26,0.4)]"
                            : "liquid-glass-pill text-[var(--text-primary)] hover:border-white/30"
                        )}
                      >
                        <span>{opt.name}</span>
                        <span
                          className={cn(
                            "tabular-nums text-[11px]",
                            checked ? "text-white/90" : "text-[#FF8C48]"
                          )}
                        >
                          +{formatPKR(opt.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {group.type === "radio" && (
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {group.options.map((opt) => {
                    const active = radioChoice[group.id] === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setRadioChoice((prev) => ({
                            ...prev,
                            [group.id]: opt.id,
                          }))
                        }
                        className={cn(
                          "flex min-h-[46px] items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition cursor-pointer",
                          active
                            ? "border-[#FF7A2F] bg-[#FF7A2F]/16 text-[var(--text-primary)] shadow-[0_0_0_1px_rgba(255,122,47,0.4)]"
                            : "border-[var(--divider)] bg-white/[0.03] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                        )}
                      >
                        <span>{opt.name}</span>
                        <span className="font-semibold text-[#FF8C48] tabular-nums">
                          {opt.price === 0 ? "Included" : `+ ${formatPKR(opt.price)}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ))}

          {/* Special Instructions */}
          <div className="liquid-glass rounded-2xl p-4 space-y-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="special-instructions"
                className="font-display text-sm font-bold text-[var(--text-primary)]"
              >
                Special Instructions
              </label>
              <span className="text-[11px] text-[var(--text-muted)] tabular-nums">
                {specialInstructions.length}/500
              </span>
            </div>
            <textarea
              id="special-instructions"
              maxLength={500}
              rows={2}
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              placeholder="e.g. extra crispy edges, less spicy, no onions"
              className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm placeholder:text-[var(--text-muted)]"
            />
          </div>
        </div>
      </div>

      {/* Inline Action Footer */}
      <div className="sticky bottom-0 -mx-5 -mb-5 mt-6 border-t border-[var(--divider)] bg-black/75 [data-theme='light']:bg-white/90 px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-xl sm:-mx-6 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center justify-between gap-3 sm:justify-start">
            <span className="text-xs font-medium text-[var(--text-secondary)]">
              Quantity
            </span>
            <div className="liquid-glass-pill inline-flex items-center gap-3 rounded-full px-2 py-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/8 hover:bg-white/15 cursor-pointer"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-[20px] text-center text-sm font-bold tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(25, q + 1))}
                aria-label="Increase quantity"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/8 hover:bg-white/15 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <LiquidButton
            type="button"
            variant="primary"
            size="lg"
            onClick={handleSave}
            className="w-full sm:w-auto sm:min-w-[240px]"
          >
            <span>{editingCartLineId ? "Update Item" : "Add to Bag"}</span>
            <span>·</span>
            <AnimatedNumber value={totalPrice} prefix="Rs. " />
          </LiquidButton>
        </div>
      </div>
    </div>
  );
}

export function ItemCustomizerSheet() {
  const customizerItem = useUIStore((s) => s.customizerItem);
  const editingCartLineId = useUIStore((s) => s.editingCartLineId);
  const closeCustomizer = useUIStore((s) => s.closeCustomizer);
  const items = useCartStore((s) => s.items);

  const editingLine = editingCartLineId
    ? items.find((i) => i.cartLineId === editingCartLineId)
    : undefined;

  return (
    <LiquidSheet
      open={Boolean(customizerItem)}
      onClose={closeCustomizer}
      presentation="modal"
      maxWidthClass="max-w-2xl"
      title={customizerItem?.name ?? "Customise Item"}
      subtitle={
        customizerItem
          ? `Base ${formatPKR(customizerItem.price)} · Prices already include 15% tax`
          : undefined
      }
    >
      {customizerItem && (
        <ItemCustomizerContent
          key={`${customizerItem.id}-${editingCartLineId ?? "new"}`}
          item={customizerItem}
          editingLine={editingLine}
          editingCartLineId={editingCartLineId}
          onClose={closeCustomizer}
        />
      )}
    </LiquidSheet>
  );
}
