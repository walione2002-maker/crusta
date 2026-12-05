"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { z } from "zod";
import {
  MapPin,
  CreditCard,
  Banknote,
  Gift,
  Tag,
  ShieldCheck,
  ArrowRight,
  ShoppingBag,
  Lock,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  calculateItemUnitPrice,
  calculateOrderTotals,
  formatPKR,
} from "@/lib/pricing";
import { cn, isValidPakPhone } from "@/lib/utils";
import { useCartStore, useCartTotals } from "@/store/useCartStore";
import { useLocationStore } from "@/store/useLocationStore";
import { useOrderStore, type CrustaOrder } from "@/store/useOrderStore";
import { useUIStore } from "@/store/useUIStore";
import { LiquidGlassCard } from "@/components/glass/LiquidGlassCard";
import { LiquidButton } from "@/components/glass/LiquidButton";
import { AnimatedNumber } from "@/components/glass/AnimatedNumber";
import { OrderSuccessOverlay } from "@/components/feedback/OrderSuccessOverlay";
import { useIsMounted } from "@/lib/useIsMounted";

const checkoutSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name."),
  phone: z
    .string()
    .refine(isValidPakPhone, "Enter a valid Pakistani mobile (e.g. 03001234567 or +923001234567)."),
  area: z.string().trim().min(2, "Please select your Karachi delivery area."),
  address: z.string().trim().min(6, "Please enter your complete street/house address."),
});

