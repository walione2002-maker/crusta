"use client";

import React, { useState } from "react";
import {
  MessageSquareWarning,
  Mic,
  MessageSquare,
  Upload,
  CheckCircle2,
  Clock,
  Phone,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn, isValidPakPhone } from "@/lib/utils";
import { useOrderStore, type ComplaintTicket } from "@/store/useOrderStore";
import { LiquidGlassCard } from "@/components/glass/LiquidGlassCard";
import { LiquidButton } from "@/components/glass/LiquidButton";

const ISSUE_CATEGORIES = [
  "Missing or Wrong Item",
  "Temperature / Packaging Quality",
  "Late Delivery",
  "Payment or Billing Question",
  "General Feedback",
] as const;

export default function SubmitComplaintPage() {
  const submitComplaint = useOrderStore((s) => s.submitComplaint);

  const [mode, setMode] = useState<"message" | "voice">("message");
  const [orderId, setOrderId] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState<string>(ISSUE_CATEGORIES[0]);
  const [message, setMessage] = useState("");
  const [attachmentName, setAttachmentName] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [ticket, setTicket] = useState<ComplaintTicket | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAttachmentName(file.name);
    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = () => setPreviewUrl(String(reader.result));
      reader.readAsDataURL(file);
    } else {
      setPreviewUrl(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!isValidPakPhone(phone)) {
      setError("Please enter a valid Pakistani mobile number (e.g. 03001234567).");
      return;
    }
    if (message.trim().length < 8) {
      setError("Please describe your issue in a little more detail.");
      return;
    }

    const created = submitComplaint({
      orderId: orderId.trim() || undefined,
      name: name.trim(),
      phone: phone.trim(),
      city: siteConfig.contact.city,
      mode,
      category,
      message: message.trim(),
      attachmentName: attachmentName || undefined,
    });
    setTicket(created);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-14 space-y-8">
      <div className="space-y-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/18 border border-emerald-400/35 px-3.5 py-1 text-xs font-bold text-emerald-300">
          <Clock className="h-3.5 w-3.5" />
          We reply within 24 hours
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)]">
          Submit Your Complaint
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)]">
          From Complaint to Care — share your experience with our Karachi team
          and we will resolve it within 24 hours.
        </p>
      </div>

      {ticket ? (
        <LiquidGlassCard elevated className="p-8 text-center space-y-5">
          <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
          <div className="space-y-1.5">
            <p className="font-mono text-sm font-bold text-[#FF8C48]">
              Ticket {ticket.ticketId}
            </p>
            <h2 className="font-display text-2xl font-extrabold text-[var(--text-primary)]">
              Complaint Logged — We Reply Within 24 Hours
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Thank you, {ticket.name}. Our Karachi kitchen care lead will reach
              you on <strong>{ticket.phone}</strong>.
            </p>
          </div>
          <LiquidButton
            type="button"
            variant="glass"
            onClick={() => {
              setTicket(null);
              setMessage("");
              setOrderId("");
              setAttachmentName("");
              setPreviewUrl(null);
            }}
          >
            Submit Another Report
          </LiquidButton>
        </LiquidGlassCard>
      ) : (
        <LiquidGlassCard elevated className="p-6 sm:p-8 space-y-6">
          {/* Feedback Mode Toggle */}
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Feedback Mode
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setMode("message")}
                className={cn(
                  "flex items-center gap-2.5 rounded-2xl border p-3.5 text-left text-xs font-semibold transition cursor-pointer",
                  mode === "message"
                    ? "border-[#FF7A2F] bg-[#FF7A2F]/18 text-[var(--text-primary)]"
                    : "border-[var(--divider)] bg-white/[0.03] text-[var(--text-secondary)]"
                )}
              >
                <MessageSquare className="h-4 w-4 text-[#FF7A2F]" />
                <div>
                  <p>Written Message</p>
                  <p className="text-[11px] font-normal text-[var(--text-muted)]">
                    Detailed complaint note
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setMode("voice")}
                className={cn(
                  "flex items-center gap-2.5 rounded-2xl border p-3.5 text-left text-xs font-semibold transition cursor-pointer",
                  mode === "voice"
                    ? "border-[#FF7A2F] bg-[#FF7A2F]/18 text-[var(--text-primary)]"
                    : "border-[var(--divider)] bg-white/[0.03] text-[var(--text-secondary)]"
                )}
              >
                <Mic className="h-4 w-4 text-[#FF7A2F]" />
                <div>
                  <p>Callback / Voice Note</p>
                  <p className="text-[11px] font-normal text-[var(--text-muted)]">
                    Request direct phone follow-up
                  </p>
                </div>
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                  Order ID (optional)
                </label>
                <input
                  type="text"
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  placeholder="CRS-2612-8492"
                  className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                  Issue Category *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                >
                  {ISSUE_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                  Your Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Bilal Ahmed"
                  className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                  Mobile Number *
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
                {mode === "voice"
                  ? "Describe Your Voice Callback Summary *"
                  : "Detailed Message *"}
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us what happened so our Karachi team can make it right..."
                className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
              />
            </div>

            {/* Optional Image Attachment Preview */}
            <div className="space-y-2">
              <label className="inline-flex items-center gap-2 rounded-full liquid-glass-pill px-4 py-2 text-xs font-semibold text-[var(--text-primary)] cursor-pointer">
                <Upload className="h-3.5 w-3.5 text-[#FF7A2F]" />
                <span>
                  {attachmentName
                    ? `Attached: ${attachmentName}`
                    : "Attach Photo (optional)"}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>

              {previewUrl && (
                <div className="mt-2 overflow-hidden rounded-2xl border border-[var(--divider)] max-w-xs">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={previewUrl}
                    alt="Complaint attachment preview"
                    className="h-32 w-full object-cover"
                  />
                </div>
              )}
            </div>

            {error && <p className="text-xs font-medium text-red-400">{error}</p>}

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-2">
              <LiquidButton type="submit" variant="primary" size="lg">
                <MessageSquareWarning className="h-4 w-4" />
                Submit Complaint
              </LiquidButton>

              <a
                href={siteConfig.contact.phoneHref}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <Phone className="h-3.5 w-3.5 text-[#FF7A2F]" />
                Urgent? Call {siteConfig.contact.phoneDisplay}
              </a>
            </div>
          </form>
        </LiquidGlassCard>
      )}
    </div>
  );
}
