import { siteConfig, type CouponDefinition } from "@/config/site";

export interface SelectedAddon {
  groupId: string;
  groupTitle: string;
  optionId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface CartItemLike {
  basePrice: number;
  quantity: number;
  addons: SelectedAddon[];
}

export interface OrderPricingBreakdown {
  subtotal: number;
  includedTax: number;
  discount: number;
  deliveryFee: number;
  grandTotal: number;
  appliedCoupon: CouponDefinition | null;
}

export function formatPKR(amount: number): string {
  const safe = Math.max(0, Math.round(amount));
  return `${siteConfig.pricing.currency} ${safe.toLocaleString("en-PK")}`;
}

export function calculateAddonUnitTotal(addons: SelectedAddon[]): number {
  return addons.reduce((sum, addon) => sum + addon.price * addon.quantity, 0);
}

export function calculateItemUnitPrice(
  basePrice: number,
  addons: SelectedAddon[]
): number {
  return basePrice + calculateAddonUnitTotal(addons);
}

export function calculateDiscountPercent(
  price: number,
  originalPrice?: number
): number | null {
  if (!originalPrice || originalPrice <= price) return null;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

export function validateCouponCode(
  rawCode: string,
  subtotal: number
): { valid: boolean; coupon: CouponDefinition | null; message: string } {
  const normalized = rawCode.trim().toUpperCase();
  if (!normalized) {
    return { valid: false, coupon: null, message: "Enter a promo code." };
  }

  const found = (
    siteConfig.coupons as Record<string, CouponDefinition | undefined>
  )[normalized];

  if (!found) {
    return {
      valid: false,
      coupon: null,
      message: "Code not recognized. Try CRUSTA10, FREEDEL, or SMASH100.",
    };
  }

  if (subtotal < found.minSubtotal) {
    return {
      valid: false,
      coupon: null,
      message: `${found.code} requires an order subtotal of at least ${formatPKR(found.minSubtotal)}.`,
    };
  }

  return {
    valid: true,
    coupon: found,
    message: `${found.code} applied — ${found.description}.`,
  };
}

export function calculateOrderTotals(
  items: CartItemLike[],
  couponCode: string | null
): OrderPricingBreakdown {
  const subtotal = items.reduce((sum, item) => {
    const unit = calculateItemUnitPrice(item.basePrice, item.addons);
    return sum + unit * item.quantity;
  }, 0);

  // Informational tax extraction ONLY: prices already include 15% tax. Never added on top.
  const rate = siteConfig.pricing.includedTaxRate;
  const includedTax =
    subtotal > 0 ? Math.round(subtotal - subtotal / (1 + rate)) : 0;

  const baseDeliveryFee = subtotal > 0 ? siteConfig.pricing.deliveryFee : 0;

  let appliedCoupon: CouponDefinition | null = null;
  let discount = 0;
  let deliveryFee = baseDeliveryFee;

  if (couponCode && subtotal > 0) {
    const check = validateCouponCode(couponCode, subtotal);
    if (check.valid && check.coupon) {
      appliedCoupon = check.coupon;
      if (check.coupon.type === "percent") {
        discount = Math.round((subtotal * check.coupon.value) / 100);
      } else if (check.coupon.type === "flat") {
        discount = Math.min(subtotal, check.coupon.value);
      } else if (check.coupon.type === "free_delivery") {
        deliveryFee = 0;
      }
    }
  }

  const grandTotal =
    subtotal > 0 ? Math.max(0, subtotal - discount) + deliveryFee : 0;

  return {
    subtotal,
    includedTax,
    discount,
    deliveryFee,
    grandTotal,
    appliedCoupon,
  };
}
