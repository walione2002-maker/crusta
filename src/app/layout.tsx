import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { AmbientBackdrop } from "@/components/glass/AmbientBackdrop";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { FloatingNavbar } from "@/components/layout/FloatingNavbar";
import { MobileNavDrawer } from "@/components/layout/MobileNavDrawer";
import { DynamicIslandCart } from "@/components/layout/DynamicIslandCart";
import { Footer } from "@/components/layout/Footer";
import { QueryTriggers } from "@/components/layout/QueryTriggers";
import { ItemCustomizerSheet } from "@/components/ordering/ItemCustomizerSheet";
import { CartDrawer } from "@/components/ordering/CartDrawer";
import { LocationModal } from "@/components/ordering/LocationModal";
import { SearchCommandModal } from "@/components/ordering/SearchCommandModal";
import { AccountModal } from "@/components/ordering/AccountModal";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#070709" },
    { media: "(prefers-color-scheme: light)", color: "#f5f5f7" },
  ],
};

export const metadata: Metadata = {
  title: "Crusta — Every Bite Has Crust. | Karachi Cloud Kitchen",
  description:
    "CRUSTA is a Karachi cloud kitchen serving smashed beef burgers with lacy crispy edges, golden chicken burgers, wraps, Build Your Own Sub, pasta bowls, and loaded fries. Prices already include 15% tax.",
  appleWebApp: {
    capable: true,
    title: "Crusta",
    statusBarStyle: "black-translucent",
  },
  formatDetection: {
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${plusJakarta.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <AmbientBackdrop />

        <SmoothScrollProvider>
          <FloatingNavbar />
          <main className="flex-1 pb-16">{children}</main>
          <Footer />
        </SmoothScrollProvider>

        {/* Global Floating Dynamic Island & iOS-style Glass Sheets */}
        <DynamicIslandCart />
        <MobileNavDrawer />
        <ItemCustomizerSheet />
        <CartDrawer />
        <LocationModal />
        <SearchCommandModal />
        <AccountModal />
        <Suspense fallback={null}>
          <QueryTriggers />
        </Suspense>
      </body>
    </html>
  );
}
