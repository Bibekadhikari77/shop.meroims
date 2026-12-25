import Image from "next/image";
import Link from "next/link";
import { store } from "@/lib/catalog";

export default function Logo() {
  return (
    <Link href="/" className="logo" aria-label={`${store.displayName} home`}>
      <Image src="/logo-mark.png" alt="" width={48} height={48} />
      <span>
        {store.name} <span className="logo__shop">Shop</span>
      </span>
    </Link>
  );
}
