"use client";

import React from "react";
import Link from "next/link";
import { Phone, MapPin, Clock, MessageCircle } from "lucide-react";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}
import { siteConfig } from "@/config/site";
import { MENU_CATEGORIES } from "@/data/menu";

export function Footer() {
  return (
    <footer className="relative mt-20 border-t border-[var(--divider)] bg-black/35 [data-theme='light']:bg-white/55 backdrop-blur-2xl">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#FF8C3E] via-[#FF6B1A] to-[#C83E2B] shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]">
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
              <div>
                <p className="font-display text-lg font-extrabold tracking-tight text-[var(--text-primary)]">
                  {siteConfig.brand.wordmark}
                </p>
                <p className="text-xs font-medium text-[#FF7A2F]">
                  {siteConfig.brand.tagline}
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {siteConfig.brand.storySummary}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={siteConfig.contact.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass-pill inline-flex min-h-[38px] items-center gap-2 rounded-full px-3.5 text-xs font-medium text-[var(--text-primary)] hover:border-[#FF7A2F]/50 transition"
              >
                <InstagramIcon className="h-3.5 w-3.5 text-[#FF7A2F]" />
                {siteConfig.contact.social.instagramHandle}
              </a>
              <a
                href={siteConfig.contact.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass-pill inline-flex min-h-[38px] items-center gap-2 rounded-full px-3.5 text-xs font-medium text-[var(--text-primary)] hover:border-[#FF7A2F]/50 transition"
              >
                <FacebookIcon className="h-3.5 w-3.5 text-[#FF7A2F]" />
                Facebook
              </a>
              <a
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-2 rounded-full bg-emerald-500/18 border border-emerald-400/30 px-3.5 text-xs font-semibold text-emerald-300 [data-theme='light']:text-emerald-700 hover:bg-emerald-500/28 transition"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Menu Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Menu
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/menu"
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition"
                >
                  Full Menu
                </Link>
              </li>
              {MENU_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={
                      cat.id === "build-your-own-sub"
                        ? "/build-your-own-sub"
                        : `/menu?category=${cat.id}`
                    }
                    className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help & Brand Column */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Help & Support
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/track-order"
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition"
                >
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link
                  href="/delivery-info"
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition"
                >
                  Delivery Info
                </Link>
              </li>
              <li>
                <Link
                  href="/submit-complaint"
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition"
                >
                  Submit Your Complaint
                </Link>
              </li>
              <li>
                <Link
                  href="/our-story"
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition"
                >
                  Our Story
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Kitchen Info Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Karachi Kitchen
            </h3>
            <div className="liquid-glass rounded-2xl p-4 space-y-3 text-xs text-[var(--text-secondary)]">
              <a
                href={siteConfig.contact.phoneHref}
                className="flex items-center gap-2.5 text-sm font-semibold text-[var(--text-primary)] hover:text-[#FF7A2F] transition"
              >
                <Phone className="h-4 w-4 text-[#FF7A2F]" />
                <span className="tabular-nums">{siteConfig.contact.phoneDisplay}</span>
              </a>
              <p className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#FF7A2F] mt-0.5" />
                <span>{siteConfig.contact.address}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#FF7A2F] mt-0.5" />
                <span>{siteConfig.hours.display}</span>
              </p>
              <p className="border-t border-[var(--divider)] pt-2.5 text-[11px] leading-relaxed">
                {siteConfig.pricing.taxTransparencyCopy}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Disclaimer Bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-[var(--divider)] pt-6 text-xs text-[var(--text-muted)] md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <p>© 2026 {siteConfig.brand.name}. All rights reserved.</p>
            <p className="text-[11px]">{siteConfig.brand.photoDisclaimer}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[var(--text-secondary)]">
            <Link href="/privacy-policy" className="hover:text-[var(--text-primary)] transition">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[var(--text-primary)] transition">
              Terms
            </Link>
            <Link href="/refund-policy" className="hover:text-[var(--text-primary)] transition">
              Cancellation & Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
