"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLineItem } from "./useCartStore";
import type { OrderPricingBreakdown } from "@/lib/pricing";
import { generateOrderId, generateTicketId } from "@/lib/utils";

export type OrderStage = 0 | 1 | 2 | 3 | 4;

export const ORDER_STAGES = [
  {
    stage: 0 as OrderStage,
    title: "Order Placed",
    description: "Received at Crusta Kitchen, Karachi.",
  },
  {
    stage: 1 as OrderStage,
    title: "Smashed & Seared Fresh",
    description: "Patties smashed to lacy edges & crispy layers fired hot.",
  },
  {
    stage: 2 as OrderStage,
    title: "Quality Checked & Packed Hot",
    description: "Sealed in thermal Crusta wrap to lock in crunch.",
  },
  {
    stage: 3 as OrderStage,
    title: "Rider En Route",
    description: "Dispatched from Main food street toward your Karachi zone.",
  },
  {
    stage: 4 as OrderStage,
    title: "Delivered — Enjoy the Crust",
    description: "Delivered hot to your door. Every bite has crust.",
  },
] as const;

export interface CrustaOrder {
  orderId: string;
  createdAt: string;
  stage: OrderStage;
  etaMinutes: number;
  customer: {
    title?: string;
    fullName: string;
    phone: string;
    alternatePhone?: string;
    email?: string;
  };
  delivery: {
    city: string;
    area: string;
    address: string;
    landmark?: string;
    instructions?: string;
  };
  payment: {
    method: "cod" | "card";
    changeRequest?: string;
    cardLast4?: string;
  };
  gift?: {
    enabled: boolean;
    recipientName?: string;
    recipientPhone?: string;
    message?: string;
  };
  items: CartLineItem[];
  pricing: OrderPricingBreakdown;
}

export interface SavedAddress {
  id: string;
  label: "Home" | "Office" | "University" | "Other";
  area: string;
  address: string;
  landmark?: string;
}

export interface CrustaUser {
  id: string;
  name: string;
  phone: string;
  email: string;
}

export interface ComplaintTicket {
  ticketId: string;
  createdAt: string;
  orderId?: string;
  name: string;
  phone: string;
  city: string;
  mode: "message" | "voice";
  category: string;
  message: string;
  attachmentName?: string;
}

interface OrderStoreState {
  orders: CrustaOrder[];
  activeOrderId: string | null;
  user: CrustaUser | null;
  savedAddresses: SavedAddress[];
  complaints: ComplaintTicket[];
  hasHydrated: boolean;

  setHasHydrated: (hydrated: boolean) => void;
  placeOrder: (
    payload: Omit<CrustaOrder, "orderId" | "createdAt" | "stage" | "etaMinutes">
  ) => CrustaOrder;
  setActiveOrderId: (orderId: string | null) => void;
  advanceOrderStage: (orderId: string) => void;
  setOrderStage: (orderId: string, stage: OrderStage) => void;
  loadDemoOrder: (area?: string) => CrustaOrder;
  loginUser: (emailOrPhone: string, name?: string) => void;
  registerUser: (payload: { name: string; phone: string; email: string }) => void;
  logoutUser: () => void;
  addSavedAddress: (addr: Omit<SavedAddress, "id">) => void;
  removeSavedAddress: (id: string) => void;
  submitComplaint: (
    payload: Omit<ComplaintTicket, "ticketId" | "createdAt">
  ) => ComplaintTicket;
}

