import { ApiResponse } from "@/shared/types/response";

export interface Product {
  id: string;
  title: string;
  description: string;
  category: string;
  price: number;
  stock: number;
  thumbnail: string;
}

export type ProductResponse = ApiResponse<Product>;

export type ProductListResponse = ApiResponse<Product[]>;

export type ProductDeleteResponse = ApiResponse<null>;
