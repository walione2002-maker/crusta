"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { MenuItem } from "@/data/menu";

export type GlassTheme = "dark" | "light";
export type AccountTab = "profile" | "addresses" | "orders" | "auth";

export interface DynamicIslandToast {
  id: number;
  title: string;
  subtitle: string;
  image?: string;
  totalAmount?: number;
}

interface UIStoreState {
  theme: GlassTheme;
  customizerItem: MenuItem | null;
  editingCartLineId: string | null;
  cartOpen: boolean;
  locationOpen: boolean;
  searchOpen: boolean;
  accountOpen: boolean;
  accountTab: AccountTab;
  drawerOpen: boolean;
  allCategoriesOpen: boolean;
  scrollLockCount: number;
  islandToast: DynamicIslandToast | null;

  setTheme: (theme: GlassTheme) => void;
  toggleTheme: () => void;
  openCustomizer: (item: MenuItem, editingCartLineId?: string | null) => void;
  closeCustomizer: () => void;
  setCartOpen: (open: boolean) => void;
  setLocationOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  openAccount: (tab?: AccountTab) => void;
  closeAccount: () => void;
  setDrawerOpen: (open: boolean) => void;
  setAllCategoriesOpen: (open: boolean) => void;
  pushScrollLock: () => void;
  popScrollLock: () => void;
  showIslandToast: (toast: Omit<DynamicIslandToast, "id">) => void;
  clearIslandToast: () => void;
}

export const useUIStore = create<UIStoreState>()(
  persist(
    (set, get) => ({
      theme: "dark",
      customizerItem: null,
      editingCartLineId: null,
      cartOpen: false,
      locationOpen: false,
      searchOpen: false,
      accountOpen: false,
      accountTab: "profile",
      drawerOpen: false,
      allCategoriesOpen: false,
      scrollLockCount: 0,
      islandToast: null,

      setTheme: (theme) => set({ theme }),
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === "dark" ? "light" : "dark" })),
      openCustomizer: (item, editingCartLineId = null) =>
        set({ customizerItem: item, editingCartLineId }),
      closeCustomizer: () =>
        set({ customizerItem: null, editingCartLineId: null }),
      setCartOpen: (open) => set({ cartOpen: open }),
      setLocationOpen: (open) => set({ locationOpen: open }),
      setSearchOpen: (open) => set({ searchOpen: open }),
      openAccount: (tab = "profile") =>
        set({ accountOpen: true, accountTab: tab }),
      closeAccount: () => set({ accountOpen: false }),
      setDrawerOpen: (open) => set({ drawerOpen: open }),
      setAllCategoriesOpen: (open) => set({ allCategoriesOpen: open }),
      pushScrollLock: () =>
        set((s) => ({ scrollLockCount: s.scrollLockCount + 1 })),
      popScrollLock: () =>
        set((s) => ({ scrollLockCount: Math.max(0, s.scrollLockCount - 1) })),
      showIslandToast: (toast) => {
        const id = Date.now();
        set({ islandToast: { ...toast, id } });
        setTimeout(() => {
          if (get().islandToast?.id === id) {
            set({ islandToast: null });
          }
        }, 3200);
      },
      clearIslandToast: () => set({ islandToast: null }),
    }),
    {
      name: "crusta-ui-theme-v1",
      partialize: (state) => ({ theme: state.theme }),
    }
  )
);
