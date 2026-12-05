export interface FaqEntry {
  id: string;
  category:
    | "Ordering & Menu"
    | "Pricing & 15% Tax"
    | "Karachi Delivery"
    | "Payments & Coupons"
    | "Refunds & Support";
  question: string;
  answer: string;
}

export const FAQ_CATEGORIES = [
  "All",
  "Ordering & Menu",
  "Pricing & 15% Tax",
  "Karachi Delivery",
  "Payments & Coupons",
  "Refunds & Support",
] as const;

export const FAQ_ITEMS: FaqEntry[] = [
  {
    id: "where-deliver",
    category: "Karachi Delivery",
    question: "Where in Karachi does Crusta deliver?",
    answer:
      "Crusta delivers across 1,000+ Karachi neighborhoods and blocks — including Clifton, DHA Phases 1–8, PECHS, Bahadurabad, Gulshan-e-Iqbal, Gulistan-e-Johar, North Nazimabad, Nazimabad, Saddar, Malir Cantt, and more. Open the location pill in the navigation bar or visit Delivery Info to check your exact block.",
  },
  {
    id: "delivery-hours-fee",
    category: "Karachi Delivery",
    question: "What are your operating hours, delivery fee, and ETA?",
    answer:
      "We operate daily from 12:00 PM to 11:00 PM PKT with an estimated delivery window of 30–45 minutes. There is no minimum order requirement, and a flat Rs. 100 delivery fee applies across Karachi (waived when using code FREEDEL).",
  },
  {
    id: "tax-inclusive",
    category: "Pricing & 15% Tax",
    question: "Why is 15% tax not added on top at checkout?",
    answer:
      "Every price shown on Crusta — across menu items, customizations, and Build Your Own Sub — already includes 15% tax. At checkout we display the included GST share transparently inside your subtotal so the price you see is strictly the price you pay, plus the Rs. 100 delivery fee.",
  },
  {
    id: "customise-order",
    category: "Ordering & Menu",
    question: "Can I customize burgers, wraps, pasta bowls, and subs?",
    answer:
      "Yes! Every item opens a dedicated Customise sheet where you can add extra beef patties (+Rs. 240), crispy chicken fillets (+Rs. 210), melted cheese (+Rs. 70), onion rings, jalapeños, 7 signature sauces, meal upgrades (Classic Fries, Masala Fries, or Fries & Drink), and special kitchen notes. For complete creative control, launch our 5-step Build Your Own Sub Studio starting from Rs. 425.",
  },
  {
    id: "payment-methods",
    category: "Payments & Coupons",
    question: "How can I pay for my Crusta order?",
    answer:
      "You can pay with Cash on Delivery (COD) — including specifying the currency note you need change for — or Credit / Debit Card directly at checkout. Promo codes such as CRUSTA10 (10% off), FREEDEL (free delivery), and SMASH100 (Rs. 100 off above Rs. 1,000) can be applied in your cart or at checkout.",
  },
  {
    id: "track-order-how",
    category: "Ordering & Menu",
    question: "How do I track my order after placing it?",
    answer:
      "Every completed order generates a unique Crusta Order ID (e.g. CRS-2612-8492) and links directly into our 5-stage Live Order Tracker (Order Placed -> Smashed & Seared Fresh -> Quality Checked & Packed Hot -> Rider En Route -> Delivered). You can also look up your order using your Order ID and mobile number.",
  },
  {
    id: "report-issue",
    category: "Refunds & Support",
    question: "How do I report an issue or submit a complaint?",
    answer:
      "Use our Submit Your Complaint page or call +92 371 2190186 within 24 hours of delivery. We investigate every report carefully and reply within 24 hours with a replacement or refund resolution.",
  },
  {
    id: "allergens",
    category: "Ordering & Menu",
    question: "How does Crusta handle food allergens?",
    answer:
      "Our cloud kitchen handles wheat/gluten buns and tortillas, dairy cheeses and creamy sauces, eggs, soy, sesame seeds, and spices. If you have a severe allergy, please add a clear note in Special Instructions and call +92 371 2190186 before placing your order.",
  },
];
