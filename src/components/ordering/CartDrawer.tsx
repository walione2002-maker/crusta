"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  Copy,
  SlidersHorizontal,
  Tag,
  ArrowRight,
  X,
  Sparkles,
} from "lucide-react";
import { MENU_ITEMS } from "@/data/menu";
import { siteConfig } from "@/config/site";
import { calculateItemUnitPrice, formatPKR } from "@/lib/pricing";
import { useCartStore, useCartTotals } from "@/store/useCartStore";
import { useUIStore } from "@/store/useUIStore";
import { LiquidSheet } from "@/components/glass/LiquidSheet";
import { LiquidButton } from "@/components/glass/LiquidButton";
import { AnimatedNumber } from "@/components/glass/AnimatedNumber";
import { useIsMounted } from "@/lib/useIsMounted";

export function CartDrawer() {
  const open = useUIStore((s) => s.cartOpen);
  const setOpen = useUIStore((s) => s.setCartOpen);
  const openCustomizer = useUIStore((s) => s.openCustomizer);
  const showIslandToast = useUIStore((s) => s.showIslandToast);

  const items = useCartStore((s) => s.items);
  const couponCode = useCartStore((s) => s.couponCode);
  const addItem = useCartStore((s) => s.addItem);
  const setQuantity = useCartStore((s) => s.setQuantity);
  const duplicateItem = useCartStore((s) => s.duplicateItem);
  const removeItem = useCartStore((s) => s.removeItem);
  const applyCoupon = useCartStore((s) => s.applyCoupon);
  const clearCoupon = useCartStore((s) => s.clearCoupon);

  const { subtotal, includedTax, discount, deliveryFee, grandTotal, appliedCoupon } =
    useCartTotals();

  const [couponInput, setCouponInput] = useState("");
  const [couponFeedback, setCouponFeedback] = useState<{
    ok: boolean;
    msg: string;
  } | null>(null);
  const mounted = useIsMounted();

  const upsellItems = useMemo(() => {
    const inCart = new Set(items.map((i) => i.menuItemId));
    const priorityIds = [
      "masala-fries",
      "chicken-tenders",
      "loaded-fries",
      "classic-smash",
      "crusta-zing",
    ];
    return priorityIds
      .filter((id) => !inCart.has(id))
      .map((id) => MENU_ITEMS.find((m) => m.id === id))
      .filter((m): m is NonNullable<typeof m> => Boolean(m))
      .slice(0, 3);
  }, [items]);

  const handleApplyCoupon = (codeToApply?: string) => {
    const target = codeToApply ?? couponInput;
    const res = applyCoupon(target);
    setCouponFeedback({ ok: res.valid, msg: res.message });
    if (res.valid) setCouponInput("");
  };

  return (
    <LiquidSheet
      open={open}
      onClose={() => setOpen(false)}
      presentation="drawer-right"
      title="Your Crusta Bag"
      subtitle="All item prices already include 15% tax"
      footer={
        mounted && items.length > 0 ? (
          <div className="space-y-3">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[var(--text-secondary)]">
                <span>Subtotal (Includes 15% tax)</span>
                <span className="font-semibold text-[var(--text-primary)] tabular-nums">
                  {formatPKR(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-[11px] text-[var(--text-muted)]">
                <span>Included 15% GST (no extra tax added)</span>
                <span className="tabular-nums">Includes {formatPKR(includedTax)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-400 font-medium">
                  <span>Promo Savings ({appliedCoupon?.code})</span>
                  <span className="tabular-nums">− {formatPKR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[var(--text-secondary)]">
                <span>Karachi Delivery Fee</span>
                <span className="font-semibold text-[var(--text-primary)] tabular-nums">
                  {deliveryFee === 0 ? (
                    <span className="text-emerald-400">FREE</span>
                  ) : (
                    formatPKR(deliveryFee)
                  )}
                </span>
              </div>
              <div className="flex items-baseline justify-between border-t border-[var(--divider)] pt-2.5 text-base font-bold text-[var(--text-primary)]">
                <span>Grand Total</span>
                <AnimatedNumber
                  value={grandTotal}
                  prefix="Rs. "
                  className="font-display text-xl font-extrabold"
                />
              </div>
            </div>

            <Link href="/checkout" onClick={() => setOpen(false)} className="block">
              <LiquidButton variant="primary" size="lg" className="w-full">
                <span>Proceed to Checkout</span>
                <ArrowRight className="h-4 w-4" />
              </LiquidButton>
            </Link>
          </div>
        ) : undefined
      }
    >
      {!mounted || items.length === 0 ? (
        <div className="flex h-full min-h-[340px] flex-col items-center justify-center text-center space-y-4">
          <div className="liquid-glass flex h-20 w-20 items-center justify-center rounded-full text-[#FF7A2F]">
            <ShoppingBag className="h-9 w-9" />
          </div>
          <div className="space-y-1.5">
            <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
              Your Crusta bag is empty
            </h3>
            <p className="max-w-xs text-xs leading-relaxed text-[var(--text-secondary)]">
              Start with a lacy-edged beef smash, crispy Crusta Zing, or craft
              your own sub from Rs. 425.
            </p>
          </div>
          <Link href="/menu" onClick={() => setOpen(false)}>
            <LiquidButton variant="primary" size="md">
              Browse the Menu
            </LiquidButton>
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Cart Line Items */}
          <div className="space-y-3">
            {items.map((line) => {
              const unit = calculateItemUnitPrice(line.basePrice, line.addons);
              const lineTotal = unit * line.quantity;
              const sourceMenuItem = MENU_ITEMS.find(
                (m) => m.id === line.menuItemId
              );

              return (
                <div
                  key={line.cartLineId}
                  className="liquid-glass rounded-2xl p-3.5 space-y-3"
                >
                  <div className="flex gap-3">
                    <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl">
                      <Image
                        src={line.image}
                        alt={line.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-display text-sm font-bold text-[var(--text-primary)] truncate">
                          {line.name}
                        </h4>
                        <span className="font-display text-sm font-extrabold text-[var(--text-primary)] tabular-nums shrink-0">
                          {formatPKR(lineTotal)}
                        </span>
                      </div>
                      <p className="text-[11px] text-[var(--text-muted)] tabular-nums">
                        Unit {formatPKR(unit)} × {line.quantity}
                      </p>

                      {line.customSummary && (
                        <p className="mt-1 text-[11px] text-[var(--text-secondary)] leading-snug">
                          {line.customSummary}
                        </p>
                      )}

                      {line.addons.length > 0 && (
                        <div className="mt-1.5 flex flex-wrap gap-1">
                          {line.addons.map((a) => (
                            <span
                              key={`${a.groupId}-${a.optionId}`}
                              className="rounded-full bg-white/7 [data-theme='light']:bg-black/5 px-2 py-0.5 text-[10px] text-[var(--text-secondary)]"
                            >
                              {a.quantity > 1 ? `${a.quantity}× ` : ""}
                              {a.name}
                            </span>
                          ))}
                        </div>
                      )}

                      {line.specialInstructions && (
                        <p className="mt-1.5 text-[11px] italic text-amber-300/90 [data-theme='light']:text-amber-700">
                          &ldquo;{line.specialInstructions}&rdquo;
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Line Controls */}
                  <div className="flex items-center justify-between gap-2 border-t border-[var(--divider)] pt-2.5">
                    <div className="flex items-center gap-1.5">
                      {sourceMenuItem && !line.customSummary && (
                        <button
                          type="button"
                          onClick={() => {
                            setOpen(false);
                            openCustomizer(sourceMenuItem, line.cartLineId);
                          }}
                          className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)] hover:bg-white/8 hover:text-[var(--text-primary)] cursor-pointer"
                        >
                          <SlidersHorizontal className="h-3 w-3 text-[#FF7A2F]" />
                          Edit
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => duplicateItem(line.cartLineId)}
                        className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)] hover:bg-white/8 hover:text-[var(--text-primary)] cursor-pointer"
                      >
                        <Copy className="h-3 w-3" />
                        Duplicate
                      </button>
                      <button
                        type="button"
                        onClick={() => removeItem(line.cartLineId)}
                        aria-label={`Remove ${line.name}`}
                        className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-medium text-red-400 hover:bg-red-500/15 cursor-pointer"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>

                    <div className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-1.5 py-0.5">
                      <button
                        type="button"
                        onClick={() => setQuantity(line.cartLineId, line.quantity - 1)}
                        aria-label="Decrease item quantity"
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full hover:bg-white/10 cursor-pointer"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="min-w-[18px] text-center text-xs font-bold tabular-nums">
                        {line.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity(line.cartLineId, line.quantity + 1)}
                        aria-label="Increase item quantity"
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full hover:bg-white/10 cursor-pointer"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Complete Your Crust Upsells */}
          {upsellItems.length > 0 && (
            <div className="space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                <Sparkles className="h-3.5 w-3.5 text-[#FF7A2F]" />
                <span>Complete Your Crust</span>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {upsellItems.map((up) => (
                  <div
                    key={up.id}
                    className="liquid-glass flex items-center justify-between gap-3 rounded-2xl p-2.5"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="relative h-11 w-14 shrink-0 overflow-hidden rounded-xl">
                        <Image
                          src={up.image}
                          alt={up.name}
                          fill
                          sizes="60px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-[var(--text-primary)]">
                          {up.name}
                        </p>
                        <p className="text-[11px] font-semibold text-[#FF8C48] tabular-nums">
                          {formatPKR(up.price)}
                        </p>
                      </div>
                    </div>

                    <LiquidButton
                      type="button"
                      variant="glass"
                      size="sm"
                      onClick={() => {
                        addItem({
                          menuItemId: up.id,
                          name: up.name,
                          image: up.image,
                          basePrice: up.price,
                          quantity: 1,
                          addons: [],
                        });
                        showIslandToast({
                          title: `Added ${up.name}`,
                          subtitle: "Added to bag",
                          image: up.image,
                          totalAmount: up.price,
                        });
                      }}
                    >
                      <Plus className="h-3.5 w-3.5" /> Add
                    </LiquidButton>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Coupon Code Box */}
          <div className="liquid-glass rounded-2xl p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
                <Tag className="h-3.5 w-3.5 text-[#FF7A2F]" />
                Promo Code
              </span>
              {couponCode && (
                <button
                  type="button"
                  onClick={() => {
                    clearCoupon();
                    setCouponFeedback(null);
                  }}
                  className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-300 cursor-pointer"
                >
                  {couponCode} <X className="h-3 w-3" />
                </button>
              )}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="Enter code (e.g. CRUSTA10)"
                className="glass-input flex-1 rounded-xl px-3 py-2 text-xs uppercase placeholder:normal-case placeholder:text-[var(--text-muted)]"
              />
              <LiquidButton
                type="button"
                variant="glass"
                size="sm"
                onClick={() => handleApplyCoupon()}
              >
                Apply
              </LiquidButton>
            </div>

            {/* Subtle quick-try chips */}
            <div className="flex flex-wrap gap-1.5">
              {Object.values(siteConfig.coupons).map((c) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => handleApplyCoupon(c.code)}
                  className="rounded-full bg-white/6 [data-theme='light']:bg-black/5 px-2.5 py-0.5 text-[10px] font-medium text-[var(--text-secondary)] hover:text-[#FF8C48] cursor-pointer"
                >
                  {c.code} · {c.label}
                </button>
              ))}
            </div>

            {couponFeedback && (
              <p
                className={`text-[11px] font-medium ${
                  couponFeedback.ok
                    ? "text-emerald-400"
                    : "text-amber-300 [data-theme='light']:text-amber-700"
                }`}
              >
                {couponFeedback.msg}
              </p>
            )}
          </div>
        </div>
      )}
    </LiquidSheet>
  );
}
