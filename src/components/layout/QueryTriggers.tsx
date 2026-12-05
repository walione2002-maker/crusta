"use client";

import { useEffect } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useUIStore } from "@/store/useUIStore";

export function QueryTriggers() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const cartParam = searchParams.get("cart");
    const authParam = searchParams.get("auth");

    if (cartParam === "open") {
      useUIStore.getState().setCartOpen(true);
      router.replace(pathname, { scroll: false });
    } else if (authParam === "login" || authParam === "signup") {
      useUIStore.getState().openAccount("auth");
      router.replace(pathname, { scroll: false });
    }
  }, [searchParams, router, pathname]);

  return null;
}
