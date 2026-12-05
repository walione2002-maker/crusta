import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Flame, ShieldCheck, Truck, Sparkles, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { LiquidGlassCard } from "@/components/glass/LiquidGlassCard";
import { LiquidButton } from "@/components/glass/LiquidButton";

export const metadata: Metadata = {
  title: "Our Story — All About The Crust | Crusta Karachi",
  description: siteConfig.brand.storySummary,
};

export default function OurStoryPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-16 space-y-12">
      {/* Editorial Hero */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
        <div className="lg:col-span-6 space-y-5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF7A2F]/18 border border-[#FF7A2F]/35 px-3.5 py-1 text-xs font-semibold text-[#FF8C48]">
            <Flame className="h-3.5 w-3.5" />
            Karachi Cloud Kitchen
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)]">
            All About The Crust.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
            {siteConfig.brand.storySummary}
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
            Every bite has crust — big flavour, crispy edges, no ordinary bites.
            Our smash burgers are smashed fresh on roaring flat-tops, our chicken
            is buttermilk-crisp, our paratha &amp; tortilla wraps are rolled warm,
            and our pasta bowls and loaded fries are built for real cravings.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/menu">
              <LiquidButton variant="primary" size="lg">
                <span>Explore Menu</span>
                <ArrowRight className="h-4 w-4" />
              </LiquidButton>
            </Link>
            <Link href="/build-your-own-sub">
              <LiquidButton variant="glass" size="lg">
                Build Your Own Sub
              </LiquidButton>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <LiquidGlassCard className="p-3 bg-[#09090B]">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[20px]">
              <Image
                src="/images/hero/story-crust.jpg"
                alt="Freshly smashed Crusta beef patty with crispy lacy edges"
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
              />
            </div>
          </LiquidGlassCard>
        </div>
      </div>

      {/* Kitchen Standards Bento */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {[
          {
            icon: Flame,
            title: "Maillard Edge Technique",
            body: "Seasoned beef balls pressed directly onto screaming-hot iron until lacy, caramelized edges lock in all the beefy juices.",
          },
          {
            icon: Truck,
            title: "Hot-Pack Karachi Logistics",
            body: `Ventilated thermal packaging preserves crispiness from ${siteConfig.contact.address} across 1,026 Karachi zones in ${siteConfig.pricing.deliveryEta}.`,
          },
          {
            icon: ShieldCheck,
            title: "Zero Surprise Pricing",
            body: siteConfig.pricing.taxTransparencyCopy,
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <LiquidGlassCard key={card.title} className="p-6 space-y-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FF7A2F]/18 text-[#FF8C48]">
                <Icon className="h-5 w-5" />
              </span>
              <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                {card.title}
              </h2>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {card.body}
              </p>
            </LiquidGlassCard>
          );
        })}
      </div>

      {/* Callout Strip */}
      <LiquidGlassCard elevated className="p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FF8C48]">
            <Sparkles className="h-3.5 w-3.5" /> {siteConfig.hours.display}
          </p>
          <p className="font-display text-xl font-bold text-[var(--text-primary)]">
            Order direct for fresh offers &amp; live kitchen tracking.
          </p>
        </div>
        <Link href="/menu">
          <LiquidButton variant="primary" size="md">
            Order Now
          </LiquidButton>
        </Link>
      </LiquidGlassCard>
    </div>
  );
}
