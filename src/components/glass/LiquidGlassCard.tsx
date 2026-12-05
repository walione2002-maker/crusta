"use client";

import React, { useRef } from "react";
import { cn } from "@/lib/utils";

interface LiquidGlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  elevated?: boolean;
  interactive?: boolean;
  enableTilt?: boolean;
  caustic?: boolean;
}

export function LiquidGlassCard({
  children,
  className,
  elevated = false,
  interactive = false,
  enableTilt = false,
  caustic = true,
  onMouseMove,
  onMouseLeave,
  ...props
}: LiquidGlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    onMouseMove?.(e);
    if (!caustic && !enableTilt) return;
    if (
      typeof window !== "undefined" &&
      (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        window.matchMedia("(pointer: coarse)").matches)
    ) {
      return;
    }

    const clientX = e.clientX;
    const clientY = e.clientY;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    rafRef.current = requestAnimationFrame(() => {
      const el = cardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      el.style.setProperty("--mouse-x", `${x}px`);
      el.style.setProperty("--mouse-y", `${y}px`);
      el.style.setProperty("--caustic-opacity", "1");

      if (enableTilt && rect.width > 0 && rect.height > 0) {
        const px = (x / rect.width - 0.5) * 2;
        const py = (y / rect.height - 0.5) * 2;
        const rotY = px * 3.8;
        const rotX = -py * 3.8;
        el.style.transform = `perspective(950px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translate3d(0, -2px, 0)`;
      }
    });
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    onMouseLeave?.(e);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--caustic-opacity", "0");
    if (enableTilt) {
      el.style.transform =
        "perspective(950px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)";
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "relative overflow-hidden rounded-[28px] transition-[transform,border-color,box-shadow] duration-300 ease-out",
        elevated ? "liquid-glass-elevated" : "liquid-glass",
        interactive &&
          "cursor-pointer hover:border-white/25 [data-theme='light']:hover:border-black/20",
        className
      )}
      style={{
        willChange: enableTilt ? "transform" : undefined,
      }}
      {...props}
    >
      {children}
      {caustic && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: "var(--caustic-opacity, 0)",
            background:
              "radial-gradient(420px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), var(--glass-caustic), transparent 58%)",
          }}
        />
      )}
    </div>
  );
}
