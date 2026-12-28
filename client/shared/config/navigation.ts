import { Package, PlusCircle } from "lucide-react";

import type { NavigationItem } from "@/shared/types/navigation.types";

export const navigationItems: NavigationItem[] = [
  {
    title: "Products",
    href: "/products",
    icon: Package,
  },
  {
    title: "Create Product",
    href: "/products/create",
    icon: PlusCircle,
  },
];
