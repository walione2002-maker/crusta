"use client";

import React, { useEffect, useRef } from "react";
import Lenis from "lenis";
import { MotionConfig } from "motion/react";
import { useUIStore } from "@/store/useUIStore";

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const scrollLockCount = useUIStore((s) => s.scrollLockCount);
  const theme = useUIStore((s) => s.theme);

  // Sync theme attribute on root element cleanly
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // Initialize Lenis smooth scroll on fine-pointer desktop only (keep native 120Hz touch inertia on iOS/Android)
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isCoarseTouch = window.matchMedia("(pointer: coarse)").matches;
    if (reduced || isCoarseTouch) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis & lock body overflow when any sheet/drawer/modal is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (scrollLockCount > 0) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.body.style.overflow = "";
    }
  }, [scrollLockCount]);

  // Global Cmd+K / "/" search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditable =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        useUIStore.getState().setSearchOpen(true);
      } else if (e.key === "/" && !isEditable) {
        e.preventDefault();
        useUIStore.getState().setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isSheetOpen = scrollLockCount > 0;

  return (
    <MotionConfig reducedMotion="user">
      <div
        id="app-shell"
        className="relative min-h-screen transition-[transform,border-radius,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] origin-top"
        style={{
          transform: isSheetOpen ? "scale(0.975)" : "scale(1)",
          borderRadius: isSheetOpen ? "24px" : "0px",
          filter: isSheetOpen ? "brightness(0.88)" : "none",
        }}
      >
        {children}
      </div>
    </MotionConfig>
  );
}
