import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { LiquidGlassCard } from "@/components/glass/LiquidGlassCard";

export const metadata: Metadata = {
  title: "Privacy Policy — Crusta Karachi",
  description: "How Crusta collects, protects, and uses customer delivery and order information.",
};

export default function PrivacyPolicyPage() {
  const sections = [
    {
      title: "1. Information We Collect",
      body: "When you place an order, set a delivery neighborhood, or submit feedback on Crusta, we collect the information needed to fulfill your meal: your name, Pakistani mobile number, optional email address, Karachi delivery neighborhood and street address, order customization details, and optional gift recipient contact details.",
    },
    {
      title: "2. How We Use Your Data",
      body: "Your details are used strictly to prepare your fresh order, dispatch our Karachi delivery rider, share order status updates, process Cash on Delivery or card payments, apply promo discounts, and respond within 24 hours to support requests or complaints.",
    },
    {
      title: "3. Local Device Storage & Preferences",
      body: "To keep your Crusta experience effortless across refreshes, your active shopping bag, selected Karachi neighborhood, saved addresses, theme preference (Obsidian Dark or Ceramic Light Glass), and recent order tracking references are stored locally in your browser.",
    },
    {
      title: "4. Information Sharing",
      body: "Crusta never sells customer data. Order delivery details are shared solely with our kitchen staff, delivery riders, and authorized payment processors solely to complete your order or where required by law.",
    },
    {
      title: "5. Data Security & Your Rights",
      body: "We apply reasonable technical and organizational safeguards to protect customer records. You may request access to, correction of, or deletion of your contact records at any time by emailing or calling our Karachi team.",
    },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-14 space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF7A2F]">
          Legal · Last Updated December 2026
        </p>
        <h1 className="mt-1 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)]">
          Privacy Policy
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
