"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, type HTMLMotionProps } from "motion/react";
import { APPLE_SPRING_SNAPPY } from "@/lib/motion";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "glass" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg";

interface LiquidButtonProps extends Omit<HTMLMotionProps<"button">, "ref"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  magnetic?: boolean;
  children: React.ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-b from-[#FF8C3E] via-[#FF7A2F] to-[#EA5B12] text-white font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_12px_30px_-8px_rgba(255,107,26,0.55)] hover:brightness-105 btn-specular-sweep",
  glass:
    "liquid-glass-pill text-[var(--text-primary)] font-medium hover:bg-white/15 [data-theme='light']:hover:bg-black/10",
  ghost:
    "bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/8",
  danger:
    "bg-gradient-to-b from-red-500 to-red-600 text-white font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_10px_24px_-8px_rgba(220,38,38,0.5)]",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-[38px] px-4 py-2 text-xs",
  md: "min-h-[44px] px-5 py-2.5 text-sm",
  lg: "min-h-[52px] px-7 py-3.5 text-base",
};

export function LiquidButton({
  variant = "primary",
  size = "md",
  magnetic = false,
  className,
  children,
  onMouseMove,
  onMouseLeave,
  disabled,
  ...props
}: LiquidButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 320, damping: 24 });
  const springY = useSpring(rawY, { stiffness: 320, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    onMouseMove?.(e);
    if (!magnetic || disabled) return;
    if (
      typeof window !== "undefined" &&
      (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        window.matchMedia("(pointer: coarse)").matches)
    ) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = ((e.clientX - (rect.left + rect.width / 2)) / rect.width) * 10;
    const dy = ((e.clientY - (rect.top + rect.height / 2)) / rect.height) * 8;
    rawX.set(Math.max(-6, Math.min(6, dx)));
    rawY.set(Math.max(-5, Math.min(5, dy)));
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    onMouseLeave?.(e);
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.button
      ref={ref}
      whileTap={disabled ? undefined : { scale: 0.96 }}
      transition={APPLE_SPRING_SNAPPY}
      style={magnetic ? { x: springX, y: springY } : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      disabled={disabled}
      className={cn(
        "relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full select-none transition-colors duration-200 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
      {...props}
    >
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  );
}
