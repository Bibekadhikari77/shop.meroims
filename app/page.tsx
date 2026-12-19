import Hero from "@/components/Hero";
import Perks from "@/components/Perks";
import FlashSale from "@/components/FlashSale";
import CategoryGrid from "@/components/CategoryGrid";
import Showcase3D from "@/components/Showcase3D";
import PromoBanner from "@/components/PromoBanner";

export default function Home() {
  return (
    <>
      <Hero />
      <Perks />
      <FlashSale />
      <CategoryGrid />
      <Showcase3D />
      <PromoBanner
        theme="sand"
        eyebrow="Billing counter"
        hand="Set up"
        title="your counter in one order"
        text="POS monitors, receipt printers and barcode scanners — in stock and ready to dispatch the same day."
        cta="Shop monitors"
        href="/category/monitors"
        products={["double-screen-pos-monitor", "thermal-receipt-printer-80mm", "omnidirectional-desktop-hands-free-barcode-scanner"]}
      />
      <PromoBanner
        theme="dark"
        eyebrow="Security"
        hand="Keep"
        title="an eye on your shop"
        text="Indoor and outdoor CC cameras, straight from our own shelves. Pay when your order arrives."
        cta="Shop cameras"
        href="/category/cameras"
        products={["hd-cc-camera", "outdoor-weatherproof-bullet-cc-camera"]}
      />
    </>
  );
}
