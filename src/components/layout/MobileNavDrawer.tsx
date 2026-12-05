"use client";

import React from "react";
import Link from "next/link";
import {
  Home,
  UtensilsCrossed,
  Sandwich,
  Truck,
  BookOpen,
  MapPinned,
  MessageSquareWarning,
  HelpCircle,
  ShieldCheck,
  Mail,
  LogIn,
  MapPin,
  Phone,
  ChevronRight,
  Search,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { LiquidSheet } from "@/components/glass/LiquidSheet";
import { useUIStore } from "@/store/useUIStore";
import { useLocationStore } from "@/store/useLocationStore";
import { useOrderStore } from "@/store/useOrderStore";
import { useIsMounted } from "@/lib/useIsMounted";

export function MobileNavDrawer() {
  const drawerOpen = useUIStore((s) => s.drawerOpen);
  const setDrawerOpen = useUIStore((s) => s.setDrawerOpen);
  const setLocationOpen = useUIStore((s) => s.setLocationOpen);
  const setSearchOpen = useUIStore((s) => s.setSearchOpen);
  const openAccount = useUIStore((s) => s.openAccount);

  const area = useLocationStore((s) => s.area);
  const user = useOrderStore((s) => s.user);
  const mounted = useIsMounted();

  const close = () => setDrawerOpen(false);

  const discoverLinks = [
    { href: "/", label: "Home", subtitle: "Every bite has crust", icon: Home },
    {
      href: "/menu",
      label: "Menu",
      subtitle: "Smash burgers, wraps, pasta & more",
      icon: UtensilsCrossed,
    },
    {
      href: "/build-your-own-sub",
      label: "Build Your Own Sub",
      subtitle: "Your sub, your rules",
      icon: Sandwich,
    },
    {
      href: "/delivery-info",
      label: "Delivery Info",
      subtitle: "Areas, fees & hours",
      icon: Truck,
    },
    {
      href: "/our-story",
      label: "Our Story",
      subtitle: "All about the crust",
      icon: BookOpen,
    },
    {
      href: "/track-order",
      label: "Track Your Order",
      subtitle: "Check your order status",
      icon: MapPinned,
    },
  ];

  const helpLinks = [
    {
      href: "/submit-complaint",
      label: "Submit Your Complaint",
      subtitle: "We reply within 24 hours",
      icon: MessageSquareWarning,
    },
    {
      href: "/faq",
      label: "FAQs",
      subtitle: "Ordering, delivery & more",
      icon: HelpCircle,
    },
    {
      href: "/privacy-policy",
      label: "Privacy Policy",
      subtitle: "How we use your data",
      icon: ShieldCheck,
    },
    {
      href: "/contact",
      label: "Contact Us",
      subtitle: "Get in touch with us",
      icon: Mail,
    },
  ];

  return (
    <LiquidSheet
      open={drawerOpen}
      onClose={close}
      presentation="drawer-left"
      title={siteConfig.brand.wordmark}
      subtitle={siteConfig.brand.tagline}
    >
      <div className="space-y-6 pb-4">
        {/* Location Block */}
        <div className="liquid-glass rounded-2xl p-4">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                Your Location
              </p>
              <p className="mt-0.5 truncate text-sm font-semibold text-[var(--text-primary)]">
                {mounted && area ? `Karachi — ${area}` : "Not set yet"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                close();
                setLocationOpen(true);
              }}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#FF7A2F]/20 px-3 py-1.5 text-xs font-semibold text-[#FF8C48] hover:bg-[#FF7A2F]/30 cursor-pointer"
            >
              <MapPin className="h-3.5 w-3.5" />
              Change
            </button>
          </div>
        </div>

        {/* Quick Search Trigger */}
        <button
          type="button"
          onClick={() => {
            close();
            setSearchOpen(true);
          }}
          className="glass-input flex w-full items-center gap-2.5 rounded-2xl px-4 py-3 text-sm text-[var(--text-secondary)] cursor-pointer"
        >
          <Search className="h-4 w-4 text-[#FF7A2F]" />
          <span>Search burgers, wraps, pasta...</span>
        </button>

        {/* Discover */}
        <section>
          <h3 className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Discover
          </h3>
          <div className="space-y-1.5">
            {discoverLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={close}
                  className="flex items-center justify-between gap-3 rounded-2xl px-3 py-2.5 transition hover:bg-white/8 [data-theme='light']:hover:bg-black/5"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl liquid-glass-pill text-[#FF7A2F]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[var(--text-primary)]">
                        {item.label}
                      </p>
                      <p className="truncate text-xs text-[var(--text-secondary)]">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                </Link>
              );
            })}
          </div>
        </section>

        {/* Help & Support */}
        <section>
          <h3 className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Help & Support
          </h3>
          <div className="space-y-1.5">
            {helpLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={close}
                  className="flex items-center justify-between gap-3 rounded-2xl px-3 py-2.5 transition hover:bg-white/8 [data-theme='light']:hover:bg-black/5"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl liquid-glass-pill text-[var(--text-primary)]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[var(--text-primary)]">
                        {item.label}
                      </p>
                      <p className="truncate text-xs text-[var(--text-secondary)]">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                </Link>
              );
            })}
          </div>
        </section>

        {/* Account */}
        <section>
          <h3 className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Account
          </h3>
          <button
            type="button"
            onClick={() => {
              close();
              openAccount(user ? "profile" : "auth");
            }}
            className="flex w-full items-center justify-between gap-3 rounded-2xl px-3 py-2.5 text-left transition hover:bg-white/8 [data-theme='light']:hover:bg-black/5 cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl liquid-glass-pill text-[#FF7A2F]">
                <LogIn className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {mounted && user ? user.name : "Login · Sign Up"}
                </p>
                <p className="truncate text-xs text-[var(--text-secondary)]">
                  Track orders & save addresses
                </p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
          </button>
        </section>

        {/* Drawer Meta Footer */}
        <div className="border-t border-[var(--divider)] pt-4 space-y-2 text-xs text-[var(--text-secondary)]">
          <a
            href={siteConfig.contact.phoneHref}
            className="inline-flex items-center gap-2 font-semibold text-[var(--text-primary)]"
          >
            <Phone className="h-3.5 w-3.5 text-[#FF7A2F]" />
            {siteConfig.contact.phoneDisplay}
          </a>
          <p>
            Delivery {siteConfig.pricing.deliveryEta} ·{" "}
            {siteConfig.hours.display} · Prices include 15% tax
          </p>
        </div>
      </div>
    </LiquidSheet>
  );
}
