"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Search,
  Clock,
  Truck,
  ShieldCheck,
  Check,
  ArrowRight,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  KARACHI_DELIVERY_AREAS,
  POPULAR_KARACHI_AREAS,
} from "@/data/locations";
import { formatPKR } from "@/lib/pricing";
import { cn } from "@/lib/utils";
import { useLocationStore } from "@/store/useLocationStore";
import { useUIStore } from "@/store/useUIStore";
import { LiquidGlassCard } from "@/components/glass/LiquidGlassCard";
import { LiquidButton } from "@/components/glass/LiquidButton";

export default function DeliveryInfoPage() {
  const [query, setQuery] = useState("");
  const currentArea = useLocationStore((s) => s.area);
  const setArea = useLocationStore((s) => s.setArea);
  const showIslandToast = useUIStore((s) => s.showIslandToast);

  const filteredAreas = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return KARACHI_DELIVERY_AREAS;
    return KARACHI_DELIVERY_AREAS.filter((a) => a.toLowerCase().includes(q));
  }, [query]);

  const displayed = useMemo(() => filteredAreas.slice(0, 120), [filteredAreas]);

  const pickArea = (chosen: string) => {
    setArea(chosen);
    showIslandToast({
      title: `Delivering to ${chosen}`,
      subtitle: `Karachi · ${siteConfig.pricing.deliveryEta} · ${formatPKR(siteConfig.pricing.deliveryFee)} fee`,
    });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14 space-y-10">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF7A2F]/18 border border-[#FF7A2F]/35 px-3 py-1 text-xs font-semibold text-[#FF8C48]">
          <Truck className="h-3.5 w-3.5" />
          Karachi Coverage Guide
        </span>
        <h1 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)]">
          Check Your Delivery Area.
        </h1>
        <p className="mt-2 max-w-2xl text-sm sm:text-base text-[var(--text-secondary)]">
          Crusta delivers fresh from {siteConfig.contact.address} across{" "}
          <strong>{KARACHI_DELIVERY_AREAS.length} Karachi zones</strong>.{" "}
          {siteConfig.pricing.taxTransparencyCopy}
        </p>
      </div>

      {/* Policy Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            icon: Truck,
            label: "Delivery Fee",
            val: `${formatPKR(siteConfig.pricing.deliveryFee)} Flat`,
            sub: "No minimum order",
          },
          {
            icon: Clock,
            label: "Estimated Arrival",
            val: siteConfig.pricing.deliveryEta,
            sub: "Made fresh per order",
          },
          {
            icon: MapPin,
            label: "Operating Hours",
            val: siteConfig.hours.shortDisplay,
            sub: "Open daily (PKT)",
          },
          {
            icon: ShieldCheck,
            label: "Tax Transparency",
            val: "15% Included",
            sub: "Zero hidden add-ons",
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <LiquidGlassCard key={item.label} className="p-5 space-y-1.5">
              <Icon className="h-5 w-5 text-[#FF7A2F]" />
              <p className="text-xs font-medium text-[var(--text-muted)]">
                {item.label}
              </p>
              <p className="font-display text-xl font-extrabold text-[var(--text-primary)] tabular-nums">
                {item.val}
              </p>
              <p className="text-xs text-[var(--text-secondary)]">{item.sub}</p>
            </LiquidGlassCard>
          );
        })}
      </div>

      {/* Popular Hubs */}
      <LiquidGlassCard className="p-6 space-y-4">
        <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
          Popular Karachi Delivery Hubs
        </h2>
        <div className="flex flex-wrap gap-2">
          {POPULAR_KARACHI_AREAS.map((hub) => {
            const active = currentArea === hub;
            return (
              <button
                key={hub}
                type="button"
                onClick={() => pickArea(hub)}
                className={cn(
                  "inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 text-xs font-semibold transition cursor-pointer",
                  active
                    ? "bg-[#FF7A2F] text-white shadow"
                    : "liquid-glass-pill text-[var(--text-primary)] hover:border-[#FF7A2F]/50"
                )}
              >
                {active && <Check className="h-3.5 w-3.5" />}
                {hub}
              </button>
            );
          })}
        </div>
      </LiquidGlassCard>

      {/* Searchable 1,026 Area Directory */}
      <LiquidGlassCard elevated className="p-6 space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
              All Supported Karachi Zones ({KARACHI_DELIVERY_AREAS.length})
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              Click any neighborhood below to set it as your active delivery area.
            </p>
          </div>
          {currentArea && (
            <span className="rounded-full bg-emerald-500/18 border border-emerald-400/30 px-3.5 py-1.5 text-xs font-semibold text-emerald-300">
              Selected: {currentArea}, Karachi
            </span>
          )}
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#FF7A2F]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter Karachi blocks, sectors & streets (e.g. DHA Phase 6, FB Area, Bahria Town)..."
            className="glass-input w-full rounded-2xl py-3 pl-11 pr-4 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-h-96 overflow-y-auto pr-1">
          {displayed.map((zone) => {
            const active = currentArea === zone;
            return (
              <button
                key={zone}
                type="button"
                onClick={() => pickArea(zone)}
                className={cn(
                  "flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-medium transition cursor-pointer",
                  active
                    ? "border-[#FF7A2F] bg-[#FF7A2F]/18 text-[#FF8C48] font-bold"
                    : "border-[var(--divider)] bg-white/[0.02] text-[var(--text-primary)] hover:border-white/25"
                )}
              >
                <span className="truncate">{zone}</span>
                {active && <Check className="h-3.5 w-3.5 shrink-0" />}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--divider)] pt-4 text-xs text-[var(--text-muted)]">
          <span>
            Showing {displayed.length} of {filteredAreas.length} matching areas
          </span>
          <Link href="/menu">
            <LiquidButton variant="primary" size="sm">
              Browse the Menu <ArrowRight className="h-3.5 w-3.5" />
            </LiquidButton>
          </Link>
        </div>
      </LiquidGlassCard>
    </div>
  );
}
