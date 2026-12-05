"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  calculateItemUnitPrice,
  calculateOrderTotals,
  validateCouponCode,
  type SelectedAddon,
} from "@/lib/pricing";

export interface CartLineItem {
  cartLineId: string;
  menuItemId: string;
  name: string;
  image: string;
  basePrice: number;
  quantity: number;
  addons: SelectedAddon[];
  specialInstructions?: string;
  customSummary?: string;
}

interface CartStoreState {
  items: CartLineItem[];
  couponCode: string | null;
  hasHydrated: boolean;

  setHasHydrated: (hydrated: boolean) => void;
  addItem: (
    item: Omit<CartLineItem, "cartLineId"> & { cartLineId?: string }
  ) => void;
  updateLineItem: (
    cartLineId: string,
    updates: Omit<CartLineItem, "cartLineId">
  ) => void;
  setQuantity: (cartLineId: string, quantity: number) => void;
  duplicateItem: (cartLineId: string) => void;
  removeItem: (cartLineId: string) => void;
  applyCoupon: (code: string) => { valid: boolean; message: string };
  clearCoupon: () => void;
  clearCart: () => void;
}

function buildSignature(
  menuItemId: string,
  addons: SelectedAddon[],
  specialInstructions?: string,
  customSummary?: string
): string {
  const addonKey = [...addons]
    .filter((a) => a.quantity > 0)
    .sort((a, b) => `${a.groupId}:${a.optionId}`.localeCompare(`${b.groupId}:${b.optionId}`))
    .map((a) => `${a.groupId}:${a.optionId}:${a.quantity}`)
    .join("|");
  return `${menuItemId}::${addonKey}::${(specialInstructions ?? "").trim()}::${customSummary ?? ""}`;
}

export const useCartStore = create<CartStoreState>()(
  persist(
    (set, get) => ({
      items: [],
      couponCode: null,
      hasHydrated: false,

      setHasHydrated: (hydrated) => set({ hasHydrated: hydrated }),

      addItem: (incoming) => {
        const sig = buildSignature(
          incoming.menuItemId,
          incoming.addons,
          incoming.specialInstructions,
          incoming.customSummary
        );
        const existing = get().items.find(
          (i) =>
            buildSignature(
              i.menuItemId,
              i.addons,
              i.specialInstructions,
              i.customSummary
            ) === sig
        );

        if (existing) {
          set({
            items: get().items.map((i) =>
              i.cartLineId === existing.cartLineId
                ? { ...i, quantity: i.quantity + incoming.quantity }
                : i
            ),
          });
          return;
        }

        const newLine: CartLineItem = {
          ...incoming,
          cartLineId: `${incoming.menuItemId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        };
        set({ items: [...get().items, newLine] });
      },

      updateLineItem: (cartLineId, updates) => {
        set({
          items: get().items.map((i) =>
            i.cartLineId === cartLineId ? { ...updates, cartLineId } : i
          ),
        });
      },

      setQuantity: (cartLineId, quantity) => {
        if (quantity <= 0) {
          set({
            items: get().items.filter((i) => i.cartLineId !== cartLineId),
          });
          return;
        }
        set({
          items: get().items.map((i) =>
            i.cartLineId === cartLineId ? { ...i, quantity } : i
          ),
        });
      },

      duplicateItem: (cartLineId) => {
        const target = get().items.find((i) => i.cartLineId === cartLineId);
        if (!target) return;
        const copy: CartLineItem = {
          ...target,
          cartLineId: `${target.menuItemId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          quantity: 1,
        };
        set({ items: [...get().items, copy] });
      },

      removeItem: (cartLineId) => {
        set({
          items: get().items.filter((i) => i.cartLineId !== cartLineId),
        });
      },

      applyCoupon: (code) => {
        const subtotal = get().items.reduce(
          (sum, item) =>
            sum + calculateItemUnitPrice(item.basePrice, item.addons) * item.quantity,
          0
        );
        const check = validateCouponCode(code, subtotal);
        if (check.valid && check.coupon) {
          set({ couponCode: check.coupon.code });
        }
        return { valid: check.valid, message: check.message };
      },

      clearCoupon: () => set({ couponCode: null }),

      clearCart: () => set({ items: [], couponCode: null }),
    }),
    {
      name: "crusta-cart-v1",
      partialize: (state) => ({
        items: state.items,
        couponCode: state.couponCode,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);

export function useCartTotals() {
  const items = useCartStore((s) => s.items);
  const couponCode = useCartStore((s) => s.couponCode);
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const totals = calculateOrderTotals(items, couponCode);
  return { itemCount, ...totals };
}