export const useOrderStore = create<OrderStoreState>()(
  persist(
    (set, get) => ({
      orders: [],
      activeOrderId: null,
      user: null,
      savedAddresses: [
        {
          id: "addr-clifton-sample",
          label: "Home",
          area: "Clifton",
          address: "Block 4, Marine Promenade Apartment 6B",
          landmark: "Near Boat Basin",
        },
      ],
      complaints: [],
      hasHydrated: false,

      setHasHydrated: (hydrated) => set({ hasHydrated: hydrated }),

      placeOrder: (payload) => {
        const order: CrustaOrder = {
          ...payload,
          orderId: generateOrderId(),
          createdAt: new Date().toISOString(),
          stage: 0,
          etaMinutes: 35,
        };
        set({
          orders: [order, ...get().orders],
          activeOrderId: order.orderId,
        });
        return order;
      },

      setActiveOrderId: (orderId) => set({ activeOrderId: orderId }),

      advanceOrderStage: (orderId) => {
        set({
          orders: get().orders.map((o) => {
            if (o.orderId !== orderId) return o;
            const nextStage = Math.min(4, o.stage + 1) as OrderStage;
            const etaMap: Record<OrderStage, number> = {
              0: 35,
              1: 28,
              2: 18,
              3: 9,
              4: 0,
            };
            return { ...o, stage: nextStage, etaMinutes: etaMap[nextStage] };
          }),
        });
      },

      setOrderStage: (orderId, stage) => {
        const etaMap: Record<OrderStage, number> = {
          0: 35,
          1: 28,
          2: 18,
          3: 9,
          4: 0,
        };
        set({
          orders: get().orders.map((o) =>
            o.orderId === orderId
              ? { ...o, stage, etaMinutes: etaMap[stage] }
              : o
          ),
        });
      },

      loadDemoOrder: (area = "Clifton") => {
        const existingDemo = get().orders.find(
          (o) => o.orderId === "CRS-2612-8492"
        );
        if (existingDemo) {
          set({ activeOrderId: existingDemo.orderId });
          return existingDemo;
        }
        const demo: CrustaOrder = {
          orderId: "CRS-2612-8492",
          createdAt: new Date().toISOString(),
          stage: 1,
          etaMinutes: 28,
          customer: {
            title: "Mr",
            fullName: "Ayaan Siddiqui",
            phone: "03001234567",
            email: "ayaan@example.com",
          },
          delivery: {
            city: "Karachi",
            area,
            address: "Street 9, Block 4, Clifton",
            landmark: "Near Teen Talwar",
            instructions: "Ring doorbell once",
          },
          payment: {
            method: "cod",
            changeRequest: "5000",
          },
          items: [
            {
              cartLineId: "demo-1",
              menuItemId: "classic-smash",
              name: "Classic Smash",
              image: "/images/menu/classic-smash.jpg",
              basePrice: 460,
              quantity: 1,
              addons: [
                {
                  groupId: "make-it-bigger",
                  groupTitle: "Make It Bigger",
                  optionId: "extra-cheese-slice",
                  name: "Extra Cheese Slice",
                  price: 70,
                  quantity: 1,
                },
                {
                  groupId: "make-it-a-meal",
                  groupTitle: "Make It a Meal",
                  optionId: "masala-fries",
                  name: "Masala Fries",
                  price: 180,
                  quantity: 1,
                },
              ],
            },
            {
              cartLineId: "demo-2",
              menuItemId: "crusta-zing",
              name: "Crusta Zing",
              image: "/images/menu/crusta-zing.jpg",
              basePrice: 410,
              quantity: 1,
              addons: [],
            },
          ],
          pricing: {
            subtotal: 1120,
            includedTax: 146,
            discount: 0,
            deliveryFee: 100,
            grandTotal: 1220,
            appliedCoupon: null,
          },
        };
        set({
          orders: [demo, ...get().orders],
          activeOrderId: demo.orderId,
        });
        return demo;
      },

      loginUser: (emailOrPhone, name) => {
        const isPhone = /^[\d+ ]+$/.test(emailOrPhone.trim());
        set({
          user: {
            id: `usr-${Date.now()}`,
            name: name?.trim() || "Crusta Guest",
            phone: isPhone ? emailOrPhone.trim() : "03001234567",
            email: isPhone ? "guest@crustas.com" : emailOrPhone.trim(),
          },
        });
      },

      registerUser: ({ name, phone, email }) => {
        set({
          user: {
            id: `usr-${Date.now()}`,
            name: name.trim(),
            phone: phone.trim(),
            email: email.trim(),
          },
        });
      },

      logoutUser: () => set({ user: null }),

      addSavedAddress: (addr) => {
        const entry: SavedAddress = {
          ...addr,
          id: `addr-${Date.now()}`,
        };
        set({ savedAddresses: [entry, ...get().savedAddresses] });
      },

      removeSavedAddress: (id) => {
        set({
          savedAddresses: get().savedAddresses.filter((a) => a.id !== id),
        });
      },

      submitComplaint: (payload) => {
        const ticket: ComplaintTicket = {
          ...payload,
          ticketId: generateTicketId(),
          createdAt: new Date().toISOString(),
        };
        set({ complaints: [ticket, ...get().complaints] });
        return ticket;
      },
    }),
    {
      name: "crusta-orders-v1",
      partialize: (state) => ({
        orders: state.orders,
        activeOrderId: state.activeOrderId,
        user: state.user,
        savedAddresses: state.savedAddresses,
        complaints: state.complaints,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
