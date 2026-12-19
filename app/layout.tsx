import type { Metadata, Viewport } from "next";
import { Inter, Gloria_Hallelujah } from "next/font/google";
import AnnouncementBar from "@/components/AnnouncementBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CartProvider } from "@/components/cart/CartContext";
import CartDrawer from "@/components/cart/CartDrawer";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], axes: ["opsz"], variable: "--font-inter", display: "swap" });
const gloria = Gloria_Hallelujah({ subsets: ["latin"], weight: "400", variable: "--font-gloria", display: "swap" });

export const metadata: Metadata = {
  title: { default: "MeroIMS Shop — Everything you need, delivered to your door", template: "%s · MeroIMS Shop" },
  description:
    "POS monitors, printers, barcode scanners, cameras, speakers and sticker printers. Live stock, same-day dispatch and pay on delivery.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0f3b34" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${gloria.variable}`}>
      <body>
        <CartProvider>
          <AnnouncementBar />
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
