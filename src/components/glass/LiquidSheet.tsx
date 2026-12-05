"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { APPLE_SPRING_SHEET, sheetBackdropVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/store/useUIStore";

type SheetPresentation = "modal" | "drawer-right" | "drawer-left" | "bottom";

interface LiquidSheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  presentation?: SheetPresentation;
  maxWidthClass?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  hideHeader?: boolean;
}

export function LiquidSheet({
  open,
  onClose,
  title,
  subtitle,
  presentation = "modal",
  maxWidthClass = "max-w-2xl",
  children,
  footer,
  hideHeader = false,
}: LiquidSheetProps) {
  const pushScrollLock = useUIStore((s) => s.pushScrollLock);
  const popScrollLock = useUIStore((s) => s.popScrollLock);

  useEffect(() => {
    if (!open) return;
    pushScrollLock();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      popScrollLock();
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose, pushScrollLock, popScrollLock]);

  const panelMotion =
    presentation === "drawer-right"
      ? {
          initial: { x: "100%", opacity: 0.9 },
          animate: { x: 0, opacity: 1 },
          exit: { x: "100%", opacity: 0.9 },
        }
      : presentation === "drawer-left"
        ? {
            initial: { x: "-100%", opacity: 0.9 },
            animate: { x: 0, opacity: 1 },
            exit: { x: "-100%", opacity: 0.9 },
          }
        : presentation === "bottom"
          ? {
              initial: { y: "100%", opacity: 0.8 },
              animate: { y: 0, opacity: 1 },
              exit: { y: "100%", opacity: 0.8 },
            }
          : {
              initial: { y: 36, scale: 0.96, opacity: 0 },
              animate: { y: 0, scale: 1, opacity: 1 },
              exit: { y: 24, scale: 0.96, opacity: 0 },
            };

  return (
    <AnimatePresence>
      {open && (
        <div
          className={cn(
            "fixed inset-0 z-50 flex",
            presentation === "drawer-right" && "justify-end",
            presentation === "drawer-left" && "justify-start",
            presentation === "bottom" && "items-end justify-center",
            presentation === "modal" && "items-end sm:items-center justify-center sm:p-4"
          )}
          role="dialog"
          aria-modal="true"
          aria-label={title ?? "Panel"}
        >
          {/* Dimmed + blurred backdrop */}
          <motion.div
            variants={sheetBackdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
            className="fixed inset-0 bg-black/65 backdrop-blur-md"
          />

          {/* Glass panel */}
          <motion.div
            {...panelMotion}
            transition={APPLE_SPRING_SHEET}
            data-lenis-prevent
            className={cn(
              "relative z-10 flex flex-col liquid-glass-elevated overflow-hidden",
              presentation === "drawer-right" &&
                "h-[100dvh] w-full max-w-[440px] rounded-none sm:rounded-l-[30px]",
              presentation === "drawer-left" &&
                "h-[100dvh] w-full max-w-[390px] rounded-none sm:rounded-r-[30px]",
              presentation === "bottom" &&
                "w-full max-w-3xl max-h-[88dvh] rounded-t-[30px]",
              presentation === "modal" &&
                cn(
                  "w-full max-h-[92dvh] sm:max-h-[88dvh] rounded-t-[30px] sm:rounded-[30px]",
                  maxWidthClass
                )
            )}
          >
            {/* iOS grabber indicator on mobile modal / bottom sheet */}
            {(presentation === "modal" || presentation === "bottom") && (
              <div className="flex justify-center pt-2.5 pb-1 sm:hidden">
                <span className="h-1.5 w-11 rounded-full bg-white/25 [data-theme='light']:bg-black/20" />
              </div>
            )}

            {!hideHeader && (
              <div className="flex items-start justify-between gap-4 border-b border-[var(--divider)] px-5 py-4 sm:px-6">
                <div className="min-w-0">
                  {title && (
                    <h2 className="font-display text-lg sm:text-xl font-bold tracking-tight text-[var(--text-primary)]">
                      {title}
                    </h2>
                  )}
                  {subtitle && (
                    <p className="mt-0.5 text-xs sm:text-sm text-[var(--text-secondary)]">
                      {subtitle}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full liquid-glass-pill text-[var(--text-primary)] transition hover:scale-105 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto overscroll-y-contain px-5 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-6"
            >
              {children}
            </div>

            {footer && (
              <div className="border-t border-[var(--divider)] bg-black/20 [data-theme='light']:bg-white/60 px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6 backdrop-blur-xl">
                {footer}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
