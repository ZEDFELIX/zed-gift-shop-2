import "server-only";

import { CartPageClient } from "@/components/cart/CartPageClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Your Cart | ZED Gift Shop",
  description: "Review the gifts in your ZED Gift Shop cart before checkout.",
};

export default function CartPage() {
  return <CartPageClient />;
}
