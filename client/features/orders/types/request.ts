import { Order } from "@/features/orders/types/response";

export type OrderRequest = Omit<Order, "id" | "created_at" | "updated_at">;
