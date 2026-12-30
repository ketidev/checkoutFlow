import type { NavigationItem } from "@/shared/types/navigation.types";
import { ClipboardList, Package, ShoppingCart } from "lucide-react";

export const navigationItems: NavigationItem[] = [
  {
    title: "Products",
    href: "/products",
    icon: Package,
  },
  {
    title: "Cart",
    href: "/cart",
    icon: ShoppingCart,
  },
  {
    title: "Orders",
    href: "/orders",
    icon: ClipboardList,
  },
];
