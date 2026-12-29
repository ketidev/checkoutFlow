import { StatusEnum } from "@/features/orders/types/enums/status.enum";
import { ApiResponse } from "@/shared/types/response";

export interface OrderedProduct {
  id: string;
  title: string;
  description: string;
  price: number;
  stock: number;
  image: {
    filename: string;
    originalName: string;
    path: string;
  };
  quantity: number;
  subTotal: number;
}

export interface Order {
  id: string;
  products: OrderedProduct[];
  total: number;
  status: StatusEnum;
}

export type OrderResponse = ApiResponse<Order>;

export type OrderListResponse = ApiResponse<Order[]>;

export type OrderDeleteResponse = ApiResponse<null>;
