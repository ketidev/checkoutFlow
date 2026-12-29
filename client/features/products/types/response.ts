import { Image } from "@/shared/types/image";
import { ApiResponse } from "@/shared/types/response";

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  stock: number;
  image: Image;
}

export type ProductResponse = ApiResponse<Product>;

export type ProductListResponse = ApiResponse<Product[]>;

export type ProductDeleteResponse = ApiResponse<null>;
