"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import {
  MapPin,
  Search,
  ShoppingBag,
  Menu,
  Sun,
  Moon,
  User,
  Phone,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { getKarachiKitchenStatus, cn } from "@/lib/utils";
import { APPLE_SPRING_SNAPPY } from "@/lib/motion";
import { useLocationStore } from "@/store/useLocationStore";
import { useCartStore, useCartTotals } from "@/store/useCartStore";
import { useOrderStore } from "@/store/useOrderStore";
import { useUIStore } from "@/store/useUIStore";
import { AnimatedNumber } from "@/components/glass/AnimatedNumber";
import { useIsMounted } from "@/lib/useIsMounted";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/build-your-own-sub", label: "Build Your Own Sub" },
  { href: "/our-story", label: "Our Story" },
  { href: "/track-order", label: "Track Order" },
] as const;

export function FloatingNavbar() {
  const pathname = usePathname();
  const mounted = useIsMounted();
  const [kitchenStatus, setKitchenStatus] = useState({
    isOpen: true,
    label: "Open Now",
    pktTimeFormatted: "",
  });

  const area = useLocationStore((s) => s.area);
  const locationHydrated = useLocationStore((s) => s.hasHydrated);
  const cartHydrated = useCartStore((s) => s.hasHydrated);
  const { itemCount } = useCartTotals();
  const user = useOrderStore((s) => s.user);
  const orderHydrated = useOrderStore((s) => s.hasHydrated);

  const theme = useUIStore((s) => s.theme);
  const toggleTheme = useUIStore((s) => s.toggleTheme);
  const setCartOpen = useUIStore((s) => s.setCartOpen);
  const setLocationOpen = useUIStore((s) => s.setLocationOpen);
  const setSearchOpen = useUIStore((s) => s.setSearchOpen);
  const openAccount = useUIStore((s) => s.openAccount);
  const setDrawerOpen = useUIStore((s) => s.setDrawerOpen);

  useEffect(() => {
    const refresh = () => setKitchenStatus(getKarachiKitchenStatus(new Date()));
    const initTimer = setTimeout(refresh, 0);
    const timer = setInterval(refresh, 30000);
    return () => {
      clearTimeout(initTimer);
      clearInterval(timer);
    };
  }, []);

  const displayArea =
    mounted && locationHydrated && area ? `${area}, Karachi` : "Select your area";

  const displayCount = mounted && cartHydrated ? itemCount : 0;

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Slim Atmospheric Promo & Live Kitchen Status Bar */}
      <div className="border-b border-[var(--divider)] bg-black/45 [data-theme='light']:bg-white/65 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-1.5 text-[11px] sm:px-6">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#FF7A2F]/18 px-2 py-0.5 font-semibold tracking-wide text-[#FF8C48]">
              <Sparkles className="h-3 w-3" />
              DIRECT
            </span>
            <p className="truncate text-[var(--text-secondary)] font-medium">
              {siteConfig.brand.promoBanner}
            </p>
          </div>

          <div className="hidden md:flex shrink-0 items-center gap-4 text-[var(--text-secondary)]">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <span
                className={cn(
                  "h-2 w-2 rounded-full",
                  kitchenStatus.isOpen
                    ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
                    : "bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]"
                )}
              />
              <span className="text-[var(--text-primary)] font-semibold">
                {mounted ? kitchenStatus.label : "Open daily"}
              </span>
              <span className="opacity-70">· {siteConfig.hours.shortDisplay}</span>
            </span>

            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex items-center gap-1 hover:text-[var(--text-primary)] transition"
            >
              <Phone className="h-3 w-3 text-[#FF7A2F]" />
              <span className="tabular-nums">{siteConfig.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Floating Liquid Glass Capsule Bar */}
      <div className="mx-auto max-w-7xl px-3 pt-2.5 sm:px-6">
        <nav
          aria-label="Main navigation"
          className="liquid-glass-elevated flex items-center justify-between gap-2 rounded-full px-3 py-2 sm:px-4"
        >
          {/* Left: Brand Wordmark + Desktop Karachi Location Pill */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <Link
              href="/"
              className="group flex items-center gap-2.5 rounded-full pl-1 pr-2 py-1 focus:outline-none shrink-0"
            >
              <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FF8C3E] via-[#FF6B1A] to-[#C83E2B] shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_6px_16px_rgba(255,107,26,0.45)] transition-transform duration-300 group-hover:scale-105">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 10c0-3.5 3.1-6 7-6s7 2.5 7 6" />
                  <path d="M4 13.5h16" />
                  <path d="M5.5 17c0 1.8 2.9 3 6.5 3s6.5-1.2 6.5-3" />
                </svg>
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-display text-sm sm:text-base font-extrabold tracking-tight text-[var(--text-primary)]">
                  {siteConfig.brand.wordmark}
                </span>
                <span className="hidden sm:block text-[10px] font-medium tracking-wide text-[var(--text-secondary)]">
                  {siteConfig.brand.tagline}
                </span>
              </div>
            </Link>

            <button
              type="button"
              onClick={() => setLocationOpen(true)}
              className="liquid-glass-pill hidden sm:flex min-h-[38px] max-w-[215px] items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[#FF7A2F]/50 cursor-pointer"
              aria-label="Select Karachi delivery area"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#FF7A2F]" />
              <span className="truncate">{displayArea}</span>
            </button>
          </div>

          {/* Center: Desktop Navigation with Shared-Element Liquid Pill */}
          <div className="hidden lg:flex items-center gap-1 rounded-full bg-white/[0.03] [data-theme='light']:bg-black/[0.03] p-1">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap",
                    active
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={APPLE_SPRING_SNAPPY}
                      className="absolute inset-0 rounded-full bg-[var(--pill-active-bg)] border border-white/15 [data-theme='light']:border-black/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Right: Actions (Search, Theme, Account, Cart, Mobile Drawer) */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search menu"
              className="liquid-glass-pill hidden sm:inline-flex min-h-[38px] items-center gap-2 rounded-full px-3 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition cursor-pointer"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden xl:inline">Search</span>
              <kbd className="hidden xl:inline rounded bg-white/10 [data-theme='light']:bg-black/10 px-1.5 py-0.5 text-[10px] font-mono">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                mounted && theme === "light"
                  ? "Switch to Obsidian Dark Glass"
                  : "Switch to Frosted Ceramic Light Glass"
              }
              title={
                mounted && theme === "light"
                  ? "Obsidian Dark Glass"
                  : "Ceramic Light Glass"
              }
              className="liquid-glass-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-primary)] transition hover:scale-105 cursor-pointer"
            >
              {mounted && theme === "light" ? (
                <Moon className="h-4 w-4" />
              ) : (
                <Sun className="h-4 w-4 text-amber-300" />
              )}
            </button>

            <button
              type="button"
              onClick={() =>
                openAccount(mounted && orderHydrated && user ? "profile" : "auth")
              }
              aria-label="Account and saved orders"
              className="liquid-glass-pill hidden sm:inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-xs font-medium text-[var(--text-primary)] transition hover:scale-105 cursor-pointer"
            >
              <User className="h-3.5 w-3.5 text-[#FF7A2F]" />
              {mounted && orderHydrated && user && (
                <span className="hidden md:inline max-w-[78px] truncate">
                  {user.name.split(" ")[0]}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label="Open cart"
              className="relative inline-flex min-h-[40px] items-center gap-2 rounded-full bg-gradient-to-b from-[#FF8C3E] to-[#EA5B12] px-3.5 py-2 text-xs font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_8px_22px_-6px_rgba(255,107,26,0.55)] transition hover:brightness-105 active:scale-95 cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Bag</span>
              <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-black/25 px-1.5 text-[11px] font-bold">
                <AnimatedNumber value={displayCount} formatLocale={false} />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="liquid-glass-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-primary)] lg:hidden cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </nav>

        {/* Mobile Secondary Location & Live Kitchen Status Strip — zero collision at 390px */}
        <div className="mt-1.5 flex items-center justify-between gap-2 sm:hidden">
          <button
            type="button"
            onClick={() => setLocationOpen(true)}
            className="liquid-glass-pill flex min-w-0 flex-1 items-center justify-between gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] cursor-pointer"
          >
            <span className="flex items-center gap-1.5 min-w-0">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#FF7A2F]" />
              <span className="truncate">{displayArea}</span>
            </span>
            <span className="shrink-0 text-[10px] font-semibold text-[#FF8C48]">
              Change
            </span>
          </button>

          <span className="liquid-glass-pill inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-2 text-[11px] font-semibold text-[var(--text-primary)]">
            <span
              className={cn(
                "h-2 w-2 rounded-full",
                kitchenStatus.isOpen ? "bg-emerald-400" : "bg-amber-400"
              )}
            />
            {mounted ? kitchenStatus.label : "Open Now"}
          </span>
        </div>
      </div>
    </header>
  );
}
