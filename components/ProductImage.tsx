import Image from "next/image";
import type { Product } from "@/lib/catalog";

// Product photos mostly sit on white; `multiply` melts that white into the tile colour.
export default function ProductImage({
  product,
  index = 0,
  sizes,
  priority,
  className = "",
}: {
  product: Product;
  index?: number;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const src = product.images[index] ?? product.images[0];
  return (
    <Image
      src={src}
      alt={product.name}
      fill
      sizes={sizes}
      priority={priority}
      className={`pimg${product.fit === "cover" ? " pimg--cover" : ""} ${className}`}
    />
  );
}
