import { NavigationItem } from "@/shared/types/navigation.types";
import { Package, PlusCircle, ShoppingCart } from "lucide-react";

export const navigationItems: NavigationItem[] = [
  {
    title: "Products",
    href: "/products",
    icon: Package,
  },
  {
    title: "Orders",
    href: "/orders",
    icon: PlusCircle,
  },
  {
    title: "Cart",
    href: "/cart",
    icon: ShoppingCart,
  },
];
