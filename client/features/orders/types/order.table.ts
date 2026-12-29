import { Order } from "@/features/orders/types/response";

export type OrderTableRow = {
  id: string;
  orderId: string;
  product: Order["products"][number];
  total: number | null;
  status: string | null;
};
