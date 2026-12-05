"use client";

import React, { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { isValidPakPhone } from "@/lib/utils";
import { LiquidGlassCard } from "@/components/glass/LiquidGlassCard";
import { LiquidButton } from "@/components/glass/LiquidButton";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (!isValidPakPhone(phone)) {
      setError("Please enter a valid Pakistani mobile number (e.g. 03001234567).");
      return;
    }
    if (message.trim().length < 6) {
      setError("Please enter your message.");
      return;
    }
    setSent(true);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14 space-y-10">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF7A2F]">
          Karachi Kitchen Support
        </p>
        <h1 className="mt-1 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)]">
          We&apos;re Here To Help.
        </h1>
        <p className="mt-2 max-w-2xl text-sm sm:text-base text-[var(--text-secondary)]">
          Questions about your order, Karachi delivery coverage, or custom
          orders? Reach out directly or send us a message below.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        {/* Direct Info Cards */}
        <div className="lg:col-span-5 space-y-4">
          <LiquidGlassCard className="p-5 space-y-4">
            <div className="flex items-start gap-3">
              <Phone className="h-5 w-5 text-[#FF7A2F] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-[var(--text-muted)]">
                  Phone Line
                </p>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="font-display text-lg font-bold text-[var(--text-primary)] hover:text-[#FF8C48] tabular-nums"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="h-5 w-5 text-[#FF7A2F] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-[var(--text-muted)]">
                  Email
                </p>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-sm font-semibold text-[var(--text-primary)] hover:text-[#FF8C48]"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-[#FF7A2F] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-[var(--text-muted)]">
                  Kitchen Location
                </p>
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {siteConfig.contact.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 text-[#FF7A2F] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-[var(--text-muted)]">
                  Hours
                </p>
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {siteConfig.hours.display}
                </p>
              </div>
            </div>
          </LiquidGlassCard>

          <a
            href={siteConfig.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <LiquidGlassCard interactive className="p-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-400">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-base font-bold text-[var(--text-primary)]">
                    Chat on WhatsApp
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Direct support with our kitchen desk
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
                Open →
              </span>
            </LiquidGlassCard>
          </a>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7">
          <LiquidGlassCard elevated className="p-6 sm:p-8">
            {sent ? (
              <div className="py-8 text-center space-y-4">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
                <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  Message Received
                </h2>
                <p className="text-sm text-[var(--text-secondary)]">
                  Thank you, {name}. Our Karachi team will reach out to{" "}
                  <strong>{phone}</strong> shortly.
                </p>
                <LiquidButton
                  type="button"
                  variant="glass"
                  onClick={() => {
                    setSent(false);
                    setMessage("");
                  }}
                >
                  Send Another Message
                </LiquidButton>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  Send Us a Message
                </h2>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Saad Malik"
                      className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="03001234567"
                      className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                    Email (optional)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can Crusta help?"
                    className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                  />
                </div>

                {error && <p className="text-xs font-medium text-red-400">{error}</p>}

                <LiquidButton type="submit" variant="primary" size="lg">
                  <Send className="h-4 w-4" />
                  Send Message
                </LiquidButton>
              </form>
            )}
          </LiquidGlassCard>
        </div>
      </div>
    </div>
  );
}
