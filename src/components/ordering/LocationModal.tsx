"use client";

import React, { useMemo, useState } from "react";
import { MapPin, Navigation, Search, Check, Clock, Truck } from "lucide-react";
import {
  KARACHI_DELIVERY_AREAS,
  POPULAR_KARACHI_AREAS,
  findNearestKarachiHub,
} from "@/data/locations";
import { siteConfig } from "@/config/site";
import { formatPKR } from "@/lib/pricing";
import { cn } from "@/lib/utils";
import { useLocationStore } from "@/store/useLocationStore";
import { useUIStore } from "@/store/useUIStore";
import { LiquidSheet } from "@/components/glass/LiquidSheet";
import { LiquidButton } from "@/components/glass/LiquidButton";

export function LocationModal() {
  const open = useUIStore((s) => s.locationOpen);
  const setOpen = useUIStore((s) => s.setLocationOpen);
  const showIslandToast = useUIStore((s) => s.showIslandToast);

  const area = useLocationStore((s) => s.area);
  const setArea = useLocationStore((s) => s.setArea);
  const setCoordinates = useLocationStore((s) => s.setCoordinates);

  const [query, setQuery] = useState("");
  const [locating, setLocating] = useState(false);
  const [geoNotice, setGeoNotice] = useState<string | null>(null);

  const filteredAreas = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return KARACHI_DELIVERY_AREAS;
    return KARACHI_DELIVERY_AREAS.filter((a) => a.toLowerCase().includes(q));
  }, [query]);

  const visibleAreas = useMemo(() => filteredAreas.slice(0, 100), [filteredAreas]);

  const handleSelectArea = (chosen: string) => {
    setArea(chosen);
    setGeoNotice(null);
    setOpen(false);
    showIslandToast({
      title: `Delivering to ${chosen}`,
      subtitle: `Karachi · ${siteConfig.pricing.deliveryEta} · ${formatPKR(siteConfig.pricing.deliveryFee)} fee`,
    });
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setGeoNotice("Geolocation is unavailable in this browser. Pick a Karachi area below.");
      return;
    }
    setLocating(true);
    setGeoNotice(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setCoordinates({ lat: latitude, lng: longitude });
        const matched = findNearestKarachiHub(latitude, longitude);
        setLocating(false);
        handleSelectArea(matched);
      },
      () => {
        setLocating(false);
        setGeoNotice(
          "Location permission declined. Search or tap your Karachi neighborhood below."
        );
      },
      { enableHighAccuracy: false, timeout: 8000 }
    );
  };

  return (
    <LiquidSheet
      open={open}
      onClose={() => setOpen(false)}
      title="Select Your Delivery Area"
      subtitle="Delivering hot across 1,026 Karachi neighborhoods"
      maxWidthClass="max-w-xl"
    >
      <div className="space-y-5">
        {/* City & Geolocation Row */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-[var(--text-primary)]">
            <MapPin className="h-3.5 w-3.5 text-[#FF7A2F]" />
            <span>City: {siteConfig.contact.city}</span>
          </div>

          <LiquidButton
            type="button"
            variant="glass"
            size="sm"
            onClick={handleUseCurrentLocation}
            disabled={locating}
          >
            <Navigation className="h-3.5 w-3.5 text-[#FF7A2F]" />
            <span>{locating ? "Detecting Karachi zone..." : "Use Current Location"}</span>
          </LiquidButton>
        </div>

        {geoNotice && (
          <p className="rounded-xl border border-amber-400/30 bg-amber-500/12 px-3.5 py-2 text-xs text-amber-200 [data-theme='light']:text-amber-800">
            {geoNotice}
          </p>
        )}

        {/* Popular Karachi Neighborhoods */}
        <div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Popular Karachi Zones
          </p>
          <div className="flex flex-wrap gap-1.5">
            {POPULAR_KARACHI_AREAS.map((hub) => {
              const selected = area === hub;
              return (
                <button
                  key={hub}
                  type="button"
                  onClick={() => handleSelectArea(hub)}
                  className={cn(
                    "inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3 text-xs font-medium transition cursor-pointer",
                    selected
                      ? "bg-[#FF7A2F] text-white"
                      : "liquid-glass-pill text-[var(--text-primary)] hover:border-[#FF7A2F]/50"
                  )}
                >
                  {selected && <Check className="h-3 w-3" />}
                  {hub}
                </button>
              );
            })}
          </div>
        </div>

        {/* Search All 1,026 Areas */}
        <div className="space-y-2.5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Karachi area (e.g. Clifton, DHA Phase 6, PECHS, Gulshan)..."
              className="glass-input w-full rounded-2xl py-3 pl-10 pr-4 text-sm placeholder:text-[var(--text-muted)]"
            />
          </div>

          <div className="flex items-center justify-between px-1 text-[11px] text-[var(--text-muted)]">
            <span>
              Showing {visibleAreas.length} of {filteredAreas.length} matching zones
            </span>
            <span>{KARACHI_DELIVERY_AREAS.length} total Karachi zones</span>
          </div>

          <div className="max-h-60 overflow-y-auto overscroll-contain rounded-2xl border border-[var(--divider)] bg-white/[0.02] divide-y divide-[var(--divider)]">
            {visibleAreas.length === 0 ? (
              <div className="px-4 py-8 text-center text-xs text-[var(--text-secondary)]">
                No Karachi zone matched &ldquo;{query}&rdquo;. Try a broader block or street name.
              </div>
            ) : (
              visibleAreas.map((item) => {
                const isSelected = area === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => handleSelectArea(item)}
                    className={cn(
                      "flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-sm transition cursor-pointer",
                      isSelected
                        ? "bg-[#FF7A2F]/18 font-semibold text-[#FF8C48]"
                        : "text-[var(--text-primary)] hover:bg-white/6 [data-theme='light']:hover:bg-black/4"
                    )}
                  >
                    <span className="truncate">{item}</span>
                    {isSelected && <Check className="h-4 w-4 shrink-0 text-[#FF7A2F]" />}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Service Details Footer */}
        <div className="liquid-glass rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
          <span className="inline-flex items-center gap-1.5">
            <Truck className="h-3.5 w-3.5 text-[#FF7A2F]" />
            Flat {formatPKR(siteConfig.pricing.deliveryFee)} · Est. {siteConfig.pricing.deliveryEta}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-[#FF7A2F]" />
            {siteConfig.hours.display}
          </span>
        </div>
      </div>
    </LiquidSheet>
  );
}
