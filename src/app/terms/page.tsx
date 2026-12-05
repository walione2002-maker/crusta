import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { LiquidGlassCard } from "@/components/glass/LiquidGlassCard";

export const metadata: Metadata = {
  title: "Terms & Conditions — Crusta Karachi",
  description: "Ordering, pricing, 15% tax-inclusive billing, payment, and delivery terms for Crusta Karachi.",
};

export default function TermsPage() {
  const clauses = [
    {
      title: "1. Ordering & Karachi Delivery Scope",
      body: `By placing an order through Crusta, you agree to pay the checkout grand total shown for your selected items and Karachi delivery zone. Delivery operates across supported Karachi neighborhoods during operating hours (${siteConfig.hours.display}) with no minimum order and a flat Rs. ${siteConfig.pricing.deliveryFee} delivery fee (unless waived via an eligible promo code).`,
    },
    {
      title: "2. 15% Tax-Inclusive Pricing",
      body: siteConfig.pricing.taxTransparencyCopy,
    },
    {
      title: "3. Payment Terms",
      body: "Customers may settle orders via Cash on Delivery (COD) or supported Credit / Debit Card flows at checkout. Card transactions are verified prior to kitchen preparation, and COD change requests are accommodated wherever feasible.",
    },
    {
      title: "4. Menu Availability & Customizations",
      body: "Menu prices, promotional discounts, and seasonal ingredients are subject to availability. If a chosen item or customization becomes unavailable after checkout, our kitchen team will contact you promptly via phone before cooking.",
    },
    {
      title: "5. Food Visuals & Allergens",
      body: `${siteConfig.brand.photoDisclaimer} Our kitchen handles wheat, dairy, eggs, soy, sesame seeds, and aromatic spices; guests with severe food allergies should call ${siteConfig.contact.phoneDisplay} prior to ordering.`,
    },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-14 space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF7A2F]">
          Legal · Last Updated December 2026
        </p>
        <h1 className="mt-1 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)]">
          Terms &amp; Conditions
        </h1>
      </div>

      <LiquidGlassCard elevated className="p-6 sm:p-8 space-y-6">
        {clauses.map((clause) => (
          <section key={clause.title} className="space-y-2">
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              {clause.title}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {clause.body}
            </p>
          </section>
        ))}

        <div className="border-t border-[var(--divider)] pt-5 text-xs text-[var(--text-muted)]">
          <p className="font-semibold text-[var(--text-primary)]">
            {siteConfig.brand.name} — {siteConfig.contact.address}
          </p>
          <p className="mt-1">
            Phone: {siteConfig.contact.phoneDisplay} · Email:{" "}
            {siteConfig.contact.email}
          </p>
        </div>
      </LiquidGlassCard>
    </div>
  );
}
