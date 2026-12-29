import { Product } from "@/features/products/types/response";
import { ApiResponse } from "@/shared/types/response";

export type CartProduct = Product & {
  quantity: number;
  subTotal: number;
};

export interface Cart {
  id: string;
  products: CartProduct[];
  total: number;
}

export type CartResponse = ApiResponse<Cart>;

export type CartProductsResponse = ApiResponse<Cart[]>;

export type CartProductDeleteResponse = ApiResponse<null>;
