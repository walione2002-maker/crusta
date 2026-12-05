"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface LocationStoreState {
  city: string;
  area: string | null;
  coordinates: { lat: number; lng: number } | null;
  hasHydrated: boolean;

  setHasHydrated: (hydrated: boolean) => void;
  setArea: (area: string) => void;
  setCoordinates: (coords: { lat: number; lng: number } | null) => void;
  clearArea: () => void;
}

export const useLocationStore = create<LocationStoreState>()(
  persist(
    (set) => ({
      city: "Karachi",
      area: null,
      coordinates: null,
      hasHydrated: false,

      setHasHydrated: (hydrated) => set({ hasHydrated: hydrated }),
      setArea: (area) => set({ area, city: "Karachi" }),
      setCoordinates: (coordinates) => set({ coordinates }),
      clearArea: () => set({ area: null, coordinates: null }),
    }),
    {
      name: "crusta-location-v1",
      partialize: (state) => ({
        city: state.city,
        area: state.area,
        coordinates: state.coordinates,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
