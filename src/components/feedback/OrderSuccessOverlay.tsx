"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Check, MapPinned, MessageCircle, ArrowRight } from "lucide-react";
import { APPLE_SPRING_SHEET } from "@/lib/motion";
import { formatPKR } from "@/lib/pricing";
import { siteConfig } from "@/config/site";
import { type CrustaOrder } from "@/store/useOrderStore";
import { LiquidGlassCard } from "@/components/glass/LiquidGlassCard";
import { LiquidButton } from "@/components/glass/LiquidButton";

interface OrderSuccessOverlayProps {
  order: CrustaOrder;
}

export function OrderSuccessOverlay({ order }: OrderSuccessOverlayProps) {
  const summaryLines = order.items
    .map((i) => `${i.quantity}x ${i.name}`)
    .join(", ");
  const waText = encodeURIComponent(
    `Hi Crusta! I just placed order ${order.orderId} for ${summaryLines} (Total: ${formatPKR(
      order.pricing.grandTotal
    )}) to ${order.delivery.area}, Karachi.`
  );
  const whatsappLink = `https://wa.me/923712190186?text=${waText}`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={APPLE_SPRING_SHEET}
      className="mx-auto max-w-xl py-8"
    >
      <LiquidGlassCard elevated className="p-6 sm:p-8 text-center space-y-6">
        {/* Apple Pay-style celebratory spring ring */}
        <div className="relative mx-auto flex h-24 w-24 items-center justify-center">
          <motion.span
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: [0.85, 1.15, 1], opacity: [0, 0.45, 0] }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            className="absolute inset-0 rounded-full border-2 border-emerald-400"
          />
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ ...APPLE_SPRING_SHEET, delay: 0.1 }}
            className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 text-white shadow-[0_12px_36px_rgba(16,185,129,0.5)]"
          >
            <Check className="h-10 w-10 stroke-[3]" />
          </motion.div>
        </div>

        <div className="space-y-2">
          <span className="inline-flex items-center rounded-full bg-emerald-500/18 border border-emerald-400/30 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300">
            Order Confirmed
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
            Smashed Fresh Soon, {order.customer.fullName.split(" ")[0]}!
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Order{" "}
            <span className="font-mono font-bold text-[#FF8C48]">
              {order.orderId}
            </span>{" "}
            is locked in for{" "}
            <span className="font-semibold text-[var(--text-primary)]">
              {order.delivery.area}, Karachi
            </span>
            . Estimated arrival in {siteConfig.pricing.deliveryEta}.
          </p>
        </div>

        {/* Receipt Summary */}
        <div className="liquid-glass rounded-2xl p-4 text-left space-y-2 text-xs">
          <div className="flex justify-between text-[var(--text-secondary)]">
            <span>Items</span>
            <span className="font-medium text-[var(--text-primary)] text-right max-w-[65%]">
              {summaryLines}
            </span>
          </div>
          <div className="flex justify-between text-[var(--text-secondary)]">
            <span>Payment</span>
            <span className="font-semibold text-[var(--text-primary)]">
              {order.payment.method === "cod"
                ? `Cash on Delivery${
                    order.payment.changeRequest
                      ? ` (Change for Rs. ${order.payment.changeRequest})`
                      : ""
                  }`
                : `Card ending •••• ${order.payment.cardLast4 ?? "4242"}`}
            </span>
          </div>
          <div className="flex justify-between text-[var(--text-secondary)]">
            <span>Included 15% GST</span>
            <span className="tabular-nums">
              {formatPKR(order.pricing.includedTax)}
            </span>
          </div>
          <div className="flex justify-between border-t border-[var(--divider)] pt-2 text-sm font-bold text-[var(--text-primary)]">
            <span>Total Paid / Due</span>
            <span className="text-[#FF8C48] tabular-nums">
              {formatPKR(order.pricing.grandTotal)}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href={`/track-order?id=${order.orderId}`} className="flex-1">
            <LiquidButton variant="primary" size="lg" className="w-full">
              <MapPinned className="h-4 w-4" />
              <span>Track Live Order</span>
              <ArrowRight className="h-4 w-4" />
            </LiquidButton>
          </Link>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1"
          >
            <LiquidButton variant="glass" size="lg" className="w-full">
              <MessageCircle className="h-4 w-4 text-emerald-400" />
              <span>Send via WhatsApp</span>
            </LiquidButton>
          </a>
        </div>
      </LiquidGlassCard>
    </motion.div>
  );
}
