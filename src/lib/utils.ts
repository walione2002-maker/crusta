import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { siteConfig } from "@/config/site";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface KitchenStatus {
  isOpen: boolean;
  label: string;
  pktTimeFormatted: string;
}

export function getKarachiKitchenStatus(now: Date = new Date()): KitchenStatus {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: siteConfig.hours.timezone,
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(now);

  const hourPart = Number(parts.find((p) => p.type === "hour")?.value ?? 12);
  const minutePart = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  const normalizedHour = hourPart === 24 ? 0 : hourPart;

  const currentMinutes = normalizedHour * 60 + minutePart;
  const openMinutes =
    siteConfig.hours.openHour24 * 60 + siteConfig.hours.openMinute;
  const closeMinutes =
    siteConfig.hours.closeHour24 * 60 + siteConfig.hours.closeMinute;

  const isOpen =
    openMinutes <= closeMinutes
      ? currentMinutes >= openMinutes && currentMinutes < closeMinutes
      : currentMinutes >= openMinutes || currentMinutes < closeMinutes;

  const pktTimeFormatted = new Intl.DateTimeFormat("en-US", {
    timeZone: siteConfig.hours.timezone,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(now);

  return {
    isOpen,
    label: isOpen ? "Open Now" : "Opens at 12:00 PM PKT",
    pktTimeFormatted: `${pktTimeFormatted} PKT`,
  };
}

export function generateOrderId(): string {
  const now = new Date();
  const yr = String(now.getFullYear()).slice(-2);
  const mo = String(now.getMonth() + 1).padStart(2, "0");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `CRS-${yr}${mo}-${rand}`;
}

export function generateTicketId(): string {
  const rand = Math.floor(10000 + Math.random() * 90000);
  return `CARE-${rand}`;
}

export function normalizePakPhone(phone: string): string {
  return phone.replace(/[^\d+]/g, "");
}

export function isValidPakPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  // Supports 03XXXXXXXXX (11 digits), 923XXXXXXXXX (12 digits), 3XXXXXXXXX (10 digits)
  return (
    /^03\d{9}$/.test(digits) ||
    /^923\d{9}$/.test(digits) ||
    /^3\d{9}$/.test(digits)
  );
}
