import Image from "next/image";
import type { Product } from "@/lib/catalog";

// Product photos mostly sit on white; `multiply` melts that white into the tile colour.
export default function ProductImage({
  product,
  index = 0,
  sizes,
  preload,
  className = "",
}: {
  product: Product;
  index?: number;
  sizes: string;
  preload?: boolean;
  className?: string;
}) {
  const src = product.images[index] ?? product.images[0];
  return (
    <Image
      src={src}
      alt={product.name}
      fill
      sizes={sizes}
      preload={preload}
      className={`pimg${product.fit === "cover" ? " pimg--cover" : ""} ${className}`}
    />
  );
}
