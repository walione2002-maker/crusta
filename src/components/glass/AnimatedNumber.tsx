"use client";

import { useEffect, useRef, useState } from "react";
import { animate } from "motion/react";

interface AnimatedNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  formatLocale?: boolean;
}

export function AnimatedNumber({
  value,
  prefix = "",
  suffix = "",
  className,
  formatLocale = true,
}: AnimatedNumberProps) {
  const [display, setDisplay] = useState<number>(value);
  const currentRef = useRef<number>(value);

  useEffect(() => {
    const startVal = currentRef.current;
    const controls = animate(startVal, value, {
      duration: 0.36,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        const rounded = Math.round(latest);
        currentRef.current = rounded;
        setDisplay(rounded);
      },
    });
    return () => controls.stop();
  }, [value]);

  const formatted = formatLocale
    ? display.toLocaleString("en-PK")
    : String(display);

  return (
    <span className={`tabular-nums ${className ?? ""}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
