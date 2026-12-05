"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  User,
  MapPin,
  Clock,
  LogOut,
  Plus,
  Trash2,
  RotateCcw,
  ArrowRight,
} from "lucide-react";
import { POPULAR_KARACHI_AREAS } from "@/data/locations";
import { formatPKR } from "@/lib/pricing";
import { cn, isValidPakPhone } from "@/lib/utils";
import { useOrderStore, ORDER_STAGES } from "@/store/useOrderStore";
import { useCartStore } from "@/store/useCartStore";
import { useLocationStore } from "@/store/useLocationStore";
import { useUIStore, type AccountTab } from "@/store/useUIStore";
import { LiquidSheet } from "@/components/glass/LiquidSheet";
import { LiquidButton } from "@/components/glass/LiquidButton";

export function AccountModal() {
  const open = useUIStore((s) => s.accountOpen);
  const accountTab = useUIStore((s) => s.accountTab);
  const closeAccount = useUIStore((s) => s.closeAccount);
  const openAccount = useUIStore((s) => s.openAccount);
  const setCartOpen = useUIStore((s) => s.setCartOpen);
  const showIslandToast = useUIStore((s) => s.showIslandToast);

  const user = useOrderStore((s) => s.user);
  const orders = useOrderStore((s) => s.orders);
  const savedAddresses = useOrderStore((s) => s.savedAddresses);
  const loginUser = useOrderStore((s) => s.loginUser);
  const registerUser = useOrderStore((s) => s.registerUser);
  const logoutUser = useOrderStore((s) => s.logoutUser);
  const addSavedAddress = useOrderStore((s) => s.addSavedAddress);
  const removeSavedAddress = useOrderStore((s) => s.removeSavedAddress);

  const addItem = useCartStore((s) => s.addItem);
  const setArea = useLocationStore((s) => s.setArea);

  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);

  const [addrLabel, setAddrLabel] = useState<"Home" | "Office" | "University" | "Other">("Home");
  const [addrArea, setAddrArea] = useState<string>("Clifton");
  const [addrStreet, setAddrStreet] = useState("");
  const [addrLandmark, setAddrLandmark] = useState("");

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (authMode === "signup") {
      if (!name.trim() || !isValidPakPhone(phone) || !email.includes("@")) {
        setAuthError("Enter your name, a valid Pakistani phone (03XXXXXXXXX), and email.");
        return;
      }
      registerUser({ name, phone, email });
    } else {
      if (!email.trim() || password.length < 4) {
        setAuthError("Enter your email/phone and password (min 4 characters).");
        return;
      }
      loginUser(email);
    }
    openAccount("profile");
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addrStreet.trim()) return;
    addSavedAddress({
      label: addrLabel,
      area: addrArea,
      address: addrStreet.trim(),
      landmark: addrLandmark.trim() || undefined,
    });
    setAddrStreet("");
    setAddrLandmark("");
  };

  const handleReorder = (orderId: string) => {
    const order = orders.find((o) => o.orderId === orderId);
    if (!order) return;
    for (const item of order.items) {
      addItem({
        menuItemId: item.menuItemId,
        name: item.name,
        image: item.image,
        basePrice: item.basePrice,
        quantity: item.quantity,
        addons: item.addons,
        specialInstructions: item.specialInstructions,
        customSummary: item.customSummary,
      });
    }
    closeAccount();
    setCartOpen(true);
    showIslandToast({
      title: `Reordered ${order.orderId}`,
      subtitle: `${order.items.length} item${order.items.length > 1 ? "s" : ""} added to bag`,
    });
  };

  const tabs: { id: AccountTab; label: string }[] = user
    ? [
        { id: "profile", label: "Profile" },
        { id: "addresses", label: "Addresses" },
        { id: "orders", label: `Orders (${orders.length})` },
      ]
    : [
        { id: "auth", label: "Sign In" },
        { id: "addresses", label: "Saved Zones" },
        { id: "orders", label: `Orders (${orders.length})` },
      ];

  return (
    <LiquidSheet
      open={open}
      onClose={closeAccount}
      title={user ? `Welcome, ${user.name}` : "Your Crusta Account"}
      subtitle="Manage saved Karachi addresses, orders & 1-click reorder"
      maxWidthClass="max-w-xl"
    >
      <div className="space-y-5">
        {/* Glass Tab Bar */}
        <div className="flex gap-1.5 rounded-full bg-white/5 [data-theme='light']:bg-black/5 p-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => openAccount(t.id)}
              className={cn(
                "flex-1 rounded-full py-2 text-xs font-semibold transition cursor-pointer",
                accountTab === t.id
                  ? "bg-[#FF7A2F] text-white shadow"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Auth Tab */}
        {(accountTab === "auth" || (accountTab === "profile" && !user)) && (
          <form onSubmit={handleAuthSubmit} className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                {authMode === "login" ? "Login to Crusta" : "Create Crusta Account"}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setAuthMode(authMode === "login" ? "signup" : "login");
                  setAuthError(null);
                }}
                className="text-xs font-semibold text-[#FF8C48] hover:underline cursor-pointer"
              >
                {authMode === "login" ? "Need an account? Sign Up" : "Have an account? Login"}
              </button>
            </div>

            {authMode === "signup" && (
              <>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Zainab Raza"
                    className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                    Pakistani Mobile Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="03001234567"
                    className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                  />
                </div>
              </>
            )}

            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                {authMode === "login" ? "Email or Mobile Number" : "Email Address"}
              </label>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
              />
            </div>

            {authError && (
              <p className="text-xs font-medium text-red-400">{authError}</p>
            )}

            <LiquidButton type="submit" variant="primary" size="md" className="w-full">
              {authMode === "login" ? "Sign In" : "Create Account"}
            </LiquidButton>
          </form>
        )}

        {/* Profile Tab */}
        {accountTab === "profile" && user && (
          <div className="liquid-glass rounded-2xl p-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FF7A2F]/20 text-[#FF8C48]">
                <User className="h-6 w-6" />
              </div>
              <div>
                <p className="font-display text-base font-bold text-[var(--text-primary)]">
                  {user.name}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {user.phone} · {user.email}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[var(--divider)] pt-4">
              <span className="text-xs text-[var(--text-secondary)]">
                {orders.length} saved order{orders.length === 1 ? "" : "s"}
              </span>
              <LiquidButton
                type="button"
                variant="glass"
                size="sm"
                onClick={() => {
                  logoutUser();
                  openAccount("auth");
                }}
              >
                <LogOut className="h-3.5 w-3.5" /> Sign Out
              </LiquidButton>
            </div>
          </div>
        )}

        {/* Saved Addresses Tab */}
        {accountTab === "addresses" && (
          <div className="space-y-4">
            <div className="space-y-2.5">
              {savedAddresses.map((addr) => (
                <div
                  key={addr.id}
                  className="liquid-glass flex items-center justify-between gap-3 rounded-2xl p-3.5"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-[#FF7A2F]/20 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#FF8C48]">
                        {addr.label}
                      </span>
                      <span className="text-xs font-semibold text-[var(--text-primary)]">
                        {addr.area}, Karachi
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[var(--text-secondary)] truncate">
                      {addr.address}
                      {addr.landmark ? ` · ${addr.landmark}` : ""}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setArea(addr.area);
                        closeAccount();
                        showIslandToast({
                          title: `Delivery set to ${addr.label}`,
                          subtitle: `${addr.area}, Karachi`,
                        });
                      }}
                      className="liquid-glass-pill rounded-full px-3 py-1 text-[11px] font-semibold text-[var(--text-primary)] hover:border-[#FF7A2F]/50 cursor-pointer"
                    >
                      Use
                    </button>
                    <button
                      type="button"
                      onClick={() => removeSavedAddress(addr.id)}
                      aria-label="Delete saved address"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-red-400 hover:bg-red-500/15 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <form
              onSubmit={handleAddAddress}
              className="liquid-glass rounded-2xl p-4 space-y-3"
            >
              <p className="text-xs font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#FF7A2F]" />
                Save New Karachi Address
              </p>

              <div className="grid grid-cols-2 gap-2.5">
                <select
                  value={addrLabel}
                  onChange={(e) =>
                    setAddrLabel(e.target.value as "Home" | "Office" | "University" | "Other")
                  }
                  className="glass-input rounded-xl px-3 py-2 text-xs"
                >
                  <option value="Home">Home</option>
                  <option value="Office">Office</option>
                  <option value="University">University</option>
                  <option value="Other">Other</option>
                </select>
                <select
                  value={addrArea}
                  onChange={(e) => setAddrArea(e.target.value)}
                  className="glass-input rounded-xl px-3 py-2 text-xs"
                >
                  {POPULAR_KARACHI_AREAS.map((hub) => (
                    <option key={hub} value={hub}>
                      {hub}
                    </option>
                  ))}
                </select>
              </div>

              <input
                type="text"
                value={addrStreet}
                onChange={(e) => setAddrStreet(e.target.value)}
                placeholder="House / Flat, Street & Block"
                className="glass-input w-full rounded-xl px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={addrLandmark}
                onChange={(e) => setAddrLandmark(e.target.value)}
                placeholder="Nearest landmark (optional)"
                className="glass-input w-full rounded-xl px-3 py-2 text-xs"
              />
              <LiquidButton type="submit" variant="glass" size="sm">
                <Plus className="h-3.5 w-3.5" /> Save Address
              </LiquidButton>
            </form>
          </div>
        )}

        {/* Order History Tab */}
        {accountTab === "orders" && (
          <div className="space-y-3">
            {orders.length === 0 ? (
              <div className="liquid-glass rounded-2xl p-8 text-center space-y-3">
                <Clock className="mx-auto h-7 w-7 text-[#FF7A2F]" />
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  No orders yet on this device
                </p>
                <Link
                  href="/track-order"
                  onClick={closeAccount}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF8C48] hover:underline"
                >
                  Open Live Order Tracker <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ) : (
              orders.map((ord) => (
                <div
                  key={ord.orderId}
                  className="liquid-glass rounded-2xl p-4 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                        {ord.orderId}
                      </p>
                      <p className="text-xs text-[var(--text-secondary)]">
                        {ord.delivery.area} · {ORDER_STAGES[ord.stage].title}
                      </p>
                    </div>
                    <span className="font-display text-sm font-extrabold text-[#FF8C48] tabular-nums">
                      {formatPKR(ord.pricing.grandTotal)}
                    </span>
                  </div>

                  <p className="text-xs text-[var(--text-muted)]">
                    {ord.items.map((i) => `${i.quantity}× ${i.name}`).join(", ")}
                  </p>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <Link
                      href={`/track-order?id=${ord.orderId}`}
                      onClick={closeAccount}
                      className="text-xs font-semibold text-[var(--text-primary)] hover:text-[#FF8C48] transition"
                    >
                      Track Order →
                    </Link>
                    <LiquidButton
                      type="button"
                      variant="glass"
                      size="sm"
                      onClick={() => handleReorder(ord.orderId)}
                    >
                      <RotateCcw className="h-3.5 w-3.5 text-[#FF7A2F]" />
                      Reorder
                    </LiquidButton>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </LiquidSheet>
  );
}
