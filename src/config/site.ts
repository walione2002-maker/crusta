export interface CouponDefinition {
  code: string;
  type: "percent" | "flat" | "free_delivery";
  value: number;
  minSubtotal: number;
  label: string;
  description: string;
}

export const siteConfig = {
  brand: {
    name: "Crusta",
    wordmark: "CRUSTA",
    tagline: "Every Bite Has Crust.",
    heroHeadline: "EVERY BITE HAS CRUST.",
    heroSubheadline: "Big flavour. Crispy edges. No ordinary bites.",
    promoBanner:
      "ORDER DIRECT. CRAVE MORE. Offers live now — check the menu for today's prices.",
    storySummary:
      "CRUSTA is a Karachi cloud kitchen built around bold flavours and satisfying bites. No ordinary bites — every order is made fresh, packed hot and delivered to your door.",
    photoDisclaimer:
      "All food visuals are original unbranded culinary photography/renders created exclusively for Crusta.",
  },
  contact: {
    city: "Karachi",
    address: "Main food street, Karachi",
    phoneDisplay: "+92 371 2190186",
    phoneHref: "tel:+923712190186",
    // Configurable single source of truth (live interim draft previously used orders@crustas.com)
    email: "hello@crustas.com",
    whatsappHref:
      "https://wa.me/923712190186?text=Hi%20Crusta%2C%20I%20would%20like%20assistance%20with%20my%20order.",
    social: {
      instagram: "https://www.instagram.com/crusta.pk/",
      instagramHandle: "@crusta.pk",
      facebook: "https://www.facebook.com/",
    },
    complaintSla: "Submit Your Complaint — We reply within 24 hours",
  },
  hours: {
    // Unified single source of truth across header, drawer, location modal, and footer.
    // Note: Old mobile drawer previously listed 11:00 AM – 11:00 PM and live site draft listed 2:00 PM – 2:00 AM.
    // Adjust openHour24 / closeHour24 / display below to toggle across the entire app in one line.
    display: "Open daily 12:00 PM – 11:00 PM",
    shortDisplay: "12:00 PM – 11:00 PM",
    timezone: "Asia/Karachi",
    openHour24: 12,
    openMinute: 0,
    closeHour24: 23,
    closeMinute: 0,
  },
  pricing: {
    currency: "Rs.",
    // All displayed menu & add-on prices ALREADY include 15% tax — never added again at checkout.
    // Note: Live interim site draft previously tested Rs. 200 delivery / 0% tax label.
    includedTaxRate: 0.15,
    deliveryFee: 100,
    deliveryEta: "30–45 min",
    minimumOrder: 0,
    taxTransparencyCopy:
      "Prices on this website already include 15% tax, so the price you see is the price you pay, plus a Rs. 100 delivery fee.",
  },
  coupons: {
    CRUSTA10: {
      code: "CRUSTA10",
      type: "percent",
      value: 10,
      minSubtotal: 0,
      label: "10% OFF",
      description: "10% off your food subtotal",
    },
    FREEDEL: {
      code: "FREEDEL",
      type: "free_delivery",
      value: 100,
      minSubtotal: 0,
      label: "FREE DELIVERY",
      description: "Waives the Rs. 100 Karachi delivery fee",
    },
    SMASH100: {
      code: "SMASH100",
      type: "flat",
      value: 100,
      minSubtotal: 1000,
      label: "Rs. 100 OFF",
      description: "Rs. 100 off orders above Rs. 1,000",
    },
  } satisfies Record<string, CouponDefinition>,
} as const;
