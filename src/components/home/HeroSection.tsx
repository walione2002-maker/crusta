"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import {
  ArrowRight,
  Clock,
  ShieldCheck,
  Flame,
  Truck,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { APPLE_EASE_OUT, APPLE_SPRING_GENTLE } from "@/lib/motion";
import { LiquidButton } from "@/components/glass/LiquidButton";

interface HeroSectionProps {
  onExploreMenuClick?: () => void;
}

export function HeroSection({ onExploreMenuClick }: HeroSectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.09]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const badgeFloatY = useTransform(scrollYProgress, [0, 1], [0, -24]);

  const scrollToMenu = () => {
    if (onExploreMenuClick) {
      onExploreMenuClick();
      return;
    }
    const el = document.getElementById("menu-explorer");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={containerRef}
      className="mx-auto max-w-7xl px-3 pt-4 pb-10 sm:px-6 sm:pt-6 lg:pb-16"
    >
      {/* Always-obsidian culinary studio stage so food photography & specular glass stay luminous in both themes */}
      <div className="relative overflow-hidden rounded-[34px] border border-white/15 bg-[#09090B] text-[#F5F5F7] shadow-[0_36px_90px_-22px_rgba(0,0,0,0.78)]">
        {/* Parallax Studio Smash Burger Background */}
        <motion.div
          style={{ scale: imageScale, y: imageY }}
          className="absolute inset-0 origin-center will-change-transform"
        >
          <Image
            src="/images/hero/hero-smash.jpg"
            alt="Crusta double smashed beef burger with lacy crispy Maillard edges"
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-[72%_center] sm:object-right"
          />
        </motion.div>

        {/* Atmospheric Obsidian Directional Feathering for WCAG AA+ Readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070709] via-[#070709]/82 to-transparent sm:via-[#070709]/68"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709]/92 via-transparent to-[#070709]/35"
        />

        {/* Hero Foreground Grid */}
        <div className="relative z-10 grid min-h-[540px] sm:min-h-[600px] lg:min-h-[640px] grid-cols-1 lg:grid-cols-12 items-end lg:items-center gap-8 px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
          {/* Left: Liquid Glass Headline Monolith */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: APPLE_EASE_OUT }}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-amber-200 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]"
            >
              <Flame className="h-3.5 w-3.5 text-[#FF7A2F]" />
              <span>Karachi Cloud Kitchen · Fresh Off The Flat-Top</span>
            </motion.div>

            {/* Clean Display Reveal (no hard clip crop on mobile) */}
            <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-extrabold leading-[1.0] tracking-[-0.04em] text-white">
              <motion.span
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.02, ease: APPLE_EASE_OUT }}
                className="block"
              >
                EVERY BITE
              </motion.span>
              <motion.span
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.48, delay: 0.08, ease: APPLE_EASE_OUT }}
                className="block bg-gradient-to-r from-white via-[#FFD3A6] to-[#FF7A2F] bg-clip-text text-transparent"
              >
                HAS CRUST.
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14, ease: APPLE_EASE_OUT }}
              className="max-w-lg text-base sm:text-lg leading-relaxed text-zinc-200"
            >
              {siteConfig.brand.heroSubheadline} Smashed beef with lacy seared
              edges, crispy chicken, toasted wraps &amp; custom subs packed hot across Karachi.
            </motion.p>

            {/* Magnetic Liquid Glass CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18, ease: APPLE_EASE_OUT }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <LiquidButton
                type="button"
                variant="primary"
                size="lg"
                magnetic
                onClick={scrollToMenu}
              >
                <span>Order Now</span>
                <ArrowRight className="h-4 w-4" />
              </LiquidButton>

              <Link href="/menu">
                <LiquidButton
                  type="button"
                  variant="glass"
                  size="lg"
                  magnetic
                  className="border-white/25 bg-white/10 text-white hover:bg-white/18"
                >
                  <span>Explore Menu</span>
                </LiquidButton>
              </Link>

              <Link
                href="/build-your-own-sub"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold text-amber-200 hover:text-white transition"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#FF8C3E]" />
                Build Your Own Sub →
              </Link>
            </motion.div>

            {/* Glass Telemetry Bar */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...APPLE_SPRING_GENTLE, delay: 0.24 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-4"
            >
              {[
                {
                  icon: ShieldCheck,
                  title: "15% Tax Incl.",
                  sub: "Price seen = paid",
                },
                {
                  icon: Clock,
                  title: siteConfig.pricing.deliveryEta,
                  sub: "Fresh hot delivery",
                },
                {
                  icon: Truck,
                  title: "Rs. 100 Flat Fee",
                  sub: "No minimum order",
                },
                {
                  icon: Flame,
                  title: "12 PM – 11 PM",
                  sub: "Open daily PKT",
                },
              ].map((pill) => {
                const Icon = pill.icon;
                return (
                  <div
                    key={pill.title}
                    className="rounded-2xl border border-white/14 bg-white/[0.07] px-3 py-2.5 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                      <Icon className="h-3.5 w-3.5 shrink-0 text-[#FF8C3E]" />
                      <span className="truncate">{pill.title}</span>
                    </div>
                    <p className="mt-0.5 truncate text-[11px] text-zinc-300">
                      {pill.sub}
                    </p>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Right Floating Telemetry Callout on Desktop */}
          <div className="hidden lg:flex lg:col-span-5 justify-end items-end self-end">
            <motion.div
              style={{ y: badgeFloatY }}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ ...APPLE_SPRING_GENTLE, delay: 0.48 }}
              className="rounded-[24px] border border-white/20 bg-black/50 p-4 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_20px_50px_rgba(0,0,0,0.7)] max-w-[260px]"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FF8C48]">
                Kitchen Spotlight
              </p>
              <p className="mt-1 font-display text-sm font-bold text-white">
                American Double Smash
              </p>
              <p className="mt-0.5 text-xs text-zinc-300">
                Two lacy-edged beef patties, double cheddar, smoky BBQ.
              </p>
              <div className="mt-3 flex items-center justify-between border-t border-white/12 pt-2.5">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display text-base font-extrabold text-white tabular-nums">
                    Rs. 720
                  </span>
                  <span className="text-xs text-zinc-400 line-through tabular-nums">
                    Rs. 800
                  </span>
                </div>
                <button
                  type="button"
                  onClick={scrollToMenu}
                  className="rounded-full bg-[#FF7A2F] px-3 py-1 text-[11px] font-semibold text-white hover:brightness-110 cursor-pointer"
                >
                  Order
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
