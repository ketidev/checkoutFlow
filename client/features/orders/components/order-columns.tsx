import { Order } from "@/features/orders/types/response";
import type { TableColumn } from "@/shared/types/table.types";

export const orderColumns: TableColumn<Order>[] = [
  {
    key: "id",
    label: "Order ID",
  },
  {
    key: "products",
    label: "Products",
    render: (value) =>
      (value as Order["products"])
        .map((product) => `${product.title} (x${product.quantity})`)
        .join(", "),
  },
  {
    key: "total",
    label: "Total",
    render: (value) => `$${Number(value).toFixed(2)}`,
  },
  {
    key: "status",
    label: "Status",
  },
];