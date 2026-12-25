import CategoryBento from "@/components/CategoryBento";
import FlashSale from "@/components/FlashSale";
import HomeProducts from "@/components/HomeProducts";
import HowToOrder from "@/components/HowToOrder";
import ReceiptHero from "@/components/ReceiptHero";

export default function Home() {
  return (
    <>
      <ReceiptHero />
      <FlashSale />
      <CategoryBento />
      <HomeProducts />
      <HowToOrder />
    </>
  );
}
