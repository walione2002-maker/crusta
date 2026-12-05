import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { LiquidGlassCard } from "@/components/glass/LiquidGlassCard";
import { LiquidButton } from "@/components/glass/LiquidButton";

export const metadata: Metadata = {
  title: "Cancellation & Refund Policy — Crusta Karachi",
  description: "Order cancellation, 24-hour issue resolution, replacement, and refund rules for Crusta Karachi.",
};

export default function RefundPolicyPage() {
  const sections = [
    {
      title: "1. Cancelling an Order",
      body: `Because every smash burger, sub, wrap, and pasta bowl is prepared fresh to order, please call ${siteConfig.contact.phoneDisplay} immediately if you need to cancel. Orders that have already entered kitchen preparation or dispatch cannot be cancelled.`,
    },
    {
      title: "2. Damaged, Incomplete, or Incorrect Orders",
      body: "If your order arrives damaged, missing an item, or inaccurate, please report it within 24 hours via our Submit Your Complaint page or by calling our kitchen line. Our care guarantee ensures we review and respond within 24 hours.",
    },
    {
      title: "3. Replacements & Refunds",
      body: "Where an error occurred on Crusta's side, we will arrange a hot replacement dish, store credit, or refund back to your original payment method (or cash adjustment on COD replacements) as appropriate.",
    },
    {
      title: "4. Allergen Advisory",
      body: `Our kitchen works with wheat, dairy, egg, soy, sesame, and nuts/spices in shared prep areas. Guests with severe allergies should contact ${siteConfig.contact.phoneDisplay} before placing an order.`,
    },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-14 space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF7A2F]">
          Legal · Last Updated December 2026
        </p>
        <h1 className="mt-1 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)]">
          Cancellation &amp; Refund Policy
        </h1>
      </div>

      <LiquidGlassCard elevated className="p-6 sm:p-8 space-y-6">
        {sections.map((sec) => (
          <section key={sec.title} className="space-y-2">
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              {sec.title}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {sec.body}
            </p>
          </section>
        ))}

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--divider)] pt-5 text-xs text-[var(--text-muted)]">
          <div>
            <p className="font-semibold text-[var(--text-primary)]">
              {siteConfig.brand.name} — {siteConfig.contact.address}
            </p>
            <p className="mt-1">
              Phone: {siteConfig.contact.phoneDisplay} · Email:{" "}
              {siteConfig.contact.email}
            </p>
          </div>

          <Link href="/submit-complaint">
            <LiquidButton variant="primary" size="sm">
              Report an Order Issue
            </LiquidButton>
          </Link>
        </div>
      </LiquidGlassCard>
    </div>
  );
}