export default function CheckoutPage() {
  const mounted = useIsMounted();
  const [completedOrder, setCompletedOrder] = useState<CrustaOrder | null>(null);

  const items = useCartStore((s) => s.items);
  const couponCode = useCartStore((s) => s.couponCode);
  const applyCoupon = useCartStore((s) => s.applyCoupon);
  const clearCoupon = useCartStore((s) => s.clearCoupon);
  const clearCart = useCartStore((s) => s.clearCart);
  const totals = useCartTotals();

  const area = useLocationStore((s) => s.area);
  const savedAddresses = useOrderStore((s) => s.savedAddresses);
  const user = useOrderStore((s) => s.user);
  const placeOrder = useOrderStore((s) => s.placeOrder);
  const setLocationOpen = useUIStore((s) => s.setLocationOpen);

  const [title, setTitle] = useState("Mr");
  const [fullNameInput, setFullNameInput] = useState<string | null>(null);
  const [phoneInput, setPhoneInput] = useState<string | null>(null);
  const [altPhone, setAltPhone] = useState("");
  const [emailInput, setEmailInput] = useState<string | null>(null);

  const fullName = fullNameInput ?? user?.name ?? "";
  const phone = phoneInput ?? user?.phone ?? "";
  const email = emailInput ?? user?.email ?? "";

  const [streetAddress, setStreetAddress] = useState("");
  const [landmark, setLandmark] = useState("");
  const [instructions, setInstructions] = useState("");

  const [paymentMethod, setPaymentMethod] = useState<"cod" | "card">("cod");
  const [changeRequest, setChangeRequest] = useState("");
  const [cardHolder, setCardHolder] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");

  const [isGift, setIsGift] = useState(false);
  const [giftName, setGiftName] = useState("");
  const [giftPhone, setGiftPhone] = useState("");
  const [giftMessage, setGiftMessage] = useState("");

  const [couponInput, setCouponInput] = useState("");
  const [couponFeedback, setCouponFeedback] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!mounted) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="liquid-glass h-72 rounded-[28px] animate-pulse" />
      </div>
    );
  }

  if (completedOrder) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <OrderSuccessOverlay order={completedOrder} />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <LiquidGlassCard elevated className="p-10 text-center space-y-5">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FF7A2F]/18 text-[#FF8C48]">
            <ShoppingBag className="h-8 w-8" />
          </div>
          <h1 className="font-display text-2xl font-extrabold text-[var(--text-primary)]">
            Your bag is empty
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Add smash burgers, crispy chicken, wraps, or custom subs before checking out.
          </p>
          <Link href="/menu" className="inline-block">
            <LiquidButton variant="primary" size="lg">
              Explore Menu <ArrowRight className="h-4 w-4" />
            </LiquidButton>
          </Link>
        </LiquidGlassCard>
      </div>
    );
  }

  const chosenArea = area ?? "";

  const formatCardNumber = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
  };

  const formatExpiry = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 4);
    if (digits.length <= 2) return digits;
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = checkoutSchema.safeParse({
      fullName,
      phone,
      area: chosenArea,
      address: streetAddress,
    });

    const nextErrors: Record<string, string> = {};
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
    }

    if (paymentMethod === "card") {
      const cardDigits = cardNumber.replace(/\D/g, "");
      if (cardHolder.trim().length < 2) {
        nextErrors.cardHolder = "Enter cardholder name.";
      }
      if (cardDigits.length < 13) {
        nextErrors.cardNumber = "Enter a valid 16-digit card number.";
      }
      if (!/^\d{2}\/\d{2}$/.test(cardExpiry)) {
        nextErrors.cardExpiry = "Enter expiry as MM/YY.";
      }
      if (!/^\d{3,4}$/.test(cardCvc)) {
        nextErrors.cardCvc = "Enter 3 or 4 digit CVC.";
      }
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const snapshotPricing = calculateOrderTotals(items, couponCode);
    const snapshotItems = [...items];

    const order = placeOrder({
      customer: {
        title,
        fullName: fullName.trim(),
        phone: phone.trim(),
        alternatePhone: altPhone.trim() || undefined,
        email: email.trim() || undefined,
      },
      delivery: {
        city: siteConfig.contact.city,
        area: chosenArea,
        address: streetAddress.trim(),
        landmark: landmark.trim() || undefined,
        instructions: instructions.trim() || undefined,
      },
      payment: {
        method: paymentMethod,
        changeRequest:
          paymentMethod === "cod" && changeRequest.trim()
            ? changeRequest.trim()
            : undefined,
        cardLast4:
          paymentMethod === "card"
            ? cardNumber.replace(/\D/g, "").slice(-4)
            : undefined,
      },
      gift: isGift
        ? {
            enabled: true,
            recipientName: giftName.trim() || undefined,
            recipientPhone: giftPhone.trim() || undefined,
            message: giftMessage.trim() || undefined,
          }
        : undefined,
      items: snapshotItems,
      pricing: snapshotPricing,
    });

    clearCart();
    setCompletedOrder(order);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF7A2F]">
          Karachi Direct Checkout
        </p>
        <h1 className="mt-1 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)]">
          Checkout
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Delivery Order · {siteConfig.pricing.taxTransparencyCopy}
        </p>
      </div>

      <form
        onSubmit={handlePlaceOrder}
        className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start"
      >
        {/* LEFT CHECKOUT FORMS */}
        <div className="lg:col-span-7 space-y-6">
          {/* 1. Customer Details */}
          <LiquidGlassCard className="p-5 sm:p-6 space-y-4">
            <div>
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                1 · Your Details
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                Who should we deliver to?
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
              <div className="sm:col-span-3">
                <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                  Title
                </label>
                <select
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="glass-input w-full rounded-xl px-3 py-2.5 text-sm"
                >
                  <option value="Mr">Mr</option>
                  <option value="Miss">Miss</option>
                  <option value="Mrs">Mrs</option>
                </select>
              </div>
              <div className="sm:col-span-9">
                <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullNameInput(e.target.value)}
                  placeholder="Hamza Tariq"
                  className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-red-400">{errors.fullName}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  placeholder="03001234567"
                  className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-red-400">{errors.phone}</p>
                )}
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                  Alternate Mobile (optional)
                </label>
                <input
                  type="tel"
                  value={altPhone}
                  onChange={(e) => setAltPhone(e.target.value)}
                  placeholder="03XX XXXXXXX"
                  className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                Email Address (for digital receipt)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="you@example.com"
                className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
              />
            </div>
          </LiquidGlassCard>

          {/* 2. Delivery Details */}
          <LiquidGlassCard className="p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                  2 · Delivery Details
                </h2>
                <p className="text-xs text-[var(--text-secondary)]">
                  Where in Karachi should we bring the crust?
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLocationOpen(true)}
                className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#FF8C48] cursor-pointer"
              >
                <MapPin className="h-3.5 w-3.5" />
                {chosenArea ? `Karachi — ${chosenArea}` : "Choose Karachi Area"}
              </button>
            </div>

            {errors.area && (
              <p className="rounded-xl border border-red-400/35 bg-red-500/12 px-3 py-2 text-xs text-red-300">
                {errors.area}{" "}
                <button
                  type="button"
                  onClick={() => setLocationOpen(true)}
                  className="underline font-semibold cursor-pointer"
                >
                  Select area now
                </button>
              </p>
            )}

            {savedAddresses.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-medium text-[var(--text-muted)]">
                  Saved:
                </span>
                {savedAddresses.map((addr) => (
                  <button
                    key={addr.id}
                    type="button"
                    onClick={() => {
                      useLocationStore.getState().setArea(addr.area);
                      setStreetAddress(addr.address);
                      if (addr.landmark) setLandmark(addr.landmark);
                    }}
                    className="liquid-glass-pill rounded-full px-3 py-1 text-[11px] font-medium text-[var(--text-primary)] hover:border-[#FF7A2F]/50 cursor-pointer"
                  >
                    {addr.label}: {addr.area}
                  </button>
                ))}
              </div>
            )}

            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                Delivery Address *
              </label>
              <input
                type="text"
                value={streetAddress}
                onChange={(e) => setStreetAddress(e.target.value)}
                placeholder="House / Flat No, Street, Block / Phase"
                className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
              />
              {errors.address && (
                <p className="mt-1 text-xs text-red-400">{errors.address}</p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                  Nearest Landmark
                </label>
                <input
                  type="text"
                  value={landmark}
                  onChange={(e) => setLandmark(e.target.value)}
                  placeholder="e.g. Opposite Park / Mosque"
                  className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                  Rider Instructions
                </label>
                <input
                  type="text"
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="e.g. Call on arrival, gate code"
                  className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>
          </LiquidGlassCard>

          {/* 3. Payment Method */}
          <LiquidGlassCard className="p-5 sm:p-6 space-y-4">
            <div>
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                3 · Payment Method
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                How would you like to pay?
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setPaymentMethod("cod")}
                className={cn(
                  "flex items-center gap-3 rounded-2xl border p-4 text-left transition cursor-pointer",
                  paymentMethod === "cod"
                    ? "border-[#FF7A2F] bg-[#FF7A2F]/16 shadow-[0_0_0_1px_rgba(255,122,47,0.45)]"
                    : "border-[var(--divider)] bg-white/[0.03]"
                )}
              >
                <Banknote className="h-5 w-5 text-[#FF8C48]" />
                <div>
                  <p className="text-sm font-bold text-[var(--text-primary)]">
                    Cash on Delivery
                  </p>
                  <p className="text-[11px] text-[var(--text-secondary)]">
                    Pay our rider at your doorstep
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("card")}
                className={cn(
                  "flex items-center gap-3 rounded-2xl border p-4 text-left transition cursor-pointer",
                  paymentMethod === "card"
                    ? "border-[#FF7A2F] bg-[#FF7A2F]/16 shadow-[0_0_0_1px_rgba(255,122,47,0.45)]"
                    : "border-[var(--divider)] bg-white/[0.03]"
                )}
              >
                <CreditCard className="h-5 w-5 text-[#FF8C48]" />
                <div>
                  <p className="text-sm font-bold text-[var(--text-primary)]">
                    Credit / Debit Card
                  </p>
                  <p className="text-[11px] text-[var(--text-secondary)]">
                    Visa, Mastercard &amp; PayPak
                  </p>
                </div>
              </button>
            </div>

            {paymentMethod === "cod" ? (
              <div className="space-y-2 pt-1">
                <label className="block text-xs font-medium text-[var(--text-secondary)]">
                  Change Request (optional — e.g. if paying with a larger note)
                </label>
                <div className="flex flex-wrap gap-2">
                  {["Exact", "1000", "2000", "5000"].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setChangeRequest(val === "Exact" ? "" : val)}
                      className={cn(
                        "rounded-full px-3 py-1.5 text-xs font-medium transition cursor-pointer",
                        (val === "Exact" && !changeRequest) || changeRequest === val
                          ? "bg-[#FF7A2F] text-white"
                          : "liquid-glass-pill text-[var(--text-primary)]"
                      )}
                    >
                      {val === "Exact" ? "Exact Cash" : `Change for Rs. ${val}`}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-3 rounded-2xl border border-[var(--divider)] bg-white/[0.03] p-4">
                {/* Interactive Glass Card Preview */}
                <div className="rounded-2xl bg-gradient-to-br from-[#271F1D] via-[#17161B] to-[#0D0D11] border border-white/15 p-4 text-white space-y-4">
                  <div className="flex items-center justify-between text-xs text-zinc-400">
                    <span className="font-semibold tracking-wider uppercase text-[#FF8C48]">
                      Crusta Secure Pay
                    </span>
                    <Lock className="h-3.5 w-3.5" />
                  </div>
                  <p className="font-mono text-base sm:text-lg tracking-[0.18em]">
                    {cardNumber || "•••• •••• •••• ••••"}
                  </p>
                  <div className="flex justify-between text-xs text-zinc-300">
                    <span>{cardHolder || "CARDHOLDER NAME"}</span>
                    <span className="font-mono">{cardExpiry || "MM/YY"}</span>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                    Name on Card *
                  </label>
                  <input
                    type="text"
                    value={cardHolder}
                    onChange={(e) => setCardHolder(e.target.value)}
                    placeholder="Hamza Tariq"
                    className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                  />
                  {errors.cardHolder && (
                    <p className="mt-1 text-xs text-red-400">{errors.cardHolder}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                  <div className="sm:col-span-6">
                    <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                      Card Number *
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={cardNumber}
                      onChange={(e) =>
                        setCardNumber(formatCardNumber(e.target.value))
                      }
                      placeholder="4242 4242 4242 4242"
                      className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm font-mono"
                    />
                    {errors.cardNumber && (
                      <p className="mt-1 text-xs text-red-400">
                        {errors.cardNumber}
                      </p>
                    )}
                  </div>
                  <div className="sm:col-span-3">
                    <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                      Expiry *
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={cardExpiry}
                      onChange={(e) =>
                        setCardExpiry(formatExpiry(e.target.value))
                      }
                      placeholder="12/28"
                      className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm font-mono"
                    />
                    {errors.cardExpiry && (
                      <p className="mt-1 text-xs text-red-400">
                        {errors.cardExpiry}
                      </p>
                    )}
                  </div>
                  <div className="sm:col-span-3">
                    <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                      CVC *
                    </label>
                    <input
                      type="password"
                      inputMode="numeric"
                      maxLength={4}
                      value={cardCvc}
                      onChange={(e) =>
                        setCardCvc(e.target.value.replace(/\D/g, ""))
                      }
                      placeholder="123"
                      className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm font-mono"
                    />
                    {errors.cardCvc && (
                      <p className="mt-1 text-xs text-red-400">{errors.cardCvc}</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Send as a Gift */}
            <div className="border-t border-[var(--divider)] pt-4 space-y-3">
              <label className="inline-flex items-center gap-2.5 text-xs font-semibold text-[var(--text-primary)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={isGift}
                  onChange={(e) => setIsGift(e.target.checked)}
                  className="h-4 w-4 accent-[#FF7A2F]"
                />
                <Gift className="h-4 w-4 text-[#FF7A2F]" />
                Send this order as a Gift
              </label>

              {isGift && (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 pt-1">
                  <input
                    type="text"
                    value={giftName}
                    onChange={(e) => setGiftName(e.target.value)}
                    placeholder="Recipient Name"
                    className="glass-input rounded-xl px-3.5 py-2 text-xs"
                  />
                  <input
                    type="tel"
                    value={giftPhone}
                    onChange={(e) => setGiftPhone(e.target.value)}
                    placeholder="Recipient Phone"
                    className="glass-input rounded-xl px-3.5 py-2 text-xs"
                  />
                  <input
                    type="text"
                    value={giftMessage}
                    onChange={(e) => setGiftMessage(e.target.value)}
                    placeholder="Short gift note..."
                    className="glass-input sm:col-span-2 rounded-xl px-3.5 py-2 text-xs"
                  />
                </div>
              )}
            </div>
          </LiquidGlassCard>
        </div>

        {/* RIGHT SUMMARY STICKY PANEL */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <LiquidGlassCard elevated className="p-5 sm:p-6 space-y-5">
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              Order Summary
            </h2>

            <div className="max-h-72 space-y-3 overflow-y-auto pr-1">
              {items.map((item) => {
                const unit = calculateItemUnitPrice(item.basePrice, item.addons);
                return (
                  <div
                    key={item.cartLineId}
                    className="flex items-start justify-between gap-3 border-b border-[var(--divider)] pb-3 last:border-b-0"
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <div className="relative h-12 w-14 shrink-0 overflow-hidden rounded-xl">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="60px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[var(--text-primary)] truncate">
                          {item.quantity}× {item.name}
                        </p>
                        {item.customSummary && (
                          <p className="text-[11px] text-[var(--text-secondary)]">
                            {item.customSummary}
                          </p>
                        )}
                        {item.addons.length > 0 && (
                          <p className="text-[11px] text-[var(--text-muted)]">
                            {item.addons
                              .map((a) =>
                                a.quantity > 1 ? `${a.quantity}× ${a.name}` : a.name
                              )
                              .join(", ")}
                          </p>
                        )}
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[var(--text-primary)] tabular-nums shrink-0">
                      {formatPKR(unit * item.quantity)}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Coupon */}
            <div className="space-y-2 border-t border-[var(--divider)] pt-4">
              <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-primary)]">
                <span className="inline-flex items-center gap-1.5">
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
                    className="text-emerald-400 underline cursor-pointer"
                  >
                    Remove {couponCode}
                  </button>
                )}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="CRUSTA10, FREEDEL, or SMASH100"
                  className="glass-input flex-1 rounded-xl px-3 py-2 text-xs uppercase placeholder:normal-case"
                />
                <LiquidButton
                  type="button"
                  variant="glass"
                  size="sm"
                  onClick={() => {
                    const res = applyCoupon(couponInput);
                    setCouponFeedback(res.message);
                    if (res.valid) setCouponInput("");
                  }}
                >
                  Apply
                </LiquidButton>
              </div>
              {couponFeedback && (
                <p className="text-[11px] text-emerald-400">{couponFeedback}</p>
              )}
            </div>

            {/* Totals Breakdown */}
            <div className="space-y-2 border-t border-[var(--divider)] pt-4 text-xs">
              <div className="flex justify-between text-[var(--text-secondary)]">
                <span>Subtotal (Includes 15% tax)</span>
                <span className="font-semibold text-[var(--text-primary)] tabular-nums">
                  {formatPKR(totals.subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-[11px] text-[var(--text-muted)]">
                <span>Included 15% GST (no tax added at checkout)</span>
                <span className="tabular-nums">
                  Includes {formatPKR(totals.includedTax)}
                </span>
              </div>
              {totals.discount > 0 && (
                <div className="flex justify-between text-emerald-400 font-semibold">
                  <span>Promo Savings</span>
                  <span className="tabular-nums">− {formatPKR(totals.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[var(--text-secondary)]">
                <span>Karachi Delivery Fee</span>
                <span className="font-semibold text-[var(--text-primary)] tabular-nums">
                  {totals.deliveryFee === 0
                    ? "FREE"
                    : formatPKR(totals.deliveryFee)}
                </span>
              </div>
              <div className="flex items-baseline justify-between border-t border-[var(--divider)] pt-3 text-base font-bold text-[var(--text-primary)]">
                <span>Grand Total</span>
                <AnimatedNumber
                  value={totals.grandTotal}
                  prefix="Rs. "
                  className="font-display text-2xl font-extrabold text-[#FF8C48]"
                />
              </div>
            </div>

            <LiquidButton
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
            >
              <span>Place Order · {formatPKR(totals.grandTotal)}</span>
              <ArrowRight className="h-4 w-4" />
            </LiquidButton>

            <p className="flex items-center justify-center gap-1.5 text-[11px] text-[var(--text-muted)]">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              Made fresh &amp; delivered hot in {siteConfig.pricing.deliveryEta}
            </p>
          </LiquidGlassCard>
        </div>
      </form>
    </div>
  );
}
