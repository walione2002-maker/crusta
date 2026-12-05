"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "motion/react";
import {
  CheckCircle2,
  Clock,
  Flame,
  MapPin,
  PackageCheck,
  Search,
  Sparkles,
  Truck,
  Play,
  RotateCcw,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { calculateItemUnitPrice, formatPKR } from "@/lib/pricing";
import { APPLE_SPRING_SNAPPY } from "@/lib/motion";
import { cn, normalizePakPhone } from "@/lib/utils";
import {
  ORDER_STAGES,
  useOrderStore,
  type OrderStage,
} from "@/store/useOrderStore";
import { useLocationStore } from "@/store/useLocationStore";
import { LiquidGlassCard } from "@/components/glass/LiquidGlassCard";
import { LiquidButton } from "@/components/glass/LiquidButton";
import { useIsMounted } from "@/lib/useIsMounted";

const STAGE_ICONS = [
  CheckCircle2,
  Flame,
  PackageCheck,
  Truck,
  Sparkles,
] as const;

function TrackOrderContent() {
  const searchParams = useSearchParams();
  const mounted = useIsMounted();
  const paramId = searchParams.get("id");

  const orders = useOrderStore((s) => s.orders);
  const activeOrderId = useOrderStore((s) => s.activeOrderId);
  const setActiveOrderId = useOrderStore((s) => s.setActiveOrderId);
  const advanceOrderStage = useOrderStore((s) => s.advanceOrderStage);
  const setOrderStage = useOrderStore((s) => s.setOrderStage);
  const loadDemoOrder = useOrderStore((s) => s.loadDemoOrder);
  const savedArea = useLocationStore((s) => s.area);

  const [lookupInput, setLookupInput] = useState(paramId ?? "");
  const [lookupError, setLookupError] = useState<string | null>(null);

  const targetOrderId = paramId ?? activeOrderId;

  const activeOrder = useMemo(() => {
    if (!mounted) return null;
    if (targetOrderId) {
      const match = orders.find(
        (o) => o.orderId.toLowerCase() === targetOrderId.toLowerCase()
      );
      if (match) return match;
    }
    return orders[0] ?? null;
  }, [mounted, orders, targetOrderId]);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    setLookupError(null);
    const q = lookupInput.trim();
    if (!q) return;

    const cleanQ = normalizePakPhone(q).toLowerCase();
    const found = orders.find(
      (o) =>
        o.orderId.toLowerCase() === q.toLowerCase() ||
        normalizePakPhone(o.customer.phone).toLowerCase().includes(cleanQ)
    );

    if (found) {
      setActiveOrderId(found.orderId);
    } else {
      setLookupError(
        "No matching order found on this device. Load our demo order below or place a new order."
      );
    }
  };

  const progressPct = activeOrder ? (activeOrder.stage / 4) * 100 : 0;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:py-14 space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF7A2F]/18 border border-[#FF7A2F]/35 px-3 py-1 text-xs font-semibold text-[#FF8C48]">
            <Truck className="h-3.5 w-3.5" />
            Real-Time Kitchen Telemetry
          </span>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)]">
            Track Your Order
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-[var(--text-secondary)]">
            Enter your Order Number or mobile number, or preview the live 5-stage tracker.
          </p>
        </div>

        <LiquidButton
          type="button"
          variant="glass"
          size="md"
          onClick={() => {
            const demo = loadDemoOrder(savedArea ?? "Clifton");
            setLookupInput(demo.orderId);
            setLookupError(null);
          }}
        >
          <Sparkles className="h-4 w-4 text-[#FF7A2F]" />
          Load Demo Active Order
        </LiquidButton>
      </div>

      {/* Search Bar */}
      <LiquidGlassCard className="p-4 sm:p-5 space-y-3">
        <form onSubmit={handleLookup} className="flex flex-col gap-2.5 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={lookupInput}
              onChange={(e) => setLookupInput(e.target.value)}
              placeholder="Order ID (e.g. CRS-2612-8492) or Mobile (03001234567)"
              className="glass-input w-full rounded-2xl py-3 pl-10 pr-4 text-sm"
            />
          </div>
          <LiquidButton type="submit" variant="primary" size="md">
            Track Order
          </LiquidButton>
        </form>

        {lookupError && (
          <p className="text-xs font-medium text-amber-300 [data-theme='light']:text-amber-700">
            {lookupError}
          </p>
        )}

        {mounted && orders.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Recent Orders:
            </span>
            {orders.slice(0, 4).map((o) => (
              <button
                key={o.orderId}
                type="button"
                onClick={() => setActiveOrderId(o.orderId)}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-semibold transition cursor-pointer",
                  activeOrder?.orderId === o.orderId
                    ? "bg-[#FF7A2F] text-white"
                    : "liquid-glass-pill text-[var(--text-primary)]"
                )}
              >
                {o.orderId} · {formatPKR(o.pricing.grandTotal)}
              </button>
            ))}
          </div>
        )}
      </LiquidGlassCard>

      {/* Active Order Tracker */}
      {!mounted ? (
        <div className="liquid-glass h-80 rounded-[28px] animate-pulse" />
      ) : activeOrder ? (
        <LiquidGlassCard elevated className="p-6 sm:p-8 space-y-8">
          {/* Top Summary & Demo Controls */}
          <div className="flex flex-col gap-4 border-b border-[var(--divider)] pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-lg font-extrabold text-[#FF8C48]">
                  {activeOrder.orderId}
                </span>
                <span className="rounded-full bg-emerald-500/18 border border-emerald-400/30 px-3 py-0.5 text-xs font-semibold text-emerald-300">
                  {ORDER_STAGES[activeOrder.stage].title}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                Route: <strong>{siteConfig.contact.address}</strong> →{" "}
                <strong>{activeOrder.delivery.area}, Karachi</strong>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-[var(--text-primary)]">
                <Clock className="h-4 w-4 text-[#FF7A2F]" />
                {activeOrder.stage === 4 ? (
                  <span>Delivered</span>
                ) : (
                  <span className="tabular-nums">
                    Est. {activeOrder.etaMinutes} min remaining
                  </span>
                )}
              </div>

              {activeOrder.stage < 4 ? (
                <LiquidButton
                  type="button"
                  variant="glass"
                  size="sm"
                  onClick={() => advanceOrderStage(activeOrder.orderId)}
                >
                  <Play className="h-3.5 w-3.5 text-[#FF7A2F]" />
                  Simulate Next Stage
                </LiquidButton>
              ) : (
                <LiquidButton
                  type="button"
                  variant="glass"
                  size="sm"
                  onClick={() => setOrderStage(activeOrder.orderId, 0 as OrderStage)}
                >
                  <RotateCcw className="h-3.5 w-3.5 text-[#FF7A2F]" />
                  Replay Tracker
                </LiquidButton>
              )}
            </div>
          </div>

          {/* Animated Progress Rail */}
          <div className="space-y-6">
            <div className="relative h-2 w-full overflow-hidden rounded-full bg-white/10 [data-theme='light']:bg-black/10">
              <motion.div
                animate={{ width: `${progressPct}%` }}
                transition={APPLE_SPRING_SNAPPY}
                className="h-full rounded-full bg-gradient-to-r from-[#FF7A2F] via-[#F5A623] to-emerald-400 shadow-[0_0_16px_rgba(255,122,47,0.65)]"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-5">
              {ORDER_STAGES.map((st, idx) => {
                const Icon = STAGE_ICONS[idx];
                const completed = activeOrder.stage > st.stage;
                const current = activeOrder.stage === st.stage;

                return (
                  <button
                    key={st.stage}
                    type="button"
                    onClick={() => setOrderStage(activeOrder.orderId, st.stage)}
                    className={cn(
                      "rounded-2xl border p-3.5 text-left transition cursor-pointer",
                      current
                        ? "border-[#FF7A2F] bg-[#FF7A2F]/16 shadow-[0_0_0_1px_rgba(255,122,47,0.4)]"
                        : completed
                          ? "border-emerald-400/35 bg-emerald-500/10"
                          : "border-[var(--divider)] bg-white/[0.02] opacity-65"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={cn(
                          "flex h-8 w-8 items-center justify-center rounded-full",
                          current
                            ? "bg-[#FF7A2F] text-white"
                            : completed
                              ? "bg-emerald-500 text-white"
                              : "bg-white/10 text-[var(--text-muted)]"
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="text-[10px] font-bold text-[var(--text-muted)] tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="mt-2.5 font-display text-xs font-bold text-[var(--text-primary)]">
                      {st.title}
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-[var(--text-secondary)]">
                      {st.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Order Items & Karachi Route Details */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 border-t border-[var(--divider)] pt-6 text-xs">
            <div className="liquid-glass rounded-2xl p-4 space-y-2">
              <p className="font-bold uppercase tracking-wider text-[11px] text-[#FF8C48]">
                Order Contents
              </p>
              {activeOrder.items.map((item) => {
                const unitPrice = calculateItemUnitPrice(
                  item.basePrice,
                  item.addons
                );
                return (
                  <div key={item.cartLineId} className="space-y-0.5">
                    <div className="flex justify-between">
                      <span className="text-[var(--text-primary)] font-medium">
                        {item.quantity}× {item.name}
                      </span>
                      <span className="text-[var(--text-secondary)] tabular-nums">
                        {formatPKR(unitPrice * item.quantity)}
                      </span>
                    </div>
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
                );
              })}
              <div className="flex justify-between border-t border-[var(--divider)] pt-2 font-bold text-[var(--text-primary)]">
                <span>Grand Total (Includes 15% tax)</span>
                <span className="text-[#FF8C48] tabular-nums">
                  {formatPKR(activeOrder.pricing.grandTotal)}
                </span>
              </div>
            </div>

            <div className="liquid-glass rounded-2xl p-4 space-y-2">
              <p className="font-bold uppercase tracking-wider text-[11px] text-[#FF8C48]">
                Destination &amp; Support
              </p>
              <p className="flex items-start gap-2 text-[var(--text-primary)] font-medium">
                <MapPin className="h-4 w-4 shrink-0 text-[#FF7A2F] mt-0.5" />
                <span>
                  {activeOrder.delivery.address}, {activeOrder.delivery.area},{" "}
                  {activeOrder.delivery.city}
                </span>
              </p>
              <p className="text-[var(--text-secondary)]">
                Customer: {activeOrder.customer.fullName} ({activeOrder.customer.phone})
              </p>
              <p className="pt-1 text-[var(--text-muted)]">
                Need help? Call{" "}
                <a
                  href={siteConfig.contact.phoneHref}
                  className="font-semibold text-[var(--text-primary)] underline"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>{" "}
                or{" "}
                <Link href="/submit-complaint" className="text-[#FF8C48] underline">
                  submit a complaint
                </Link>
                .
              </p>
            </div>
          </div>
        </LiquidGlassCard>
      ) : (
        <LiquidGlassCard className="p-10 text-center space-y-4">
          <Truck className="mx-auto h-10 w-10 text-[#FF7A2F]" />
          <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
            No active order selected yet
          </h2>
          <p className="mx-auto max-w-md text-sm text-[var(--text-secondary)]">
            Place an order from our menu or click &ldquo;Load Demo Active Order&rdquo; above to preview our live Karachi kitchen tracker.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <LiquidButton
              type="button"
              variant="primary"
              onClick={() => {
                const demo = loadDemoOrder(savedArea ?? "Clifton");
                setLookupInput(demo.orderId);
              }}
            >
              Load Demo Active Order
            </LiquidButton>
            <Link href="/menu">
              <LiquidButton variant="glass">Browse Menu</LiquidButton>
            </Link>
          </div>
        </LiquidGlassCard>
      )}
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
          <div className="liquid-glass h-80 rounded-[28px] animate-pulse" />
        </div>
      }
    >
      <TrackOrderContent />
    </Suspense>
  );
}
